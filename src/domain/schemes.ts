export type SchemeId = 'micro_finance' | 'term_loan' | 'none';

export interface LoanSchemeSpec {
    id: Exclude<SchemeId, 'none'>;
    name: string;
    minProjectCostExclusive: number;
    maxProjectCostInclusive: number;
    annualInterestRate: number;
    tenureYears: number;
    totalQuarters: number;
    moratoriumMonths: number;
    moratoriumQuarters: number;
    repaymentQuarters: number;
    maxLoanCap: number;
    standardMarginRate: number;
}

export const STANDARD_MARGIN_RATE = 0.10;
export const MAX_SUPPORTED_PROJECT_COST = 5_000_000;

export const MICRO_FINANCE_SCHEME: LoanSchemeSpec = {
    id: 'micro_finance',
    name: 'Micro Finance',
    minProjectCostExclusive: 0,
    maxProjectCostInclusive: 140_000,
    annualInterestRate: 0.065,
    tenureYears: 3,
    totalQuarters: 12,
    moratoriumMonths: 3,
    moratoriumQuarters: 1,
    repaymentQuarters: 11,
    maxLoanCap: 125_000,
    standardMarginRate: STANDARD_MARGIN_RATE,
};

export const TERM_LOAN_SCHEME: LoanSchemeSpec = {
    id: 'term_loan',
    name: 'Term Loan',
    minProjectCostExclusive: 140_000,
    maxProjectCostInclusive: 5_000_000,
    annualInterestRate: 0.08,
    tenureYears: 7,
    totalQuarters: 28,
    moratoriumMonths: 6,
    moratoriumQuarters: 2,
    repaymentQuarters: 26,
    maxLoanCap: 4_500_000,
    standardMarginRate: STANDARD_MARGIN_RATE,
};

export function selectSchemeForProjectCost(projectCost: number): LoanSchemeSpec | null {
    if (!Number.isFinite(projectCost) || projectCost <= 0) return null;
    if (projectCost <= MICRO_FINANCE_SCHEME.maxProjectCostInclusive) return MICRO_FINANCE_SCHEME;
    if (projectCost <= TERM_LOAN_SCHEME.maxProjectCostInclusive) return TERM_LOAN_SCHEME;
    return null;
}

