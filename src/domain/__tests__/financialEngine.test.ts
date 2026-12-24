import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateLoan } from '../financialEngine.ts';
import { runStressTest } from '../stressTest.ts';
import { estimateOperatingEconomics } from '../unitEconomics.ts';
import { CATEGORY_TEMPLATES } from '../../data/categoryTemplates/index.ts';

test('TC1: Margin ₹10,000 => Micro Finance, loan ₹90,000, instalment ~₹9,001/quarter', () => {
    const res = calculateLoan(10_000);
    assert.equal(res.status, 'ELIGIBLE');
    assert.equal(res.projectCost, 100_000);
    assert.equal(res.scheme?.id, 'micro_finance');
    assert.equal(res.loanAmount, 90_000);
    assert.equal(res.isLoanCapped, false);
    assert.equal(res.requiredUserContribution, 10_000);
    assert.equal(res.moratoriumQuarterlyInterest, 1462.5);
    assert.equal(Math.round(res.quarterlyInstalment), 9001);
    assert.equal(res.schedule[11].closingBalance, 0);
});

test('TC2: Margin ₹1,00,000 => Term Loan, loan ₹9,00,000, instalment ~₹44,729/quarter', () => {
    const res = calculateLoan(100_000);
    assert.equal(res.status, 'ELIGIBLE');
    assert.equal(res.projectCost, 1_000_000);
    assert.equal(res.scheme?.id, 'term_loan');
    assert.equal(res.loanAmount, 900_000);
    assert.equal(res.moratoriumQuarterlyInterest, 18_000);
    assert.equal(Math.round(res.quarterlyInstalment), 44_729);
    assert.equal(res.schedule[27].closingBalance, 0);
});

test('TC3: Margin ₹14,000 => project ₹1.40L, loan capped at ₹1.25L, contribution ₹15,000', () => {
    const res = calculateLoan(14_000);
    assert.equal(res.status, 'ELIGIBLE');
    assert.equal(res.projectCost, 140_000);
    assert.equal(res.uncappedLoan, 126_000);
    assert.equal(res.loanAmount, 125_000);
    assert.equal(res.isLoanCapped, true);
    assert.equal(res.requiredUserContribution, 15_000);
    assert.equal(res.extraContributionNeeded, 1_000);
    assert.equal(res.schedule[11].closingBalance, 0);
});

test('Above ₹50 lakh => NEITHER_SCHEME_APPLIES', () => {
    const res = calculateLoan(600_000);
    assert.equal(res.status, 'NEITHER_SCHEME_APPLIES');
    assert.equal(res.schedule.length, 0);
});

test('Capitalized moratorium option produces higher repayment instalment and zero final balance', () => {
    const payAsDue = calculateLoan(10_000, { moratoriumMode: 'pay_as_due' });
    const capitalized = calculateLoan(10_000, { moratoriumMode: 'capitalize' });
    assert.ok(capitalized.quarterlyInstalment > payAsDue.quarterlyInstalment);
    assert.equal(capitalized.schedule[0].payment, 0);
    assert.equal(capitalized.schedule[11].closingBalance, 0);
});

test('Stress test computes baseline, -30% sales, and 3-month lean season', () => {
    const loan = calculateLoan(10_000);
    const econ = estimateOperatingEconomics(loan.projectCost, CATEGORY_TEMPLATES.dairy);
    const stress = runStressTest(loan, econ, 65);
    assert.ok(stress.scenarios.sales_drop_30.quarterlyRevenue < stress.scenarios.baseline.quarterlyRevenue);
    assert.ok(stress.scenarios.lean_season_3m.quarterlyRevenue < stress.scenarios.sales_drop_30.quarterlyRevenue);
});

