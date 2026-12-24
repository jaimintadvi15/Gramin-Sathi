import type {
  CategoryTemplate,
  ExperienceLevel,
  LocalVerificationInput,
  LocalizedText,
  VillageRecord,
} from '../data/types.ts';
import { calculateLoan } from './financialEngine.ts';
import { runStressTest } from './stressTest.ts';
import { estimateOperatingEconomics, resolveCompetitorProfile } from './unitEconomics.ts';

export type FeasibilityVerdict = 'PRACTICAL' | 'CAUTION' | 'NOT_PRACTICAL';

export interface FeasibilityPillar {
  id: 'demand' | 'competition' | 'expenses' | 'capital';
  label: LocalizedText;
  score: number; // 0-100
  status: 'strong' | 'moderate' | 'weak';
  detail: LocalizedText;
}

export interface FeasibilityCheckResult {
  overallScore: number; // 0-100
  verdict: FeasibilityVerdict;
  pillars: FeasibilityPillar[];
  missingDataFlags: LocalizedText[];
  monthlySurplusBeforeLoan: number;
  quarterlyDebtService: number;
  baselineDscr: number | null;
}

export function checkBusinessFeasibility(params: {
  ideaName: string;
  targetProjectCost: number;
  marginMoney: number;
  template: CategoryTemplate;
  village?: VillageRecord;
  experience: ExperienceLevel;
  verification: LocalVerificationInput;
  expectedDemandLevel: 'low' | 'medium' | 'high';
  monthlyFixedExpenseOverride?: number | null;
}): FeasibilityCheckResult {
  const {
    targetProjectCost,
    marginMoney,
    template,
    village,
    experience,
    verification,
    expectedDemandLevel,
    monthlyFixedExpenseOverride,
  } = params;

  const missingDataFlags: LocalizedText[] = [];
  const competitors = resolveCompetitorProfile(village, template.id, verification);
  const loan = calculateLoan(marginMoney, { targetProjectCost });
  const baseEcon = estimateOperatingEconomics(targetProjectCost, template, {
    density: competitors.density,
    experience,
    hasConfirmedBuyer: verification.hasConfirmedBuyer,
    hasRegularSupplier: verification.hasRegularSupplier,
  });

  const fixedMonthly =
    monthlyFixedExpenseOverride !== undefined && monthlyFixedExpenseOverride !== null && monthlyFixedExpenseOverride >= 0
      ? monthlyFixedExpenseOverride
      : baseEcon.monthlyFixedCosts;

  const adjustedEcon = {
    ...baseEcon,
    monthlyFixedCosts: fixedMonthly,
    monthlyTotalOpex: fixedMonthly + baseEcon.monthlyVariableCosts,
    quarterlyFixedCosts: fixedMonthly * 3,
    quarterlyTotalOpex: (fixedMonthly + baseEcon.monthlyVariableCosts) * 3,
    quarterlyOperatingCashFlow:
      baseEcon.estimatedQuarterlyRevenue - (fixedMonthly + baseEcon.monthlyVariableCosts) * 3,
  };

  const stress = runStressTest(loan, adjustedEcon, template.defaultLeanSeasonRevenuePct);
  const baselineDscr = stress.scenarios.baseline.dscr;
  const monthlySurplusBeforeLoan = Math.round(adjustedEcon.quarterlyOperatingCashFlow / 3);

  // Pillar 1: Demand
  const pop = village?.population.value ?? null;
  let demandScore = expectedDemandLevel === 'high' ? 84 : expectedDemandLevel === 'medium' ? 62 : 36;
  if (pop !== null) {
    if (pop >= 15_000) demandScore += 8;
    else if (pop < 8_000) demandScore -= 8;
  } else {
    missingDataFlags.push({
      en: 'Official village population not bundled offline; demand relies on your local judgment.',
      hi: 'आधिकारिक गांव जनसंख्या ऑफलाइन उपलब्ध नहीं; मांग आपके स्थानीय अनुमान पर आधारित है।',
      gu: 'સત્તાવાર ગામ વસ્તી ઓફલાઇન ઉપલબ્ધ નથી; માંગ તમારા સ્થાનિક અંદાજ પર આધારિત છે.',
    });
  }
  if (!verification.skipped && verification.hasConfirmedBuyer === true) demandScore += 8;
  if (!verification.skipped && verification.hasConfirmedBuyer === false) demandScore -= 12;
  demandScore = Math.max(15, Math.min(100, demandScore));

  // Pillar 2: Competition
  let competitionScore = 58;
  if (competitors.density === 'low') competitionScore = 88;
  else if (competitors.density === 'medium') competitionScore = 64;
  else if (competitors.density === 'high') competitionScore = 30;
  else {
    missingDataFlags.push({
      en: 'Nearby competitor count has not been verified locally yet.',
      hi: 'आसपास की समान दुकानों की संख्या अभी स्थानीय स्तर पर सत्यापित नहीं है।',
      gu: 'નજીકની સમાન દુકાનોની સંખ્યા હજી સ્થાનિક રીતે ચકાસાઈ નથી.',
    });
  }

  // Pillar 3: Expenses & Repayment Margin
  let expensesScore = 40;
  if (loan.status === 'NEITHER_SCHEME_APPLIES') {
    expensesScore = 20;
  } else if (baselineDscr !== null) {
    if (baselineDscr >= 1.8) expensesScore = 92;
    else if (baselineDscr >= 1.5) expensesScore = 78;
    else if (baselineDscr >= 1.2) expensesScore = 56;
    else expensesScore = 25;
  }
  if (!stress.scenarios.sales_drop_30.canServiceDebt) expensesScore = Math.max(15, expensesScore - 10);

  // Pillar 4: Capital Fit
  let capitalScore = 82;
  if (loan.status === 'NEITHER_SCHEME_APPLIES') {
    capitalScore = 15;
  } else if (loan.extraContributionNeeded > 0) {
    capitalScore = 50;
  } else if (targetProjectCost > loan.maxProjectCostFromMargin) {
    capitalScore = 35;
  } else if (marginMoney < 5_000) {
    capitalScore = 40;
  }

  const overallScore = Math.round(
    demandScore * 0.28 + competitionScore * 0.22 + expensesScore * 0.3 + capitalScore * 0.2,
  );

  let verdict: FeasibilityVerdict = 'PRACTICAL';
  if (loan.status === 'NEITHER_SCHEME_APPLIES' || overallScore < 48 || (baselineDscr !== null && baselineDscr < 1.1)) {
    verdict = 'NOT_PRACTICAL';
  } else if (overallScore < 70 || competitionScore < 45 || loan.extraContributionNeeded > 0) {
    verdict = 'CAUTION';
  }

  const statusOf = (s: number): FeasibilityPillar['status'] =>
    s >= 72 ? 'strong' : s >= 50 ? 'moderate' : 'weak';

  return {
    overallScore,
    verdict,
    missingDataFlags,
    monthlySurplusBeforeLoan,
    quarterlyDebtService: loan.quarterlyInstalment,
    baselineDscr,
    pillars: [
      {
        id: 'demand',
        label: { en: 'Local Demand', hi: 'स्थानीय मांग', gu: 'સ્થાનિક માંગ' },
        score: demandScore,
        status: statusOf(demandScore),
        detail: {
          en: pop !== null ? `Village Census 2011 base: ${pop.toLocaleString('en-IN')}.` : 'Village population unavailable; verify footfall locally.',
          hi: pop !== null ? `2011 जनगणना आधार: ${pop.toLocaleString('en-IN')}।` : 'जनसंख्या डेटा उपलब्ध नहीं; स्थानीय जांच करें।',
          gu: pop !== null ? `2011 જનગણના આધાર: ${pop.toLocaleString('en-IN')}.` : 'વસ્તી ડેટા ઉપલબ્ધ નથી; સ્થાનિક તપાસ કરો.',
        },
      },
      {
        id: 'competition',
        label: { en: 'Competition Level', hi: 'प्रतिस्पर्धा स्तर', gu: 'સ્પર્ધા સ્તર' },
        score: competitionScore,
        status: statusOf(competitionScore),
        detail: {
          en: competitors.count !== null ? `${competitors.count} similar units within 5 km (${competitors.density}).` : 'Unverified locally — confirm nearby shops.',
          hi: competitors.count !== null ? `5 किमी में ${competitors.count} समान इकाइयां।` : 'स्थानीय जांच बाकी है।',
          gu: competitors.count !== null ? `5 કિમીમાં ${competitors.count} સમાન એકમો.` : 'સ્થાનિક તપાસ બાકી છે.',
        },
      },
      {
        id: 'expenses',
        label: { en: 'Expenses & Repayment', hi: 'खर्च और किश्त क्षमता', gu: 'ખર્ચ અને હપ્તા ક્ષમતા' },
        score: expensesScore,
        status: statusOf(expensesScore),
        detail: {
          en:
            loan.status === 'NEITHER_SCHEME_APPLIES'
              ? 'Above ₹50 lakh scheme limit.'
              : `About ₹${monthlySurplusBeforeLoan.toLocaleString('en-IN')}/mo left before ₹${Math.round(loan.quarterlyInstalment / 3).toLocaleString('en-IN')}/mo loan saving.`,
          hi:
            loan.status === 'NEITHER_SCHEME_APPLIES'
              ? '₹50 लाख योजना सीमा से ऊपर।'
              : `किश्त से पहले ₹${monthlySurplusBeforeLoan.toLocaleString('en-IN')}/माह बचत vs ₹${Math.round(loan.quarterlyInstalment / 3).toLocaleString('en-IN')}/माह किश्त।`,
          gu:
            loan.status === 'NEITHER_SCHEME_APPLIES'
              ? '₹50 લાખ યોજના મર્યાદાથી વધુ.'
              : `હપ્તા પહેલા ₹${monthlySurplusBeforeLoan.toLocaleString('en-IN')}/માસ બચત vs ₹${Math.round(loan.quarterlyInstalment / 3).toLocaleString('en-IN')}/માસ હપ્તો.`,
        },
      },
      {
        id: 'capital',
        label: { en: 'Capital & Loan Fit', hi: 'पूंजी और लोन मेल', gu: 'મૂડી અને લોન મેળ' },
        score: capitalScore,
        status: statusOf(capitalScore),
        detail: {
          en:
            loan.status === 'NEITHER_SCHEME_APPLIES'
              ? 'Neither scheme applies above ₹50 lakh.'
              : loan.extraContributionNeeded > 0
                ? `Cap gap: extra ₹${loan.extraContributionNeeded.toLocaleString('en-IN')} own money needed.`
                : `Own contribution required: ₹${loan.requiredUserContribution.toLocaleString('en-IN')}.`,
          hi:
            loan.status === 'NEITHER_SCHEME_APPLIES'
              ? '₹50 लाख से ऊपर कोई योजना लागू नहीं।'
              : loan.extraContributionNeeded > 0
                ? `अतिरिक्त ₹${loan.extraContributionNeeded.toLocaleString('en-IN')} मार्जिन आवश्यक।`
                : `आवश्यक अपना योगदान: ₹${loan.requiredUserContribution.toLocaleString('en-IN')}।`,
          gu:
            loan.status === 'NEITHER_SCHEME_APPLIES'
              ? '₹50 લાખથી વધુ કોઈ યોજના લાગુ નથી.'
              : loan.extraContributionNeeded > 0
                ? `વધારાના ₹${loan.extraContributionNeeded.toLocaleString('en-IN')} માર્જિન જરૂરી.`
                : `જરૂરી પોતાનું યોગદાન: ₹${loan.requiredUserContribution.toLocaleString('en-IN')}.`,
        },
      },
    ],
  };
}
