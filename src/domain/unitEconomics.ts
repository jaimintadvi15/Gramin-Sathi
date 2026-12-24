import type {
    CategoryTemplate,
    ExperienceLevel,
    LocalVerificationInput,
    VillageRecord,
} from '../data/types.ts';
import { round2 } from './financialEngine.ts';
import { MAX_SUPPORTED_PROJECT_COST } from './schemes.ts';

export type CompetitorDensityLevel = 'low' | 'medium' | 'high' | 'unknown';

export interface EffectiveCompetitorProfile {
    count: number | null;
    sourceLabel: string;
    density: CompetitorDensityLevel;
    updatedByUser: boolean;
}

export function resolveCompetitorProfile(
    village: VillageRecord | undefined,
    categoryId: CategoryTemplate['id'],
    verification: LocalVerificationInput,
): EffectiveCompetitorProfile {
    if (!verification.skipped && verification.nearbyCompetitors !== null) {
        const n = verification.nearbyCompetitors;
        return {
            count: n,
            sourceLabel: 'User local verification',
            density: n <= 2 ? 'low' : n <= 5 ? 'medium' : 'high',
            updatedByUser: true,
        };
    }

    const baseline = village?.osmMappedCompetitors[categoryId];
    if (baseline && baseline.value !== null) {
        const n = baseline.value;
        return {
            count: n,
            sourceLabel: baseline.meta.source,
            density: n <= 2 ? 'low' : n <= 5 ? 'medium' : 'high',
            updatedByUser: false,
        };
    }

    return {
        count: null,
        sourceLabel: 'Unavailable — verify locally',
        density: 'unknown',
        updatedByUser: false,
    };
}

export interface ProjectCostBreakdown {
    fixedAssets: number;
    initialStock: number;
    workingCapital: number;
    contingency: number;
    totalProjectCost: number;
}

export interface OperatingEconomics {
    estimatedMonthlyRevenue: number;
    estimatedQuarterlyRevenue: number;
    monthlyFixedCosts: number;
    monthlyVariableCosts: number;
    monthlyTotalOpex: number;
    quarterlyFixedCosts: number;
    quarterlyVariableCosts: number;
    quarterlyTotalOpex: number;
    quarterlyOperatingCashFlow: number;
    workingCapitalCycleDays: number;
    recommendedWorkingCapital: number;
    costLineItems: Array<{
        id: string;
        monthlyAmount: number;
        quarterlyAmount: number;
        kind: 'fixed' | 'variable_pct';
    }>;
}

export interface RightSizedEstimate {
    recommendedProjectCost: number;
    isRightSizedBelowEligible: boolean;
    demandMultiplier: number;
    experienceMultiplier: number;
    competitionMultiplier: number;
    buyerBonusMultiplier: number;
    rationaleKeys: string[];
    breakdown: ProjectCostBreakdown;
    economics: OperatingEconomics;
}

export function buildProjectCostBreakdown(
    totalProjectCost: number,
    template: CategoryTemplate,
): ProjectCostBreakdown {
    const safeCost = Math.max(0, totalProjectCost);
    const fixedAssets = round2(safeCost * template.costSplit.fixedAssetsPct);
    const initialStock = round2(safeCost * template.costSplit.initialStockPct);
    const workingCapital = round2(safeCost * template.costSplit.workingCapitalPct);
    const contingency = round2(safeCost - fixedAssets - initialStock - workingCapital);
    return { fixedAssets, initialStock, workingCapital, contingency, totalProjectCost: round2(safeCost) };
}

export function estimateOperatingEconomics(
    projectCost: number,
    template: CategoryTemplate,
    options?: {
        density?: CompetitorDensityLevel;
        experience?: ExperienceLevel;
        hasConfirmedBuyer?: boolean | null;
        hasRegularSupplier?: boolean | null;
    },
): OperatingEconomics {
    const safeCost = Math.max(0, projectCost);
    const density = options?.density ?? 'unknown';
    const experience = options?.experience ?? 'some';

    const densityFactor = density === 'low' ? 1.08 : density === 'high' ? 0.85 : 1.0;
    const expFactor = experience === 'experienced' ? 1.1 : experience === 'beginner' ? 0.92 : 1.0;
    const buyerFactor = options?.hasConfirmedBuyer === true ? 1.07 : options?.hasConfirmedBuyer === false ? 0.9 : 1.0;
    const supplierFactor = options?.hasRegularSupplier === false ? 1.06 : 1.0;

    const estimatedMonthlyRevenue = round2(
        safeCost * template.monthlyRevenueMultiplier * densityFactor * expFactor * buyerFactor,
    );
    const scaleFactor = Math.max(0.6, Math.min(8, safeCost / 100_000));

    let monthlyFixedCosts = 0;
    let monthlyVariableCosts = 0;

    const costLineItems = template.operatingCosts.map((line) => {
        let monthlyAmount = 0;
        if (line.kind === 'fixed') {
            monthlyAmount = round2((line.baseMonthlyAmount ?? 0) * Math.pow(scaleFactor, 0.72));
            monthlyFixedCosts += monthlyAmount;
        } else {
            const pct = (line.revenueSharePct ?? 0) * supplierFactor;
            monthlyAmount = round2(estimatedMonthlyRevenue * (pct / 100));
            monthlyVariableCosts += monthlyAmount;
        }
        return {
            id: line.id,
            monthlyAmount,
            quarterlyAmount: round2(monthlyAmount * 3),
            kind: line.kind,
        };
    });

    monthlyFixedCosts = round2(monthlyFixedCosts);
    monthlyVariableCosts = round2(monthlyVariableCosts);
    const monthlyTotalOpex = round2(monthlyFixedCosts + monthlyVariableCosts);
    const quarterlyFixedCosts = round2(monthlyFixedCosts * 3);
    const quarterlyVariableCosts = round2(monthlyVariableCosts * 3);
    const quarterlyTotalOpex = round2(monthlyTotalOpex * 3);
    const estimatedQuarterlyRevenue = round2(estimatedMonthlyRevenue * 3);
    const quarterlyOperatingCashFlow = round2(estimatedQuarterlyRevenue - quarterlyTotalOpex);
    const recommendedWorkingCapital = round2(
        (monthlyTotalOpex / 30) * template.workingCapitalCycleDays,
    );

    return {
        estimatedMonthlyRevenue,
        estimatedQuarterlyRevenue,
        monthlyFixedCosts,
        monthlyVariableCosts,
        monthlyTotalOpex,
        quarterlyFixedCosts,
        quarterlyVariableCosts,
        quarterlyTotalOpex,
        quarterlyOperatingCashFlow,
        workingCapitalCycleDays: template.workingCapitalCycleDays,
        recommendedWorkingCapital,
        costLineItems,
    };
}

export function estimateRightSizedProject(
    maxEligibleProjectCost: number,
    template: CategoryTemplate,
    village: VillageRecord | undefined,
    experience: ExperienceLevel,
    verification: LocalVerificationInput,
): RightSizedEstimate {
    const population = village?.population.value ?? null;
    const demandMultiplier =
        population === null ? 0.9 : population >= 15_000 ? 1.25 : population >= 9_000 ? 1.0 : 0.8;
    const experienceMultiplier =
        experience === 'experienced' ? 1.25 : experience === 'some' ? 1.0 : 0.72;

    const comp = resolveCompetitorProfile(village, template.id, verification);
    const competitionMultiplier =
        comp.density === 'low' ? 1.1 : comp.density === 'high' ? 0.7 : 0.92;
    const buyerBonusMultiplier =
        verification.hasConfirmedBuyer === true
            ? 1.1
            : verification.hasConfirmedBuyer === false
                ? 0.85
                : 1.0;

    const midpointStarter =
        (template.typicalMinProjectCost + template.typicalMaxStarterProjectCost) / 2;
    const rawNeed =
        midpointStarter *
        demandMultiplier *
        experienceMultiplier *
        competitionMultiplier *
        buyerBonusMultiplier;

    const cappedByTemplate = Math.min(
        template.typicalMaxStarterProjectCost * (experience === 'experienced' ? 1.4 : 1.0),
        Math.max(template.typicalMinProjectCost * 0.75, rawNeed),
    );
    const roundedNeed = Math.round(cappedByTemplate / 5_000) * 5_000;
    const ceiling = Math.min(
        maxEligibleProjectCost > 0 ? maxEligibleProjectCost : roundedNeed,
        MAX_SUPPORTED_PROJECT_COST,
    );
    const recommendedProjectCost = round2(Math.min(roundedNeed, ceiling));
    const isRightSizedBelowEligible =
        maxEligibleProjectCost > 0 && recommendedProjectCost < maxEligibleProjectCost - 5_000;

    const rationaleKeys: string[] = [];
    if (isRightSizedBelowEligible) rationaleKeys.push('right_sized_below_max');
    if (experience === 'beginner') rationaleKeys.push('beginner_start_small');
    if (comp.density === 'high') rationaleKeys.push('high_competition_trim');
    if (verification.hasConfirmedBuyer === true) rationaleKeys.push('confirmed_buyer_boost');
    if (population === null) rationaleKeys.push('missing_population_conservative');

    const breakdown = buildProjectCostBreakdown(recommendedProjectCost, template);
    const economics = estimateOperatingEconomics(recommendedProjectCost, template, {
        density: comp.density,
        experience,
        hasConfirmedBuyer: verification.hasConfirmedBuyer,
        hasRegularSupplier: verification.hasRegularSupplier,
    });

    return {
        recommendedProjectCost,
        isRightSizedBelowEligible,
        demandMultiplier,
        experienceMultiplier,
        competitionMultiplier,
        buyerBonusMultiplier,
        rationaleKeys,
        breakdown,
        economics,
    };
}

