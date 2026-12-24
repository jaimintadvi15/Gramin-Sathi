import assert from 'node:assert/strict';
import test from 'node:test';
import { CATEGORY_TEMPLATES } from '../../data/categoryTemplates/index.ts';
import { calculateLoan } from '../financialEngine.ts';
import { estimateOperatingEconomics, estimateRightSizedProject } from '../unitEconomics.ts';
import { runStressTest } from '../stressTest.ts';
import { evaluateVerdict } from '../verdictEngine.ts';
import {
  EMPTY_REAL_NUMBERS,
  applyRealNumbersToEconomics,
  computeUserMonthlyRevenue,
} from '../realNumbers.ts';

test('Disabled real numbers leaves template estimate untouched', () => {
  const base = estimateOperatingEconomics(100_000, CATEGORY_TEMPLATES.dairy);
  const result = applyRealNumbersToEconomics(base, EMPTY_REAL_NUMBERS, CATEGORY_TEMPLATES.dairy);
  assert.equal(result.activeSource, 'model_estimate');
  assert.equal(result.economics.estimatedMonthlyRevenue, base.estimatedMonthlyRevenue);
  assert.equal(result.economics.monthlyTotalOpex, base.monthlyTotalOpex);
});

test('Unit price × daily units × days open computes exact monthly revenue and scales variable cost', () => {
  const base = estimateOperatingEconomics(100_000, CATEGORY_TEMPLATES.dairy);
  const monthlyRev = computeUserMonthlyRevenue({
    ...EMPTY_REAL_NUMBERS,
    enabled: true,
    unitPrice: 60, // ₹60/litre
    dailyUnits: 20, // 20 litres/day
    daysOpenPerMonth: 30,
  });
  assert.equal(monthlyRev, 36_000);

  const result = applyRealNumbersToEconomics(
    base,
    {
      ...EMPTY_REAL_NUMBERS,
      enabled: true,
      unitPrice: 60,
      dailyUnits: 20,
      daysOpenPerMonth: 30,
    },
    CATEGORY_TEMPLATES.dairy,
  );
  assert.equal(result.activeSource, 'user_numbers');
  assert.equal(result.isUsingUserRevenue, true);
  assert.equal(result.isUsingUserVariableCost, false);
  assert.equal(result.economics.estimatedMonthlyRevenue, 36_000);
  assert.equal(result.economics.estimatedQuarterlyRevenue, 108_000);
});

test('Direct monthly sales and expense overrides recalculate verdict from PROCEED to RECONSIDER', () => {
  const loan = calculateLoan(10_000); // ₹9,001/quarter EMI (~₹3,000/mo)
  const base = estimateOperatingEconomics(loan.projectCost, CATEGORY_TEMPLATES.retail);
  const rightSized = estimateRightSizedProject(
    loan.maxProjectCostFromMargin,
    CATEGORY_TEMPLATES.retail,
    undefined,
    'some',
    { skipped: true, nearbyCompetitors: null, hasRegularSupplier: null, hasConfirmedBuyer: null, leanMonthsCount: null, notes: '', verifiedAt: null },
  );

  // Realistic low sales & high expenses that cannot cover loan
  const tightResult = applyRealNumbersToEconomics(
    base,
    {
      ...EMPTY_REAL_NUMBERS,
      enabled: true,
      monthlySalesOverride: 15_000,
      monthlyVariableCostOverride: 12_000,
      monthlyFixedCostOverride: 2_500, // leaves only ₹500/mo vs ~₹3,000/mo EMI
    },
    CATEGORY_TEMPLATES.retail,
  );
  const tightStress = runStressTest(loan, tightResult.economics, 50);
  const tightVerdict = evaluateVerdict({
    category: 'retail',
    loan,
    stress: tightStress,
    rightSized,
    competitorDensity: 'low',
    verification: { skipped: true, nearbyCompetitors: null, hasRegularSupplier: null, hasConfirmedBuyer: null, leanMonthsCount: null, notes: '', verifiedAt: null },
  });
  assert.equal(tightResult.economics.quarterlyOperatingCashFlow, 1_500);
  assert.equal(tightVerdict.verdict, 'RECONSIDER');

  // Strong real local numbers flip verdict to PROCEED
  const strongResult = applyRealNumbersToEconomics(
    base,
    {
      ...EMPTY_REAL_NUMBERS,
      enabled: true,
      monthlySalesOverride: 60_000,
      monthlyVariableCostOverride: 38_000,
      monthlyFixedCostOverride: 3_000, // leaves ₹19,000/mo vs ~₹3,000/mo EMI
    },
    CATEGORY_TEMPLATES.retail,
  );
  const strongStress = runStressTest(loan, strongResult.economics, 50);
  const strongVerdict = evaluateVerdict({
    category: 'retail',
    loan,
    stress: strongStress,
    rightSized,
    competitorDensity: 'low',
    verification: { skipped: false, nearbyCompetitors: 1, hasRegularSupplier: true, hasConfirmedBuyer: true, leanMonthsCount: 3, notes: '', verifiedAt: '2026-12-24' },
  });
  assert.equal(strongResult.economics.quarterlyOperatingCashFlow, 57_000);
  assert.equal(strongVerdict.verdict, 'PROCEED');
});
