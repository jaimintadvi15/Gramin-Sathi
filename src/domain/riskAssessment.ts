import type {
  CategoryTemplate,
  ExperienceLevel,
  LocalVerificationInput,
  LocalizedText,
  VillageRecord,
} from '../data/types.ts';
import type { LoanCalculationResult } from './financialEngine.ts';
import type { StressTestReport } from './stressTest.ts';
import { resolveCompetitorProfile } from './unitEconomics.ts';

export type RiskSeverity = 'low' | 'medium' | 'high';
export type RiskDomain = 'financial' | 'operational';

export interface RiskItem {
  id: string;
  domain: RiskDomain;
  severity: RiskSeverity;
  score: number; // 0-100
  title: LocalizedText;
  trigger: LocalizedText;
  mitigation: LocalizedText;
}

export interface RiskAssessmentReport {
  overallRiskScore: number; // 0-100 (higher = riskier)
  overallLevel: RiskSeverity;
  financialScore: number;
  operationalScore: number;
  risks: RiskItem[];
}

export function assessBusinessRisks(params: {
  template: CategoryTemplate;
  loan: LoanCalculationResult;
  stress: StressTestReport;
  experience: ExperienceLevel;
  verification: LocalVerificationInput;
  village?: VillageRecord;
}): RiskAssessmentReport {
  const { template, loan, stress, experience, verification, village } = params;
  const comp = resolveCompetitorProfile(village, template.id, verification);
  const risks: RiskItem[] = [];

  // 1. Debt Burden / DSCR
  const baseDscr = stress.scenarios.baseline.dscr;
  const debtScore =
    loan.status === 'NEITHER_SCHEME_APPLIES'
      ? 92
      : baseDscr === null
        ? 25
        : baseDscr < 1.2
          ? 85
          : baseDscr < 1.5
            ? 58
            : 25;
  risks.push({
    id: 'debt_burden',
    domain: 'financial',
    severity: debtScore >= 70 ? 'high' : debtScore >= 45 ? 'medium' : 'low',
    score: debtScore,
    title: { en: 'Loan Instalment Pressure', hi: 'लोन किश्त का दबाव', gu: 'લોન હપ્તાનું દબાણ' },
    trigger: {
      en:
        loan.status === 'NEITHER_SCHEME_APPLIES'
          ? 'Project cost exceeds ₹50 lakh scheme limit.'
          : debtScore >= 70
            ? 'Monthly earnings barely cover the loan instalment — high default risk.'
            : debtScore >= 45
              ? 'Small cushion left after expenses and loan instalment.'
              : 'Monthly earnings leave comfortable room after paying the loan instalment.',
      hi:
        loan.status === 'NEITHER_SCHEME_APPLIES'
          ? 'प्रोजेक्ट लागत ₹50 लाख सीमा से अधिक है।'
          : debtScore >= 70
            ? 'मासिक कमाई से किश्त भरना कठिन होगा — भारी दबाव।'
            : debtScore >= 45
              ? 'खर्च और किश्त के बाद बहुत कम बचत बचती है।'
              : 'खर्च और किश्त के बाद भी आरामदायक बचत रहती है।',
      gu:
        loan.status === 'NEITHER_SCHEME_APPLIES'
          ? 'પ્રોજેક્ટ ખર્ચ ₹50 લાખની મર્યાદાથી વધુ છે.'
          : debtScore >= 70
            ? 'માસિક કમાણીમાંથી હપ્તો ભરવો મુશ્કેલ પડશે.'
            : debtScore >= 45
              ? 'ખર્ચ અને હપ્તા પછી બહુ ઓછી બચત રહે છે.'
              : 'ખર્ચ અને હપ્તા પછી પણ સારી બચત રહે છે.',
    },
    mitigation: {
      en: 'Reduce starting project size or borrow only what matches verified demand.',
      hi: 'शुरुआती आकार घटाएं और केवल उतनी ही राशि लें जितनी पक्की मांग हो।',
      gu: 'શરૂઆતનું કદ ઘટાડો અને ફક્ત પાકી માંગ મુજબ જ લોન લો.',
    },
  });

  // 2. Lean Season & Sales Drop Cash Shock
  const dropOk = stress.scenarios.sales_drop_30.canServiceDebt;
  const leanOk = stress.scenarios.lean_season_3m.canServiceDebt;
  const shockScore = !dropOk && !leanOk ? 82 : !dropOk || !leanOk ? 56 : 24;
  risks.push({
    id: 'cash_shock',
    domain: 'financial',
    severity: shockScore >= 70 ? 'high' : shockScore >= 45 ? 'medium' : 'low',
    score: shockScore,
    title: { en: 'Lean Season / Sales Drop Shock', hi: 'मंदी / बिक्री गिरावट जोखिम', gu: 'મંદી / વેચાણ ઘટાડાનું જોખમ' },
    trigger: {
      en:
        shockScore >= 70
          ? 'Cash flow falls short in BOTH a 30% drop and a 3-month lean season.'
          : shockScore >= 45
            ? 'Cash flow turns tight during either a 30% drop or a 3-month lean season.'
            : 'Cash flow covers instalments even during simulated slowdowns.',
      hi:
        shockScore >= 70
          ? '30% गिरावट और 3 महीने की मंदी दोनों में किश्त पूरी नहीं पड़ेगी।'
          : shockScore >= 45
            ? 'बिक्री घटने या मंदी में किश्त पर दबाव पड़ेगा।'
            : 'मंदी में भी किश्त चुकने की गुंजाइश है।',
      gu:
        shockScore >= 70
          ? '30% ઘટાડો અને 3 મહિનાની મંદી બંનેમાં હપ્તો પૂરો નહીં થાય.'
          : shockScore >= 45
            ? 'વેચાણ ઘટે કે મંદીમાં હપ્તા પર દબાણ આવશે.'
            : 'મંદીમાં પણ હપ્તો ચૂકવી શકાય તેવી સ્થિતિ છે.',
    },
    mitigation: {
      en: `Keep an emergency reserve of ₹${Math.round(stress.recommendedCashReserve).toLocaleString('en-IN')} before starting.`,
      hi: `शुरुआत से पहले कम से कम ₹${Math.round(stress.recommendedCashReserve).toLocaleString('en-IN')} की बचत अलग रखें।`,
      gu: `શરૂઆત પહેલાં ઓછામાં ઓછા ₹${Math.round(stress.recommendedCashReserve).toLocaleString('en-IN')} ની અનામત રાખો.`,
    },
  });

  // 3. Loan Cap / Extra Margin Gap
  const capScore = loan.extraContributionNeeded > 0 ? 74 : 20;
  risks.push({
    id: 'margin_gap',
    domain: 'financial',
    severity: capScore >= 70 ? 'high' : capScore >= 45 ? 'medium' : 'low',
    score: capScore,
    title: { en: 'Margin Shortfall / Loan Cap', hi: 'मार्जिन की कमी / लोन सीमा', gu: 'માર્જિનની અછત / લોન મર્યાદા' },
    trigger: {
      en:
        loan.extraContributionNeeded > 0
          ? `Loan cap creates an extra ₹${loan.extraContributionNeeded.toLocaleString('en-IN')} own-money gap.`
          : 'No extra margin gap beyond your stated contribution.',
      hi:
        loan.extraContributionNeeded > 0
          ? `लोन सीमा के कारण ₹${loan.extraContributionNeeded.toLocaleString('en-IN')} अतिरिक्त लगाने होंगे।`
          : 'तय मार्जिन के ऊपर अतिरिक्त रकम नहीं लग रही।',
      gu:
        loan.extraContributionNeeded > 0
          ? `લોન મર્યાદાને કારણે ₹${loan.extraContributionNeeded.toLocaleString('en-IN')} વધારાના આપવા પડશે.`
          : 'નક્કી કરેલ માર્જિન ઉપરાંત વધારાની રકમ નથી.',
    },
    mitigation: {
      en: 'Trim non-essential setup items instead of borrowing informal high-interest cash.',
      hi: 'महंगे निजी कर्ज से बचें; गैर-जरूरी खर्च घटाएं या छोटा पैमाना चुनें।',
      gu: 'ઊંચા વ્યાજના ખાનગી દેવાથી બચો; બિનજરૂરી ખર્ચ ઘટાડો.',
    },
  });

  // 4. Single Buyer Dependence
  const buyerScore =
    verification.skipped || verification.hasConfirmedBuyer === null
      ? 52
      : verification.hasConfirmedBuyer
        ? 30
        : 76;
  risks.push({
    id: 'single_buyer',
    domain: 'operational',
    severity: buyerScore >= 70 ? 'high' : buyerScore >= 45 ? 'medium' : 'low',
    score: buyerScore,
    title: { en: 'Buyer / Channel Risk', hi: 'खरीदार / बिक्री निर्भरता', gu: 'ખરીદદાર / વેચાણ જોખમ' },
    trigger: template.localRisks.singleBuyer,
    mitigation: {
      en: 'Split sales across at least 2 channels (e.g. cooperative + direct households, or walk-in + WhatsApp).',
      hi: 'कम से कम 2 बिक्री माध्यम रखें ताकि एक रुकने पर आय पूरी न रुके।',
      gu: 'ઓછામાં ઓછા 2 વેચાણ માધ્યમો રાખો જેથી એક બંધ થાય તો આવક ન અટકે.',
    },
  });

  // 5. Supplier & Input Volatility
  const supplierScore =
    verification.skipped || verification.hasRegularSupplier === null
      ? 50
      : verification.hasRegularSupplier
        ? 28
        : 74;
  risks.push({
    id: 'supplier_risk',
    domain: 'operational',
    severity: supplierScore >= 70 ? 'high' : supplierScore >= 45 ? 'medium' : 'low',
    score: supplierScore,
    title: { en: 'Supply & Input Price Risk', hi: 'सप्लाई व कच्चे माल का भाव जोखिम', gu: 'સપ્લાય અને કાચા માલનો ભાવ જોખમ' },
    trigger: template.localRisks.supply,
    mitigation: {
      en: 'Lock in at least 2 local suppliers and compare weekly wholesale / APMC rates.',
      hi: 'कम से कम 2 सप्लायर तय करें और साप्ताहिक थोक / मंडी भाव मिलाएं।',
      gu: 'ઓછામાં ઓછા 2 સપ્લાયર નક્કી કરો અને સાપ્તાહિક જથ્થાબંધ / મંડી ભાવ તપાસો.',
    },
  });

  // 6. Competition & Experience Risk
  const compScore =
    comp.density === 'high' ? 78 : comp.density === 'medium' ? 50 : comp.density === 'low' ? 24 : 58;
  risks.push({
    id: 'competition_risk',
    domain: 'operational',
    severity: compScore >= 70 ? 'high' : compScore >= 45 ? 'medium' : 'low',
    score: compScore,
    title: { en: 'Local Competition Risk', hi: 'स्थानीय प्रतिस्पर्धा जोखिम', gu: 'સ્થાનિક સ્પર્ધા જોખમ' },
    trigger: {
      en:
        comp.count !== null
          ? `${comp.count} similar units noted nearby (${comp.density} density).`
          : 'Nearby competitor count is not yet verified locally.',
      hi:
        comp.count !== null
          ? `पास में ${comp.count} समान इकाइयां दर्ज हैं।`
          : 'आसपास की दुकानों की संख्या अभी सत्यापित नहीं है।',
      gu:
        comp.count !== null
          ? `નજીકમાં ${comp.count} સમાન એકમો નોંધાયેલ છે.`
          : 'નજીકની દુકાનોની સંખ્યા હજી ચકાસાઈ નથી.',
    },
    mitigation: {
      en: 'Differentiate on freshness, home delivery, express turnaround, or an underserved niche.',
      hi: 'ताजगी, होम डिलीवरी, तेज़ सेवा या कम भीड़ वाले उत्पाद से अलग पहचान बनाएं।',
      gu: 'તાજગી, હોમ ડિલિવરી, ઝડપી સેવા કે ઓછી સ્પર્ધાવાળી વસ્તુથી અલગ ઓળખ બનાવો.',
    },
  });

  // 7. First-Timer Execution & Data Gap Risk
  const execScore = experience === 'beginner' ? 62 : experience === 'some' ? 40 : 22;
  risks.push({
    id: 'execution_risk',
    domain: 'operational',
    severity: execScore >= 70 ? 'high' : execScore >= 45 ? 'medium' : 'low',
    score: execScore,
    title: { en: 'First-Time Operations Risk', hi: 'पहली बार संचालन जोखिम', gu: 'પ્રથમ વખત સંચાલન જોખમ' },
    trigger: {
      en:
        experience === 'beginner'
          ? 'No prior hands-on experience reported in this category.'
          : `Reported experience level: ${experience}.`,
      hi:
        experience === 'beginner'
          ? 'इस काम में पहले का प्रत्यक्ष अनुभव नहीं है।'
          : `बताया गया अनुभव: ${experience}।`,
      gu:
        experience === 'beginner'
          ? 'આ કામમાં પહેલાનો પ્રત્યક્ષ અનુભવ નથી.'
          : `જણાવેલો અનુભવ: ${experience}.`,
    },
    mitigation: {
      en: 'Shadow an existing unit for 1 week, get basic SHG/RSETI training, and keep daily cashbooks.',
      hi: '1 सप्ताह किसी चलती इकाई को समझें, RSETI प्रशिक्षण लें और रोज़ाना हिसाब लिखें।',
      gu: '1 અઠવાડિયું ચાલુ એકમને સમજો, RSETI તાલીમ લો અને રોજિંદો હિસાબ લખો.',
    },
  });

  const financialItems = risks.filter((r) => r.domain === 'financial');
  const operationalItems = risks.filter((r) => r.domain === 'operational');
  const avg = (list: RiskItem[]) =>
    list.length === 0 ? 0 : Math.round(list.reduce((s, x) => s + x.score, 0) / list.length);

  const financialScore = avg(financialItems);
  const operationalScore = avg(operationalItems);
  const overallRiskScore = Math.round(financialScore * 0.55 + operationalScore * 0.45);
  const overallLevel: RiskSeverity =
    overallRiskScore >= 65 ? 'high' : overallRiskScore >= 42 ? 'medium' : 'low';

  return {
    overallRiskScore,
    overallLevel,
    financialScore,
    operationalScore,
    risks: risks.sort((a, b) => b.score - a.score),
  };
}
