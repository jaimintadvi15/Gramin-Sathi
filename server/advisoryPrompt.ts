import type {
    AdvisoryNarrative,
    CategoryTemplate,
    Language,
    LocalVerificationInput,
    VillageRecord,
} from '../src/data/types.ts';
import type { LoanCalculationResult } from '../src/domain/financialEngine.ts';
import type { StressTestReport } from '../src/domain/stressTest.ts';
import type { VerdictResult } from '../src/domain/verdictEngine.ts';

export interface AdvisoryPayload {
    language: Language;
    villageName: string;
    blockName: string;
    districtName: string;
    villagePopulation: number | null;
    categoryName: string;
    skills: string;
    experience: string;
    verdict: VerdictResult['verdict'];
    loanSummary: {
        schemeName: string;
        projectCost: number;
        loanAmount: number;
        requiredUserContribution: number;
        quarterlyInstalment: number;
        isLoanCapped: boolean;
        extraContributionNeeded: number;
        isRecommendedBelowMax: boolean;
        maxEligibleProjectCost: number;
    };
    stressSummary: {
        baselineDscr: number | null;
        drop30CanService: boolean;
        leanSeasonCanService: boolean;
        recommendedReserve: number;
    };
    competitorCount: number | null;
    verificationSummary: {
        hasRegularSupplier: boolean | null;
        hasConfirmedBuyer: boolean | null;
    };
}

export function buildGroundedAdvisoryPrompt(payload: AdvisoryPayload): string {
    const langName = payload.language === 'gu' ? 'Gujarati' : payload.language === 'hi' ? 'Hindi' : 'English';
    return `You are GraminSaathi, a plain-language business advisor for first-time rural entrepreneurs in India.
Respond ONLY in strict JSON matching this schema:
{
  "summaryHeadline": string,
  "viabilityExplanation": string,
  "sizingExplanation": string,
  "repaymentExplanation": string,
  "nicheHighlights": string[],
  "actionSteps": string[],
  "disclaimer": string
}
RULES:
1. Write strictly in simple ${langName}.
2. NEVER calculate, modify, or invent any money figures, loan amounts, interest rates, or local statistics.
3. Only reference numbers verbatim from the JSON INPUT. If null, state data is not available and should be verified locally.
VERIFIED INPUT:
${JSON.stringify(payload, null, 2)}
`;
}

export function buildDeterministicNarrative(params: {
    language: Language;
    village: VillageRecord | undefined;
    customVillageName: string;
    template: CategoryTemplate;
    loan: LoanCalculationResult;
    stress: StressTestReport;
    verdict: VerdictResult;
    competitorCount: number | null;
    verification: LocalVerificationInput;
    maxEligibleProjectCost: number;
}): AdvisoryNarrative {
    const { language, village, customVillageName, template, loan, stress, verdict, competitorCount, maxEligibleProjectCost } = params;
    const vName = village?.name ?? (customVillageName.trim() || 'your village');
    const fmt = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
    const pop = village?.population.value ?? null;
    const isOut = loan.status === 'NEITHER_SCHEME_APPLIES';

    if (language === 'gu') {
        const verdictGu = verdict.verdict === 'PROCEED' ? 'આગળ વધો' : verdict.verdict === 'MODIFY' ? 'ફેરફાર કરો' : 'ફરી વિચારો';
        return {
            source: 'deterministic_fallback',
            language,
            summaryHeadline: `${vName} માટે સલાહ: ${verdictGu}`,
            viabilityExplanation: pop !== null ? `${vName} ની વસ્તી (2011) ${pop.toLocaleString('en-IN')} છે. ${competitorCount !== null ? `નજીકમાં ${competitorCount} સમાન દુકાનો નોંધાયેલ છે.` : 'નજીકની દુકાનોની સંખ્યા ઓફલાઇન ઉપલબ્ધ નથી.'}` : `${vName} માટે વસ્તી ડેટા ઉપલબ્ધ નથી; સ્થાનિક ચકાસણી કરો.`,
            sizingExplanation: isOut ? `પ્રોજેક્ટ ખર્ચ ${fmt(loan.projectCost)} ₹50 લાખથી વધુ છે. કોઈ યોજના લાગુ પડતી નથી.` : loan.projectCost < maxEligibleProjectCost - 5_000 ? `તમે ${fmt(maxEligibleProjectCost)} સુધી પાત્ર છો, પરંતુ સલામત હપ્તા માટે ${fmt(loan.projectCost)} થી શરૂ કરવાની ભલામણ છે.` : `ભલામણ કરેલ પ્રોજેક્ટ કદ ${fmt(loan.projectCost)} છે.`,
            repaymentExplanation: isOut ? 'ઓછા કદ સાથે ફરી ગણતરી કરો.' : `ત્રિમાસિક હપ્તો અંદાજે ${fmt(loan.quarterlyInstalment)} રહેશે. ${stress.passesAllStress ? '30% ઘટાડા કે મંદીમાં પણ ચૂકવી શકાય.' : `અંદાજે ${fmt(stress.recommendedCashReserve)} ની બચત રાખો.`}`,
            nicheHighlights: template.underservedNiches.map((n) => n.gu),
            actionSteps: ['2–3 સપ્લાયર પાસેથી લેખિત કોટેશન લો.', 'મફત ઉદ્યમ રજીસ્ટ્રેશન પૂર્ણ કરો.', 'દસ્તાવેજ ચેકલિસ્ટ તૈયાર રાખો.'],
            disclaimer: 'આ ગણતરી કોડ દ્વારા કરવામાં આવી છે (AI દ્વારા નહીં).',
        };
    }

    if (language === 'hi') {
        const verdictHi = verdict.verdict === 'PROCEED' ? 'आगे बढ़ें' : verdict.verdict === 'MODIFY' ? 'बदलाव करें' : 'दोबारा सोचें';
        return {
            source: 'deterministic_fallback',
            language,
            summaryHeadline: `${vName} के लिए सलाह: ${verdictHi}`,
            viabilityExplanation: pop !== null ? `${vName} की जनसंख्या (2011) ${pop.toLocaleString('en-IN')} है। ${competitorCount !== null ? `पास में ${competitorCount} समान दुकानें हैं।` : 'समान दुकानों का डेटा ऑफलाइन उपलब्ध नहीं है।'}` : `${vName} का जनसंख्या डेटा उपलब्ध नहीं है।`,
            sizingExplanation: isOut ? `प्रोजेक्ट लागत ${fmt(loan.projectCost)} ₹50 लाख से अधिक है।` : loan.projectCost < maxEligibleProjectCost - 5_000 ? `आप ${fmt(maxEligibleProjectCost)} तक पात्र हैं, पर सुरक्षित किश्त हेतु ${fmt(loan.projectCost)} की सलाह है।` : `अनुशंसित आकार ${fmt(loan.projectCost)} है।`,
            repaymentExplanation: isOut ? 'छोटे आकार से जांचें।' : `तिमाही किश्त लगभग ${fmt(loan.quarterlyInstalment)} होगी। ${stress.passesAllStress ? '30% गिरावट या मंदी में भी किश्त चुक सकती है।' : `${fmt(stress.recommendedCashReserve)} की आपातकालीन बचत रखें।`}`,
            nicheHighlights: template.underservedNiches.map((n) => n.hi),
            actionSteps: ['2–3 सप्लायर से कोटेशन लें।', 'निःशुल्क उद्यम रजिस्ट्रेशन करें।', 'दस्तावेज़ चेकलिस्ट मिला लें।'],
            disclaimer: 'सभी गणनाएं कोड द्वारा की गई हैं (AI से नहीं)।',
        };
    }

    return {
        source: 'deterministic_fallback',
        language,
        summaryHeadline: `Recommendation for ${vName}: ${verdict.verdict}`,
        viabilityExplanation: pop !== null ? `${vName} had a Census 2011 population of ${pop.toLocaleString('en-IN')}. ${competitorCount !== null ? `Based on your local check, ${competitorCount} similar shops operate nearby.` : 'Competitor count is unavailable offline — verify locally.'}` : `Official village population is unavailable offline for ${vName}.`,
        sizingExplanation: isOut ? `At ${fmt(loan.projectCost)}, neither scheme applies (above ₹50 lakh limit).` : loan.projectCost < maxEligibleProjectCost - 5_000 ? `You qualify for up to ${fmt(maxEligibleProjectCost)}, but starting at ${fmt(loan.projectCost)} matches village scale safely.` : `Recommended project size is ${fmt(loan.projectCost)}.`,
        repaymentExplanation: isOut ? 'Consider scaling under ₹50 lakh.' : `Quarterly instalment is ${fmt(loan.quarterlyInstalment)}. ${stress.passesAllStress ? 'Cash flow covers instalments in both −30% drop and 3-month lean season.' : `Keep a cash reserve of ${fmt(stress.recommendedCashReserve)} for slow months.`}`,
        nicheHighlights: template.underservedNiches.map((n) => n.en),
        actionSteps: ['Collect 2–3 written supplier quotes.', 'Complete free Udyam registration.', 'Tick every item in the bank checklist.'],
        disclaimer: 'All numbers are computed strictly in code, never by the AI model.',
    };
}

