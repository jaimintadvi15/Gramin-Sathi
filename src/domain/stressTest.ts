import { type LoanCalculationResult, round2 } from './financialEngine.ts';
import type { OperatingEconomics } from './unitEconomics.ts';

export type StressScenarioId = 'baseline' | 'sales_drop_30' | 'lean_season_3m';

export interface StressScenarioResult {
    id: StressScenarioId;
    quarterlyRevenue: number;
    quarterlyOpex: number;
    quarterlyOperatingCashFlow: number;
    quarterlyDebtService: number;
    quarterlyNetSurplus: number;
    dscr: number | null;
    annualNetSurplus: number;
    recommendedBuffer: number;
    canServiceDebt: boolean;
}

export interface StressTestReport {
    scenarios: Record<StressScenarioId, StressScenarioResult>;
    leanSeasonRevenuePct: number;
    recommendedCashReserve: number;
    passesAllStress: boolean;
}

function buildScenario(
    id: StressScenarioId,
    quarterlyRevenue: number,
    quarterlyFixedCosts: number,
    quarterlyVariableCosts: number,
    quarterlyDebtService: number,
    annualNetSurplusOverride?: number,
): StressScenarioResult {
    const qRev = round2(quarterlyRevenue);
    const qOpex = round2(quarterlyFixedCosts + quarterlyVariableCosts);
    const qOperating = round2(qRev - qOpex);
    const qDebt = round2(quarterlyDebtService);
    const qSurplus = round2(qOperating - qDebt);
    const dscr = qDebt > 0 ? round2(qOperating / qDebt) : null;
    const recommendedBuffer = qSurplus < 0 ? round2(Math.abs(qSurplus) * 2) : 0;

    return {
        id,
        quarterlyRevenue: qRev,
        quarterlyOpex: qOpex,
        quarterlyOperatingCashFlow: qOperating,
        quarterlyDebtService: qDebt,
        quarterlyNetSurplus: qSurplus,
        dscr,
        annualNetSurplus: annualNetSurplusOverride ?? round2(qSurplus * 4),
        recommendedBuffer,
        canServiceDebt: qDebt === 0 || qOperating >= qDebt,
    };
}

export function runStressTest(
    loan: LoanCalculationResult,
    economics: OperatingEconomics,
    leanSeasonRevenuePct = 50,
): StressTestReport {
    const safeLeanPct = Math.max(10, Math.min(100, leanSeasonRevenuePct));
    const debtService = loan.quarterlyInstalment;
    const baseRev = economics.estimatedQuarterlyRevenue;
    const fixed = economics.quarterlyFixedCosts;
    const variable = economics.quarterlyVariableCosts;

    const baseline = buildScenario('baseline', baseRev, fixed, variable, debtService);
    const salesDrop = buildScenario('sales_drop_30', baseRev * 0.7, fixed, variable * 0.7, debtService);

    const leanRatio = safeLeanPct / 100;
    const leanAnnualSurplus = round2(
        baseline.quarterlyNetSurplus * 3 +
        (baseRev * leanRatio - (fixed + variable * leanRatio) - debtService),
    );
    const leanSeason = buildScenario(
        'lean_season_3m',
        baseRev * leanRatio,
        fixed,
        variable * leanRatio,
        debtService,
        leanAnnualSurplus,
    );

    const recommendedCashReserve = round2(
        Math.max(
            Math.max(0, -salesDrop.quarterlyNetSurplus) * 2,
            Math.max(0, -leanSeason.quarterlyNetSurplus),
            economics.recommendedWorkingCapital * 0.5,
        ),
    );

    return {
        scenarios: { baseline, sales_drop_30: salesDrop, lean_season_3m: leanSeason },
        leanSeasonRevenuePct: safeLeanPct,
        recommendedCashReserve,
        passesAllStress: baseline.canServiceDebt && salesDrop.canServiceDebt && leanSeason.canServiceDebt,
    };
}

