import type { BusinessCategoryId, LocalVerificationInput } from '../data/types.ts';
import type { LoanCalculationResult } from './financialEngine.ts';
import type { StressTestReport } from './stressTest.ts';
import type { CompetitorDensityLevel, RightSizedEstimate } from './unitEconomics.ts';

export type VerdictLabel = 'PROCEED' | 'MODIFY' | 'RECONSIDER';

export interface VerdictReason {
    code:
    | 'above_scheme_limit'
    | 'extra_margin_required'
    | 'right_sized_recommended'
    | 'strong_repayment'
    | 'thin_baseline_margin'
    | 'weak_baseline_repayment'
    | 'fails_sales_drop'
    | 'fails_lean_season'
    | 'high_competition'
    | 'no_confirmed_buyer'
    | 'no_regular_supplier';
    severity: 'ok' | 'warn' | 'risk';
}

export interface VerdictAlternative {
    id: string;
    kind: 'smaller_scale' | 'adjacent_category' | 'niche_pivot';
    suggestedCategory: BusinessCategoryId;
    suggestedProjectCost: number | null;
}

export interface VerdictResult {
    verdict: VerdictLabel;
    reasons: VerdictReason[];
    alternatives: [VerdictAlternative, VerdictAlternative];
}

const ADJACENT_CATEGORY: Record<BusinessCategoryId, BusinessCategoryId> = {
    dairy: 'retail',
    retail: 'textiles',
    textiles: 'retail',
};

export function evaluateVerdict(params: {
    category: BusinessCategoryId;
    loan: LoanCalculationResult;
    stress: StressTestReport;
    rightSized: RightSizedEstimate;
    competitorDensity: CompetitorDensityLevel;
    verification: LocalVerificationInput;
}): VerdictResult {
    const { category, loan, stress, rightSized, competitorDensity, verification } = params;
    const reasons: VerdictReason[] = [];

    const altSmallerCost = Math.max(
        40_000,
        Math.round((Math.min(loan.projectCost, rightSized.recommendedProjectCost) * 0.7) / 5_000) * 5_000,
    );
    const altCategory = ADJACENT_CATEGORY[category];

    if (loan.status === 'NEITHER_SCHEME_APPLIES') {
        reasons.push({ code: 'above_scheme_limit', severity: 'risk' });
        return {
            verdict: 'RECONSIDER',
            reasons,
            alternatives: [
                { id: 'alt_term_loan_cap', kind: 'smaller_scale', suggestedCategory: category, suggestedProjectCost: Math.min(rightSized.recommendedProjectCost, 500_000) },
                { id: 'alt_adjacent', kind: 'adjacent_category', suggestedCategory: altCategory, suggestedProjectCost: 250_000 },
            ],
        };
    }

    const baseDscr = stress.scenarios.baseline.dscr ?? 99;
    const dropOk = stress.scenarios.sales_drop_30.canServiceDebt;
    const leanOk = stress.scenarios.lean_season_3m.canServiceDebt;

    let riskFlags = 0;
    let warnFlags = 0;

    if (baseDscr < 1.2) {
        reasons.push({ code: 'weak_baseline_repayment', severity: 'risk' });
        riskFlags += 2;
    } else if (baseDscr < 1.5) {
        reasons.push({ code: 'thin_baseline_margin', severity: 'warn' });
        warnFlags += 1;
    } else {
        reasons.push({ code: 'strong_repayment', severity: 'ok' });
    }

    if (!dropOk) { reasons.push({ code: 'fails_sales_drop', severity: 'warn' }); warnFlags += 1; }
    if (!leanOk) { reasons.push({ code: 'fails_lean_season', severity: 'warn' }); warnFlags += 1; }
    if (loan.extraContributionNeeded > 0) { reasons.push({ code: 'extra_margin_required', severity: 'warn' }); warnFlags += 1; }
    if (rightSized.isRightSizedBelowEligible && loan.projectCost > rightSized.recommendedProjectCost + 5_000) {
        reasons.push({ code: 'right_sized_recommended', severity: 'warn' });
        warnFlags += 1;
    }
    if (competitorDensity === 'high') { reasons.push({ code: 'high_competition', severity: 'warn' }); warnFlags += 1; }
    if (!verification.skipped && verification.hasConfirmedBuyer === false) { reasons.push({ code: 'no_confirmed_buyer', severity: 'warn' }); warnFlags += 1; }
    if (!verification.skipped && verification.hasRegularSupplier === false) { reasons.push({ code: 'no_regular_supplier', severity: 'warn' }); warnFlags += 1; }

    let verdict: VerdictLabel = 'PROCEED';
    if (riskFlags >= 2 || (competitorDensity === 'high' && !dropOk && !leanOk)) verdict = 'RECONSIDER';
    else if (warnFlags > 0) verdict = 'MODIFY';

    return {
        verdict,
        reasons,
        alternatives: [
            { id: 'alt_smaller', kind: 'smaller_scale', suggestedCategory: category, suggestedProjectCost: altSmallerCost },
            {
                id: 'alt_niche_or_adj',
                kind: competitorDensity === 'high' ? 'niche_pivot' : 'adjacent_category',
                suggestedCategory: competitorDensity === 'high' ? category : altCategory,
                suggestedProjectCost: Math.min(loan.maxProjectCostFromMargin, 200_000),
            },
        ],
    };
}

