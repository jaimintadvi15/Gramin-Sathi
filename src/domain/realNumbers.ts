import type { CategoryTemplate, RealNumbersInput } from '../data/types.ts';
import { round2 } from './financialEngine.ts';
import type { OperatingEconomics } from './unitEconomics.ts';

export const DEFAULT_DAYS_OPEN: Record<CategoryTemplate['id'], number> = {
  dairy: 30,
  retail: 26,
  textiles: 25,
};

export const EMPTY_REAL_NUMBERS: RealNumbersInput = {
  enabled: false,
  unitPrice: null,
  dailyUnits: null,
  daysOpenPerMonth: null,
  monthlySalesOverride: null,
  monthlyVariableCostOverride: null,
  monthlyFixedCostOverride: null,
};

export function computeUserMonthlyRevenue(
  input: RealNumbersInput,
  fallbackDaysOpen = 26,
): number | null {
  if (!input.enabled) return null;

  if (
    input.monthlySalesOverride !== null &&
    Number.isFinite(input.monthlySalesOverride) &&
    input.monthlySalesOverride >= 0
  ) {
    return round2(input.monthlySalesOverride);
  }

  if (
    input.unitPrice !== null &&
    input.dailyUnits !== null &&
    Number.isFinite(input.unitPrice) &&
    Number.isFinite(input.dailyUnits) &&
    input.unitPrice >= 0 &&
    input.dailyUnits >= 0
  ) {
    const days =
      input.daysOpenPerMonth !== null && Number.isFinite(input.daysOpenPerMonth) && input.daysOpenPerMonth > 0
        ? Math.min(31, input.daysOpenPerMonth)
        : fallbackDaysOpen;
    return round2(input.unitPrice * input.dailyUnits * days);
  }

  return null;
}

export interface EffectiveEconomicsResult {
  economics: OperatingEconomics;
  isUsingUserRevenue: boolean;
  isUsingUserVariableCost: boolean;
  isUsingUserFixedCost: boolean;
  activeSource: 'user_numbers' | 'model_estimate';
}

/**
 * Applies optional user-entered real local prices, daily sales, and expenses
 * over model-estimated economics strictly in deterministic TypeScript code.
 */
export function applyRealNumbersToEconomics(
  baseEconomics: OperatingEconomics,
  realNumbers: RealNumbersInput | undefined,
  template: CategoryTemplate,
): EffectiveEconomicsResult {
  if (!realNumbers || !realNumbers.enabled) {
    return {
      economics: baseEconomics,
      isUsingUserRevenue: false,
      isUsingUserVariableCost: false,
      isUsingUserFixedCost: false,
      activeSource: 'model_estimate',
    };
  }

  const userMonthlyRev = computeUserMonthlyRevenue(
    realNumbers,
    DEFAULT_DAYS_OPEN[template.id],
  );
  const isUsingUserRevenue = userMonthlyRev !== null;

  const isUsingUserVariableCost =
    realNumbers.monthlyVariableCostOverride !== null &&
    Number.isFinite(realNumbers.monthlyVariableCostOverride) &&
    realNumbers.monthlyVariableCostOverride >= 0;

  const isUsingUserFixedCost =
    realNumbers.monthlyFixedCostOverride !== null &&
    Number.isFinite(realNumbers.monthlyFixedCostOverride) &&
    realNumbers.monthlyFixedCostOverride >= 0;

  const hasAnyOverride =
    isUsingUserRevenue || isUsingUserVariableCost || isUsingUserFixedCost;

  if (!hasAnyOverride) {
    return {
      economics: baseEconomics,
      isUsingUserRevenue: false,
      isUsingUserVariableCost: false,
      isUsingUserFixedCost: false,
      activeSource: 'model_estimate',
    };
  }

  const estimatedMonthlyRevenue = isUsingUserRevenue
    ? userMonthlyRev!
    : baseEconomics.estimatedMonthlyRevenue;

  // If user updated revenue but did not override variable cost, scale variable costs proportionally
  const revRatio =
    baseEconomics.estimatedMonthlyRevenue > 0
      ? estimatedMonthlyRevenue / baseEconomics.estimatedMonthlyRevenue
      : 1;

  const monthlyVariableCosts = isUsingUserVariableCost
    ? round2(realNumbers.monthlyVariableCostOverride!)
    : round2(baseEconomics.monthlyVariableCosts * revRatio);

  const monthlyFixedCosts = isUsingUserFixedCost
    ? round2(realNumbers.monthlyFixedCostOverride!)
    : baseEconomics.monthlyFixedCosts;

  const monthlyTotalOpex = round2(monthlyFixedCosts + monthlyVariableCosts);
  const quarterlyFixedCosts = round2(monthlyFixedCosts * 3);
  const quarterlyVariableCosts = round2(monthlyVariableCosts * 3);
  const quarterlyTotalOpex = round2(monthlyTotalOpex * 3);
  const estimatedQuarterlyRevenue = round2(estimatedMonthlyRevenue * 3);
  const quarterlyOperatingCashFlow = round2(estimatedQuarterlyRevenue - quarterlyTotalOpex);
  const recommendedWorkingCapital = round2(
    (monthlyTotalOpex / 30) * template.workingCapitalCycleDays,
  );

  // Keep line-item display aligned when revenue scales without explicit variable override
  const costLineItems = baseEconomics.costLineItems.map((line) => {
    if (line.kind === 'variable_pct' && !isUsingUserVariableCost) {
      const m = round2(line.monthlyAmount * revRatio);
      return { ...line, monthlyAmount: m, quarterlyAmount: round2(m * 3) };
    }
    return line;
  });

  return {
    economics: {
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
    },
    isUsingUserRevenue,
    isUsingUserVariableCost,
    isUsingUserFixedCost,
    activeSource: 'user_numbers',
  };
}
