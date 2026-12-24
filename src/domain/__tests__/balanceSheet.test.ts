import assert from 'node:assert/strict';
import test from 'node:test';
import { CATEGORY_TEMPLATES } from '../../data/categoryTemplates/index.ts';
import { calculateLoan } from '../financialEngine.ts';
import { buildProjectCostBreakdown, estimateOperatingEconomics } from '../unitEconomics.ts';
import { generateBalanceSheet } from '../balanceSheet.ts';

test('Opening & Year-1 balance sheets balance exactly for TC1 (₹10,000 margin)', () => {
  const loan = calculateLoan(10_000);
  const breakdown = buildProjectCostBreakdown(loan.projectCost, CATEGORY_TEMPLATES.dairy);
  const econ = estimateOperatingEconomics(loan.projectCost, CATEGORY_TEMPLATES.dairy);
  const bs = generateBalanceSheet(loan, breakdown, econ);

  assert.equal(bs.opening.isBalanced, true);
  assert.equal(bs.opening.assets.totalAssets, 100_000);
  assert.equal(bs.opening.liabilitiesAndEquity.remainingBankLoan, 90_000);
  assert.equal(bs.opening.liabilitiesAndEquity.ownerOwnMoney, 10_000);
  assert.equal(bs.year1Projected.isBalanced, true);
  assert.equal(bs.year1Projected.difference, 0);
});

test('Opening & Year-1 balance sheets balance exactly for TC2 (₹1,00,000 margin, Term Loan)', () => {
  const loan = calculateLoan(100_000);
  const breakdown = buildProjectCostBreakdown(loan.projectCost, CATEGORY_TEMPLATES.retail);
  const econ = estimateOperatingEconomics(loan.projectCost, CATEGORY_TEMPLATES.retail);
  const bs = generateBalanceSheet(loan, breakdown, econ);

  assert.equal(bs.opening.isBalanced, true);
  assert.equal(bs.opening.assets.totalAssets, 1_000_000);
  assert.equal(bs.year1Projected.isBalanced, true);
  assert.equal(bs.year1Projected.difference, 0);
});

test('Opening & Year-1 balance sheets balance exactly for TC3 (₹14,000 capped loan)', () => {
  const loan = calculateLoan(14_000);
  const breakdown = buildProjectCostBreakdown(loan.projectCost, CATEGORY_TEMPLATES.textiles);
  const econ = estimateOperatingEconomics(loan.projectCost, CATEGORY_TEMPLATES.textiles);
  const bs = generateBalanceSheet(loan, breakdown, econ);

  assert.equal(bs.opening.isBalanced, true);
  assert.equal(bs.opening.liabilitiesAndEquity.remainingBankLoan, 125_000);
  assert.equal(bs.opening.liabilitiesAndEquity.ownerOwnMoney, 15_000);
  assert.equal(bs.year1Projected.isBalanced, true);
});

test('Year-1 balance sheet also balances when moratorium interest is capitalized', () => {
  const loan = calculateLoan(10_000, { moratoriumMode: 'capitalize' });
  const breakdown = buildProjectCostBreakdown(loan.projectCost, CATEGORY_TEMPLATES.dairy);
  const econ = estimateOperatingEconomics(loan.projectCost, CATEGORY_TEMPLATES.dairy);
  const bs = generateBalanceSheet(loan, breakdown, econ);

  assert.equal(bs.opening.isBalanced, true);
  assert.equal(bs.year1Projected.isBalanced, true);
});
