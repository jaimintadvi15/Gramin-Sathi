import assert from 'node:assert/strict';
import test from 'node:test';
import { CATEGORY_TEMPLATES } from '../../data/categoryTemplates/index.ts';
import { ANAND_DISTRICT_DATA } from '../../data/pilotDistrict/anand.ts';
import type { LocalVerificationInput } from '../../data/types.ts';
import { calculateLoan } from '../financialEngine.ts';
import { generateBusinessIdeas } from '../ideaGenerator.ts';
import { checkBusinessFeasibility } from '../feasibilityChecker.ts';
import { calculateStartupCapital } from '../startupCalculator.ts';
import { assessBusinessRisks } from '../riskAssessment.ts';
import { estimateOperatingEconomics } from '../unitEconomics.ts';
import { runStressTest } from '../stressTest.ts';

const verifiedLowComp: LocalVerificationInput = {
  skipped: false,
  nearbyCompetitors: 1,
  hasRegularSupplier: true,
  hasConfirmedBuyer: true,
  leanMonthsCount: 3,
  notes: '',
  verifiedAt: '2026-12-24T00:00:00.000Z',
};

test('Idea Generator ranks tailoring ideas highest for tailoring skills + existing machine', () => {
  const ranked = generateBusinessIdeas({
    marginMoney: 15_000,
    skillsText: 'tailoring blouse stitching',
    experience: 'some',
    resources: ['basic_machine_or_tools', 'own_shed_or_land'],
    village: ANAND_DISTRICT_DATA.villages[0],
  });
  assert.ok(ranked.length >= 6);
  assert.equal(ranked[0].idea.category, 'textiles');
  assert.equal(ranked[0].capitalFit, 'fits_now');
});

test('Feasibility Checker flags >₹50L as NOT_PRACTICAL and healthy verified plan higher', () => {
  const village = ANAND_DISTRICT_DATA.villages[0];
  const healthy = checkBusinessFeasibility({
    ideaName: 'Dairy Unit',
    targetProjectCost: 100_000,
    marginMoney: 10_000,
    template: CATEGORY_TEMPLATES.dairy,
    village,
    experience: 'experienced',
    verification: verifiedLowComp,
    expectedDemandLevel: 'high',
  });
  const oversized = checkBusinessFeasibility({
    ideaName: 'Mega Dairy',
    targetProjectCost: 6_000_000,
    marginMoney: 600_000,
    template: CATEGORY_TEMPLATES.dairy,
    village,
    experience: 'beginner',
    verification: verifiedLowComp,
    expectedDemandLevel: 'low',
  });
  assert.ok(healthy.overallScore > oversized.overallScore);
  assert.equal(oversized.verdict, 'NOT_PRACTICAL');
  assert.equal(healthy.pillars.length, 4);
});

test('Startup Capital Calculator integrates rented deposit, working capital, contingency & loan cap', () => {
  const own = calculateStartupCapital({
    category: 'retail',
    scale: 'starter',
    premises: 'own_home',
    workingCapitalMonths: 1,
    contingencyPct: 10,
    availableMargin: 15_000,
  });
  const rented = calculateStartupCapital({
    category: 'retail',
    scale: 'starter',
    premises: 'rented',
    workingCapitalMonths: 2,
    contingencyPct: 10,
    availableMargin: 15_000,
  });
  assert.ok(rented.totalStartupRequired > own.totalStartupRequired);
  assert.equal(rented.loanFit.status, 'ELIGIBLE');
  assert.ok(rented.items.some((i) => i.id === 'rent_deposit'));
});

test('Risk Assessment identifies financial and operational risks with higher score when unverified/tight', () => {
  const village = ANAND_DISTRICT_DATA.villages[0];
  const loan = calculateLoan(14_000); // capped at ₹1.25L => extra margin gap ₹1,000
  const econ = estimateOperatingEconomics(loan.projectCost, CATEGORY_TEMPLATES.retail, {
    density: 'high',
    experience: 'beginner',
    hasConfirmedBuyer: false,
    hasRegularSupplier: false,
  });
  const stress = runStressTest(loan, econ, 50);
  const report = assessBusinessRisks({
    template: CATEGORY_TEMPLATES.retail,
    loan,
    stress,
    experience: 'beginner',
    verification: {
      skipped: false,
      nearbyCompetitors: 7,
      hasRegularSupplier: false,
      hasConfirmedBuyer: false,
      leanMonthsCount: 3,
      notes: '',
      verifiedAt: '2026-12-24',
    },
    village,
  });
  assert.ok(report.risks.some((r) => r.id === 'margin_gap' && r.severity === 'high'));
  assert.ok(report.risks.some((r) => r.domain === 'financial'));
  assert.ok(report.risks.some((r) => r.domain === 'operational'));
  assert.ok(report.overallRiskScore >= 50);
});
