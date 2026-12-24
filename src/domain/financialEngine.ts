import type { MoratoriumInterestMode } from '../data/types.ts';
import {
    type LoanSchemeSpec,
    MAX_SUPPORTED_PROJECT_COST,
    STANDARD_MARGIN_RATE,
    selectSchemeForProjectCost,
} from './schemes.ts';

export interface RepaymentRow {
    quarter: number;
    monthRange: string;
    phase: 'moratorium' | 'repayment';
    openingBalance: number;
    interest: number;
    principal: number;
    payment: number;
    closingBalance: number;
}

export type FinancialStatus = 'ELIGIBLE' | 'NEITHER_SCHEME_APPLIES' | 'INVALID_INPUT';

export interface LoanCalculationResult {
    status: FinancialStatus;
    inputMargin: number;
    maxProjectCostFromMargin: number;
    projectCost: number;
    scheme: LoanSchemeSpec | null;
    uncappedLoan: number;
    loanAmount: number;
    isLoanCapped: boolean;
    requiredUserContribution: number;
    extraContributionNeeded: number;
    moratoriumMode: MoratoriumInterestMode;
    moratoriumQuarterlyInterest: number;
    quarterlyInstalment: number;
    repaymentPrincipalStart: number;
    totalInterestPaid: number;
    totalRepayment: number;
    schedule: RepaymentRow[];
    notes: string[];
}

export function round2(value: number): number {
    return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function computeQuarterlyPmt(
    principal: number,
    annualInterestRate: number,
    repaymentQuarters: number,
): number {
    if (principal <= 0 || repaymentQuarters <= 0) return 0;
    const r = annualInterestRate / 4;
    if (r === 0) return principal / repaymentQuarters;
    const factor = Math.pow(1 + r, repaymentQuarters);
    return (principal * r * factor) / (factor - 1);
}

export function computeMaxProjectCostFromMargin(marginMoney: number): number {
    if (!Number.isFinite(marginMoney) || marginMoney <= 0) return 0;
    return round2(marginMoney / STANDARD_MARGIN_RATE);
}

export function calculateLoan(
    userMarginMoney: number,
    options?: {
        moratoriumMode?: MoratoriumInterestMode;
        targetProjectCost?: number;
    },
): LoanCalculationResult {
    const moratoriumMode: MoratoriumInterestMode = options?.moratoriumMode ?? 'pay_as_due';

    if (!Number.isFinite(userMarginMoney) || userMarginMoney <= 0) {
        return {
            status: 'INVALID_INPUT',
            inputMargin: 0,
            maxProjectCostFromMargin: 0,
            projectCost: 0,
            scheme: null,
            uncappedLoan: 0,
            loanAmount: 0,
            isLoanCapped: false,
            requiredUserContribution: 0,
            extraContributionNeeded: 0,
            moratoriumMode,
            moratoriumQuarterlyInterest: 0,
            quarterlyInstalment: 0,
            repaymentPrincipalStart: 0,
            totalInterestPaid: 0,
            totalRepayment: 0,
            schedule: [],
            notes: ['Enter a positive margin amount in ₹.'],
        };
    }

    const maxProjectCostFromMargin = computeMaxProjectCostFromMargin(userMarginMoney);
    const projectCost =
        options?.targetProjectCost !== undefined
            ? round2(Math.max(0, options.targetProjectCost))
            : maxProjectCostFromMargin;

    if (projectCost > MAX_SUPPORTED_PROJECT_COST) {
        return {
            status: 'NEITHER_SCHEME_APPLIES',
            inputMargin: round2(userMarginMoney),
            maxProjectCostFromMargin,
            projectCost,
            scheme: null,
            uncappedLoan: round2(projectCost * (1 - STANDARD_MARGIN_RATE)),
            loanAmount: 0,
            isLoanCapped: false,
            requiredUserContribution: projectCost,
            extraContributionNeeded: round2(Math.max(0, projectCost - userMarginMoney)),
            moratoriumMode,
            moratoriumQuarterlyInterest: 0,
            quarterlyInstalment: 0,
            repaymentPrincipalStart: 0,
            totalInterestPaid: 0,
            totalRepayment: 0,
            schedule: [],
            notes: [
                'Project cost exceeds ₹50,00,000 (₹50 lakh). Neither Micro Finance nor Term Loan applies.',
            ],
        };
    }

    const scheme = selectSchemeForProjectCost(projectCost);
    if (!scheme) {
        return {
            status: 'INVALID_INPUT',
            inputMargin: round2(userMarginMoney),
            maxProjectCostFromMargin,
            projectCost,
            scheme: null,
            uncappedLoan: 0,
            loanAmount: 0,
            isLoanCapped: false,
            requiredUserContribution: 0,
            extraContributionNeeded: 0,
            moratoriumMode,
            moratoriumQuarterlyInterest: 0,
            quarterlyInstalment: 0,
            repaymentPrincipalStart: 0,
            totalInterestPaid: 0,
            totalRepayment: 0,
            schedule: [],
            notes: ['Unable to match a loan scheme for this project cost.'],
        };
    }

    const uncappedLoan = round2(projectCost * (1 - STANDARD_MARGIN_RATE));
    const loanAmount = round2(Math.min(uncappedLoan, scheme.maxLoanCap));
    const isLoanCapped = uncappedLoan > scheme.maxLoanCap;
    const requiredUserContribution = round2(projectCost - loanAmount);
    const extraContributionNeeded = round2(Math.max(0, requiredUserContribution - userMarginMoney));

    const quarterlyRate = scheme.annualInterestRate / 4;
    const schedule: RepaymentRow[] = [];
    let balance = loanAmount;
    let totalInterestPaid = 0;
    let totalRepayment = 0;

    for (let q = 1; q <= scheme.moratoriumQuarters; q++) {
        const startMonth = (q - 1) * 3 + 1;
        const endMonth = q * 3;
        const openingBalance = round2(balance);
        const interest = round2(balance * quarterlyRate);

        if (moratoriumMode === 'pay_as_due') {
            totalInterestPaid += interest;
            totalRepayment += interest;
            schedule.push({
                quarter: q,
                monthRange: `M${startMonth}-M${endMonth}`,
                phase: 'moratorium',
                openingBalance,
                interest,
                principal: 0,
                payment: interest,
                closingBalance: openingBalance,
            });
        } else {
            balance = round2(balance + interest);
            totalInterestPaid += interest;
            schedule.push({
                quarter: q,
                monthRange: `M${startMonth}-M${endMonth}`,
                phase: 'moratorium',
                openingBalance,
                interest,
                principal: 0,
                payment: 0,
                closingBalance: balance,
            });
        }
    }

    const repaymentPrincipalStart = round2(balance);
    const quarterlyInstalment = round2(
        computeQuarterlyPmt(repaymentPrincipalStart, scheme.annualInterestRate, scheme.repaymentQuarters),
    );

    for (let i = 1; i <= scheme.repaymentQuarters; i++) {
        const q = scheme.moratoriumQuarters + i;
        const startMonth = (q - 1) * 3 + 1;
        const endMonth = q * 3;
        const openingBalance = round2(balance);
        const interest = round2(openingBalance * quarterlyRate);
        const isFinalQuarter = i === scheme.repaymentQuarters;

        const principal = isFinalQuarter
            ? openingBalance
            : round2(Math.min(openingBalance, quarterlyInstalment - interest));
        const payment = round2(principal + interest);
        const closingBalance = isFinalQuarter ? 0 : round2(Math.max(0, openingBalance - principal));

        balance = closingBalance;
        totalInterestPaid += interest;
        totalRepayment += payment;

        schedule.push({
            quarter: q,
            monthRange: `M${startMonth}-M${endMonth}`,
            phase: 'repayment',
            openingBalance,
            interest,
            principal,
            payment,
            closingBalance,
        });
    }

    const moratoriumQuarterlyInterest = round2(loanAmount * quarterlyRate);
    const notes: string[] = [];
    if (isLoanCapped) {
        notes.push(
            `Loan capped at ₹${scheme.maxLoanCap.toLocaleString('en-IN')} under ${scheme.name}. User must contribute ₹${requiredUserContribution.toLocaleString('en-IN')}.`,
        );
    }
    if (extraContributionNeeded > 0) {
        notes.push(
            `Additional ₹${extraContributionNeeded.toLocaleString('en-IN')} contribution is required above your stated margin.`,
        );
    }

    return {
        status: 'ELIGIBLE',
        inputMargin: round2(userMarginMoney),
        maxProjectCostFromMargin,
        projectCost,
        scheme,
        uncappedLoan,
        loanAmount,
        isLoanCapped,
        requiredUserContribution,
        extraContributionNeeded,
        moratoriumMode,
        moratoriumQuarterlyInterest,
        quarterlyInstalment,
        repaymentPrincipalStart,
        totalInterestPaid: round2(totalInterestPaid),
        totalRepayment: round2(totalRepayment),
        schedule,
        notes,
    };
}

