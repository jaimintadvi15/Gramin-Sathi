import type { Language, LocalizedText } from '../data/types.ts';

export function pickText(text: LocalizedText, language: Language): string {
  return text[language] || text.en;
}

export interface UiStrings {
  appName: string;
  pilotBadge: string;
  tagline: string;
  heroSubtitle: string;
  heroEmpowerLine: string;
  q1: string;
  q2: string;
  q3: string;
  startBtn: string;
  resumeBtn: string;
  openToolsBtn: string;
  backBtn: string;
  nextBtn: string;
  skipBtn: string;
  editBtn: string;
  listenBtn: string;
  stopListenBtn: string;
  speakBtn: string;
  voiceUnsupported: string;
  dataNotAvailable: string;
  updatedByYou: string;
  confidenceHigh: string;
  confidenceMedium: string;
  confidenceLow: string;
  // Intake
  intakeTitle: string;
  intakeSubtitle: string;
  districtLabel: string;
  blockLabel: string;
  villageLabel: string;
  customVillageLabel: string;
  customVillagePlaceholder: string;
  marginLabel: string;
  marginHint: string;
  categoryLabel: string;
  experienceLabel: string;
  expBeginner: string;
  expSome: string;
  expExperienced: string;
  skillsLabel: string;
  skillsPlaceholder: string;
  maxProjectPreview: string;
  neitherSchemeShort: string;
  capGapWarning: string;
  // Verification
  verifyTitle: string;
  verifySubtitle: string;
  verifyCompetitorsQ: string;
  verifySupplierQ: string;
  verifyBuyerQ: string;
  verifyNotesLabel: string;
  verifyNotesPlaceholder: string;
  yes: string;
  no: string;
  unsure: string;
  // Nav
  navHub: string;
  navTools: string;
  navFeasibility: string;
  navFinance: string;
  navExport: string;
  // Hub
  verdictProceed: string;
  verdictModify: string;
  verdictReconsider: string;
  recommendedSizeLabel: string;
  maxEligibleLabel: string;
  useRecommended: string;
  useMaxEligible: string;
  reasonsTitle: string;
  alternativesTitle: string;
  altSmallerTitle: string;
  altAdjacentTitle: string;
  altNicheTitle: string;
  actionStepsTitle: string;
  // Tools Hub
  toolsTitle: string;
  toolsSubtitle: string;
  toolIdeasTab: string;
  toolFeasibilityTab: string;
  toolCapitalTab: string;
  toolRiskTab: string;
  ideasTitle: string;
  ideasResourcesLabel: string;
  ideasFitNow: string;
  ideasTightFit: string;
  ideasAboveBudget: string;
  ideasCheckThis: string;
  feasCheckTitle: string;
  feasIdeaLabel: string;
  feasIdeaPlaceholder: string;
  feasDemandLabel: string;
  feasExpenseOverride: string;
  feasPractical: string;
  feasCaution: string;
  feasNotPractical: string;
  feasMissingNote: string;
  capitalTitle: string;
  capitalScaleLabel: string;
  scaleMini: string;
  scaleStarter: string;
  scaleGrowth: string;
  premisesLabel: string;
  premisesOwn: string;
  premisesRented: string;
  wcMonthsLabel: string;
  contingencyPctLabel: string;
  capitalTotalLabel: string;
  capitalCashGap: string;
  capitalApplyPlan: string;
  riskTitle: string;
  riskFinancial: string;
  riskOperational: string;
  riskOverall: string;
  riskLow: string;
  riskMedium: string;
  riskHigh: string;
  riskMitigationLabel: string;
  // Feasibility screen
  feasibilityTitle: string;
  catchmentTitle: string;
  populationLabel: string;
  householdsLabel: string;
  literacyLabel: string;
  competitorsLabel: string;
  channelsTitle: string;
  nichesTitle: string;
  swotTitle: string;
  swotS: string;
  swotW: string;
  swotO: string;
  swotT: string;
  risksTitle: string;
  riskSupply: string;
  riskSeasonality: string;
  riskSingleBuyer: string;
  pricingTitle: string;
  sourceCoverageTitle: string;
  // Finance
  financeTitle: string;
  schemeLabel: string;
  projectCostLabel: string;
  loanAmountLabel: string;
  contributionLabel: string;
  extraGapLabel: string;
  moratoriumInterestLabel: string;
  quarterlyInstalmentLabel: string;
  totalInterestLabel: string;
  moratoriumToggleLabel: string;
  moratoriumPayAsDue: string;
  moratoriumCapitalize: string;
  costBreakdownTitle: string;
  fixedAssets: string;
  initialStock: string;
  workingCapital: string;
  contingency: string;
  opexTitle: string;
  estMonthlyRev: string;
  estMonthlyOpex: string;
  estQuarterlySurplus: string;
  workingCapitalDays: string;
  stressTitle: string;
  scenarioBaseline: string;
  scenarioDrop30: string;
  scenarioLean: string;
  leanSliderLabel: string;
  dscrLabel: string;
  reserveLabel: string;
  safeBadge: string;
  tightBadge: string;
  scheduleTitle: string;
  colQuarter: string;
  colPhase: string;
  colOpening: string;
  colInterest: string;
  colPrincipal: string;
  colPayment: string;
  colClosing: string;
  phaseMoratorium: string;
  phaseRepayment: string;
  // Export
  exportTitle: string;
  applicantNameLabel: string;
  applicantNamePlaceholder: string;
  printPdfBtn: string;
  downloadCsvBtn: string;
  checklistTitle: string;
  requiredBadge: string;
  optionalBadge: string;
  disclaimerNote: string;
  reasonLabels: Record<string, string>;
}

const en: UiStrings = {
  appName: 'GraminSaathi',
  pilotBadge: 'Rural Business & Loan Advisory',
  tagline: 'Build Your Business. Plan Your Investment. Borrow Wisely.',
  heroSubtitle: 'Discover business opportunities, evaluate feasibility, and plan loan repayments with confidence — all in your language.',
  heroEmpowerLine: 'GraminSaathi — Empowering Rural Entrepreneurs',
  q1: 'Is this business viable in my village?',
  q2: 'How big should it be?',
  q3: 'Can I repay the loan safely?',
  startBtn: 'Start Free Assessment',
  resumeBtn: 'Resume Saved Plan',
  openToolsBtn: 'Help Me Choose & Check a Business',
  backBtn: 'Back',
  nextBtn: 'Continue',
  skipBtn: 'Skip for now',
  editBtn: 'Update Local Check',
  listenBtn: 'Listen',
  stopListenBtn: 'Stop',
  speakBtn: 'Speak',
  voiceUnsupported: 'Voice input is not supported in this browser. Please type instead.',
  dataNotAvailable: 'Data not available',
  updatedByYou: 'Updated by you',
  confidenceHigh: 'High',
  confidenceMedium: 'Medium',
  confidenceLow: 'Low',
  intakeTitle: 'Tell us about your plan',
  intakeSubtitle: 'Simple details only — works offline on slow connections.',
  districtLabel: 'District',
  blockLabel: 'Block / Taluka',
  villageLabel: 'Village',
  customVillageLabel: 'Or type your village name',
  customVillagePlaceholder: 'e.g. Napad, Karamsad',
  marginLabel: 'Your own money available (Margin ₹)',
  marginHint: 'Banks usually fund 90% (up to scheme cap).',
  categoryLabel: 'Choose business category',
  experienceLabel: 'Your experience in this work',
  expBeginner: 'First time',
  expSome: 'Some experience',
  expExperienced: 'Experienced',
  skillsLabel: 'Skills or background (optional)',
  skillsPlaceholder: 'e.g. kept 2 buffaloes, tailoring course',
  maxProjectPreview: 'Max project cost (margin ÷ 10%)',
  neitherSchemeShort: 'Above ₹50 lakh — neither scheme applies.',
  capGapWarning: 'Loan cap reached — extra own contribution required:',
  verifyTitle: 'Quick local check (1 minute)',
  verifySubtitle: 'Public maps miss many village shops. Confirm what you see nearby.',
  verifyCompetitorsQ: 'How many similar shops/units operate within 5 km?',
  verifySupplierQ: 'Do you already have a regular supplier?',
  verifyBuyerQ: 'Do you have a confirmed buyer or dairy cooperative?',
  verifyNotesLabel: 'Any local observation (optional)',
  verifyNotesPlaceholder: 'e.g. school nearby, weekly haat on Sunday',
  yes: 'Yes',
  no: 'No',
  unsure: 'Not sure',
  navHub: 'Verdict',
  navTools: 'Planner',
  navFeasibility: 'Local',
  navFinance: 'Loan',
  navExport: 'Summary',
  verdictProceed: 'Proceed',
  verdictModify: 'Modify First',
  verdictReconsider: 'Reconsider',
  recommendedSizeLabel: 'Recommended Start Size',
  maxEligibleLabel: 'Max Eligible Size',
  useRecommended: 'Use Recommended',
  useMaxEligible: 'Use Max Eligible',
  reasonsTitle: 'Why this verdict?',
  alternativesTitle: 'Two safer alternatives',
  altSmallerTitle: 'Start smaller & scale up',
  altAdjacentTitle: 'Consider adjacent category',
  altNicheTitle: 'Pick an underserved niche',
  actionStepsTitle: 'Your next 3 steps',
  toolsTitle: 'Practical Business Planner',
  toolsSubtitle: 'Every rupee is calculated directly from scheme rules and your local village inputs.',
  toolIdeasTab: 'Ideas',
  toolFeasibilityTab: 'Check Fit',
  toolCapitalTab: 'Start Cost',
  toolRiskTab: 'Risks',
  ideasTitle: 'Find a Business That Fits Your Village',
  ideasResourcesLabel: 'Tick village resources you have access to:',
  ideasFitNow: 'Fits budget',
  ideasTightFit: 'Tight fit',
  ideasAboveBudget: 'Needs more margin',
  ideasCheckThis: 'Check Feasibility & Capital',
  feasCheckTitle: 'Will This Business Work Here?',
  feasIdeaLabel: 'Business idea being checked',
  feasIdeaPlaceholder: 'e.g. Mini dairy unit or kirana store',
  feasDemandLabel: 'Expected village demand',
  feasExpenseOverride: 'Monthly fixed expenses override (₹, optional)',
  feasPractical: 'Practical',
  feasCaution: 'Proceed with Caution',
  feasNotPractical: 'Not Practical Yet',
  feasMissingNote: 'Data gaps to verify locally',
  capitalTitle: 'Startup Capital Calculator',
  capitalScaleLabel: 'Starting scale',
  scaleMini: 'Mini',
  scaleStarter: 'Starter',
  scaleGrowth: 'Growth',
  premisesLabel: 'Business premises',
  premisesOwn: 'Own room / shed',
  premisesRented: 'Rented shop',
  wcMonthsLabel: 'Working capital reserve (months)',
  contingencyPctLabel: 'Safety buffer (%)',
  capitalTotalLabel: 'Total Startup Capital Needed',
  capitalCashGap: 'Extra own cash needed above your margin',
  capitalApplyPlan: 'Use this category in my Loan Plan',
  riskTitle: 'What Could Go Wrong Before You Invest?',
  riskFinancial: 'Financial risk',
  riskOperational: 'Operational risk',
  riskOverall: 'Overall risk level',
  riskLow: 'Low Risk',
  riskMedium: 'Medium Risk',
  riskHigh: 'High Risk',
  riskMitigationLabel: 'How to reduce this risk:',
  feasibilityTitle: 'Module 1: Local Feasibility Report',
  catchmentTitle: '5–10 km Consumer Base',
  populationLabel: 'Village population',
  householdsLabel: 'District rural households',
  literacyLabel: 'District rural literacy',
  competitorsLabel: 'Similar competitors (5 km)',
  channelsTitle: 'Sales channels',
  nichesTitle: 'Underserved niches',
  swotTitle: 'SWOT for your budget',
  swotS: 'Strengths',
  swotW: 'Weaknesses',
  swotO: 'Opportunities',
  swotT: 'Threats',
  risksTitle: 'Local risks to watch',
  riskSupply: 'Supply risk',
  riskSeasonality: 'Seasonality',
  riskSingleBuyer: 'Single-buyer dependence',
  pricingTitle: 'Suggested pricing guidance',
  sourceCoverageTitle: 'Public data coverage audit',
  financeTitle: 'Module 2: Loan & Repayment Calculator',
  schemeLabel: 'Matched scheme',
  projectCostLabel: 'Project cost',
  loanAmountLabel: 'Loan amount',
  contributionLabel: 'Your required contribution',
  extraGapLabel: 'Extra cash needed over stated margin',
  moratoriumInterestLabel: 'Interest per moratorium quarter',
  quarterlyInstalmentLabel: 'Equal quarterly instalment',
  totalInterestLabel: 'Total interest paid',
  moratoriumToggleLabel: 'Moratorium interest assumption',
  moratoriumPayAsDue: 'Pay interest as due (default)',
  moratoriumCapitalize: 'Add to loan balance (higher EMI)',
  costBreakdownTitle: 'Where the project money goes',
  fixedAssets: 'Fixed assets / equipment',
  initialStock: 'Initial stock / animals',
  workingCapital: 'Working capital buffer',
  contingency: 'Setup contingency (10%)',
  opexTitle: 'Estimated operating costs & cash flow',
  estMonthlyRev: 'Est. monthly sales',
  estMonthlyOpex: 'Est. monthly costs',
  estQuarterlySurplus: 'Est. quarterly surplus (before loan)',
  workingCapitalDays: 'Working capital cycle',
  stressTitle: 'Repayment Stress Test',
  scenarioBaseline: 'Normal quarter',
  scenarioDrop30: 'Sales drop 30%',
  scenarioLean: '3-month lean season',
  leanSliderLabel: 'Lean season sales (% of normal)',
  dscrLabel: 'Safety cushion (bank DSCR)',
  reserveLabel: 'Recommended cash buffer',
  safeBadge: 'Repayable',
  tightBadge: 'Tight / Risk',
  scheduleTitle: 'Quarterly Repayment Schedule',
  colQuarter: 'Qtr',
  colPhase: 'Phase',
  colOpening: 'Opening',
  colInterest: 'Interest',
  colPrincipal: 'Principal',
  colPayment: 'Payment',
  colClosing: 'Closing',
  phaseMoratorium: 'Moratorium',
  phaseRepayment: 'Repayment',
  exportTitle: 'Application Summary & Checklist',
  applicantNameLabel: 'Applicant name (for printout)',
  applicantNamePlaceholder: 'Enter your full name',
  printPdfBtn: 'Print / Save PDF',
  downloadCsvBtn: 'Download Schedule (CSV)',
  checklistTitle: 'Bank Document Checklist',
  requiredBadge: 'Required',
  optionalBadge: 'If applicable',
  disclaimerNote: 'All figures use the exact Micro Finance / Term Loan rules and your entered numbers. Confirm final terms with your bank branch.',
  reasonLabels: {
    above_scheme_limit: 'Project cost is above ₹50 lakh, so neither Micro Finance nor Term Loan applies.',
    extra_margin_required: 'Because of the loan cap, you need extra own contribution above the margin you entered.',
    right_sized_recommended: 'You qualify for a larger loan, but a smaller start better fits local demand and safer instalments.',
    strong_repayment: 'Normal monthly earnings comfortably cover both expenses and the loan instalment.',
    thin_baseline_margin: 'Very little money is left over after expenses and instalment in normal months. Keep costs low.',
    weak_baseline_repayment: 'Even in normal months, estimated cash flow barely covers the loan instalment.',
    fails_sales_drop: 'If sales fall 30%, quarterly cash flow may not cover the full instalment without savings.',
    fails_lean_season: 'During a 3-month lean season, repayment gets tight — build a cash buffer first.',
    high_competition: 'Many similar shops operate nearby; differentiate with a niche or start smaller.',
    no_confirmed_buyer: 'No confirmed buyer or cooperative yet — line up customers before taking debt.',
    no_regular_supplier: 'No regular supplier yet — higher input costs or stock-outs could hurt cash flow.',
  },
};

const hi: UiStrings = {
  ...en,
  pilotBadge: 'ग्रामीण व्यवसाय और ऋण सलाहकार',
  tagline: 'अपना व्यवसाय बनाएं। निवेश की योजना बनाएं। समझदारी से ऋण लें।',
  heroSubtitle: 'व्यावसायिक अवसर खोजें, व्यवहार्यता जांचें, और आत्मविश्वास के साथ किश्तों की योजना बनाएं — अपनी भाषा में।',
  heroEmpowerLine: 'ग्रामीण साथी — ग्रामीण उद्यमियों को सशक्त बनाते हुए',
  q1: 'क्या यह व्यवसाय मेरे गांव में चलेगा?',
  q2: 'इसका आकार कितना होना चाहिए?',
  q3: 'क्या मैं किश्त सुरक्षित रूप से चुका पाऊंगा?',
  startBtn: 'निःशुल्क जांच शुरू करें',
  resumeBtn: 'पुरानी योजना खोलें',
  openToolsBtn: 'काम चुनने और जांचने में मदद',
  backBtn: 'पीछे',
  nextBtn: 'आगे बढ़ें',
  skipBtn: 'अभी छोड़ें',
  editBtn: 'स्थानीय जांच बदलें',
  listenBtn: 'सुनें',
  stopListenBtn: 'रोकें',
  speakBtn: 'बोलें',
  voiceUnsupported: 'इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। कृपया टाइप करें।',
  dataNotAvailable: 'डेटा उपलब्ध नहीं है',
  updatedByYou: 'आपने पुष्टि की',
  confidenceHigh: 'उच्च',
  confidenceMedium: 'मध्यम',
  confidenceLow: 'कम',
  intakeTitle: 'अपनी योजना के बारे में बताएं',
  intakeSubtitle: 'सरल जानकारी — धीमे इंटरनेट पर भी काम करता है।',
  districtLabel: 'जिला',
  blockLabel: 'ब्लॉक / तालुका',
  villageLabel: 'गांव',
  customVillageLabel: 'या गांव का नाम लिखें',
  customVillagePlaceholder: 'जैसे: नापाड, करमसद',
  marginLabel: 'आपके पास उपलब्ध अपना पैसा (मार्जिन ₹)',
  marginHint: 'बैंक सामान्यतः योजना सीमा तक 90% लोन देते हैं।',
  categoryLabel: 'व्यवसाय की श्रेणी चुनें',
  experienceLabel: 'इस काम का अनुभव',
  expBeginner: 'पहली बार',
  expSome: 'थोड़ा अनुभव',
  expExperienced: 'अनुभवी',
  skillsLabel: 'हुनर या अनुभव (वैकल्पिक)',
  skillsPlaceholder: 'जैसे: 2 भैंस रखी हैं, सिलाई कोर्स',
  maxProjectPreview: 'अधिकतम प्रोजेक्ट लागत (मार्जिन ÷ 10%)',
  neitherSchemeShort: '₹50 लाख से ऊपर — कोई योजना लागू नहीं।',
  capGapWarning: 'लोन सीमा पूरी — अतिरिक्त अपना पैसा लगेगा:',
  verifyTitle: 'स्थानीय पुष्टि (1 मिनट)',
  verifySubtitle: 'ऑनलाइन नक्शों में गांव की कई दुकानें नहीं होतीं। पास की जानकारी बताएं।',
  verifyCompetitorsQ: '5 किमी में ऐसी कितनी समान दुकानें/इकाइयां हैं?',
  verifySupplierQ: 'क्या आपके पास नियमित सप्लायर है?',
  verifyBuyerQ: 'क्या कोई पक्का खरीदार या दूध मंडली तय है?',
  verifyNotesLabel: 'अन्य स्थानीय जानकारी (वैकल्पिक)',
  verifyNotesPlaceholder: 'जैसे: पास में स्कूल, रविवार का हाट',
  yes: 'हां',
  no: 'नहीं',
  unsure: 'पता नहीं',
  navHub: 'फैसला',
  navTools: 'योजना',
  navFeasibility: 'स्थानीय',
  navFinance: 'लोन',
  navExport: 'सारांश',
  verdictProceed: 'आगे बढ़ें',
  verdictModify: 'पहले बदलाव करें',
  verdictReconsider: 'दोबारा सोचें',
  toolsTitle: 'व्यावहारिक व्यवसाय योजनाकार',
  toolsSubtitle: 'हर रुपया सीधे योजना नियमों और आपके गांव के आंकड़ों से जोड़ा गया है।',
  toolIdeasTab: 'विचार',
  toolFeasibilityTab: 'जांच',
  toolCapitalTab: 'लागत',
  toolRiskTab: 'जोखिम',
  ideasTitle: 'अपने गांव के लिए सही काम खोजें',
  ideasResourcesLabel: 'गांव में उपलब्ध संसाधन चुनें:',
  ideasFitNow: 'बजट में फिट',
  ideasTightFit: 'कम बजट में संभव',
  ideasAboveBudget: 'अधिक पूंजी चाहिए',
  ideasCheckThis: 'व्यवहार्यता व पूंजी जांचें',
  feasCheckTitle: 'क्या यह काम यहां चलेगा?',
  feasIdeaLabel: 'जांचने वाला बिजनेस आइडिया',
  feasDemandLabel: 'गांव में अपेक्षित मांग',
  feasExpenseOverride: 'मासिक स्थिर खर्च बदलें (₹, वैकल्पिक)',
  feasPractical: 'व्यावहारिक',
  feasCaution: 'सावधानी से बढ़ें',
  feasNotPractical: 'अभी व्यावहारिक नहीं',
  feasMissingNote: 'स्थानीय स्तर पर जांचने योग्य डेटा',
  capitalTitle: 'स्टार्टअप पूंजी कैलकुलेटर',
  capitalScaleLabel: 'शुरुआती आकार',
  scaleMini: 'मिनी',
  scaleStarter: 'स्टार्टर',
  scaleGrowth: 'ग्रोथ',
  premisesLabel: 'व्यापार की जगह',
  premisesOwn: 'अपना कमरा / शेड',
  premisesRented: 'किराए की दुकान',
  wcMonthsLabel: 'कार्यशील पूंजी (महीने)',
  contingencyPctLabel: 'सुरक्षा बफर (%)',
  capitalTotalLabel: 'कुल शुरुआती पूंजी आवश्यकता',
  capitalCashGap: 'उपलब्ध मार्जिन से अतिरिक्त आवश्यक राशि',
  capitalApplyPlan: 'यह श्रेणी लोन योजना में लगाएं',
  riskTitle: 'पैसा लगाने से पहले मुख्य जोखिम',
  riskFinancial: 'वित्तीय जोखिम',
  riskOperational: 'संचालन जोखिम',
  riskOverall: 'कुल जोखिम स्तर',
  riskLow: 'कम जोखिम',
  riskMedium: 'मध्यम जोखिम',
  riskHigh: 'उच्च जोखिम',
  riskMitigationLabel: 'जोखिम घटाने का उपाय:',
  disclaimerNote: 'सभी गणनाएं योजना नियमों और आपके दर्ज नंबरों पर आधारित हैं। अंतिम शर्तों की पुष्टि अपनी बैंक शाखा से करें।',
  reasonLabels: {
    above_scheme_limit: 'प्रोजेक्ट लागत ₹50 लाख से अधिक है, इसलिए कोई योजना लागू नहीं होती।',
    extra_margin_required: 'लोन सीमा के कारण अतिरिक्त अपना पैसा लगाना होगा।',
    right_sized_recommended: 'आप बड़े लोन के पात्र हैं, पर सुरक्षित शुरुआत हेतु छोटा आकार बेहतर है।',
    strong_repayment: 'सामान्य महीने की कमाई से खर्च और किश्त आराम से निकल जाते हैं।',
    thin_baseline_margin: 'सामान्य महीनों में खर्च व किश्त के बाद बहुत कम पैसा बचता है। खर्च कम रखें।',
    weak_baseline_repayment: 'सामान्य बिक्री में भी किश्त चुकाना मुश्किल लग रहा है।',
    fails_sales_drop: 'बिक्री 30% गिरने पर किश्त पूरी नहीं पड़ेगी।',
    fails_lean_season: '3 महीने मंदी में दबाव आएगा।',
    high_competition: 'पास में कई समान दुकानें हैं; अलग सेवा चुनें।',
    no_confirmed_buyer: 'अभी पक्का खरीदार तय नहीं है।',
    no_regular_supplier: 'नियमित सप्लायर तय नहीं है।',
  },
};

const gu: UiStrings = {
  ...en,
  pilotBadge: 'ગ્રામીણ વ્યવસાય અને લોન સલાહકાર',
  tagline: 'તમારો વ્યવસાય બનાવો. રોકાણની યોજના કરો. સમજદારીથી લોન લો.',
  heroSubtitle: 'વ્યવસાયની તકો શોધો, શક્યતા તપાસો અને આત્મવિશ્વાસ સાથે લોન હપ્તાની યોજના બનાવો — તમારી ભાષામાં.',
  heroEmpowerLine: 'ગ્રામીણ સાથી — ગ્રામીણ ઉદ્યોગસાહસિકોને સશક્ત બનાવતા',
  q1: 'શું આ ધંધો મારા ગામમાં ચાલશે?',
  q2: 'તેનું કદ કેટલું હોવું જોઈએ?',
  q3: 'શું હું હપ્તો સલામત રીતે ચૂકવી શકીશ?',
  startBtn: 'મફત તપાસ શરૂ કરો',
  resumeBtn: 'સાચવેલી યોજના ખોલો',
  openToolsBtn: 'ધંધો પસંદ કરવા અને તપાસવામાં મદદ',
  backBtn: 'પાછળ',
  nextBtn: 'આગળ વધો',
  skipBtn: 'હમણાં છોડો',
  editBtn: 'સ્થાનિક તપાસ બદલો',
  listenBtn: 'સાંભળો',
  stopListenBtn: 'બંધ કરો',
  speakBtn: 'બોલો',
  voiceUnsupported: 'આ બ્રાઉઝરમાં વૉઇસ ઇનપુટ ઉપલબ્ધ નથી. કૃપા કરીને ટાઇપ કરો.',
  dataNotAvailable: 'ડેટા ઉપલબ્ધ નથી',
  updatedByYou: 'તમે પુષ્ટિ કરી',
  confidenceHigh: 'ઉચ્ચ',
  confidenceMedium: 'મધ્યમ',
  confidenceLow: 'ઓછું',
  intakeTitle: 'તમારી યોજના વિશે જણાવો',
  intakeSubtitle: 'સરળ માહિતી — ધીમા ઇન્ટરનેટ પર પણ ચાલે છે.',
  districtLabel: 'જિલ્લો',
  blockLabel: 'તાલુકો / બ્લોક',
  villageLabel: 'ગામ',
  customVillageLabel: 'અથવા ગામનું નામ લખો',
  customVillagePlaceholder: 'દા.ત. નાપાડ, કરમસદ',
  marginLabel: 'તમારી પાસે ઉપલબ્ધ પોતાના પૈસા (માર્જિન ₹)',
  marginHint: 'બેંક સામાન્ય રીતે યોજના મર્યાદા સુધી 90% લોન આપે છે.',
  categoryLabel: 'ધંધાની શ્રેણી પસંદ કરો',
  experienceLabel: 'આ કામનો અનુભવ',
  expBeginner: 'પ્રથમ વખત',
  expSome: 'થોડો અનુભવ',
  expExperienced: 'અનુભવી',
  skillsLabel: 'કૌશલ્ય અથવા અનુભવ (વૈકલ્પિક)',
  skillsPlaceholder: 'દા.ત. 2 ભેંસ રાખી છે, સિલાઈ કોર્સ',
  maxProjectPreview: 'મહત્તમ પ્રોજેક્ટ ખર્ચ (માર્જિન ÷ 10%)',
  neitherSchemeShort: '₹50 લાખથી વધુ — કોઈ યોજના લાગુ પડતી નથી.',
  capGapWarning: 'લોન મર્યાદા આવી — વધારાના પોતાના પૈસા લાગશે:',
  verifyTitle: 'સ્થાનિક પુષ્ટિ (1 મિનિટ)',
  verifySubtitle: 'ઓનલાઇન નકશામાં ગામની ઘણી દુકાનો નથી હોતી. આસપાસની સ્થિતિ જણાવો.',
  verifyCompetitorsQ: '5 કિમીમાં આવી કેટલી સમાન દુકાનો/એકમો છે?',
  verifySupplierQ: 'શું તમારી પાસે નિયમિત સપ્લાયર છે?',
  verifyBuyerQ: 'શું કોઈ પાકો ખરીદદાર કે દૂધ મંડળી નક્કી છે?',
  verifyNotesLabel: 'અન્ય સ્થાનિક નોંધ (વૈકલ્પિક)',
  verifyNotesPlaceholder: 'દા.ત. નજીક સ્કૂલ છે, રવિવારે બજાર',
  yes: 'હા',
  no: 'ના',
  unsure: 'ખબર નથી',
  navHub: 'નિર્ણય',
  navTools: 'પ્લાનર',
  navFeasibility: 'સ્થાનિક',
  navFinance: 'લોન',
  navExport: 'સારાંશ',
  verdictProceed: 'આગળ વધો',
  verdictModify: 'પહેલા ફેરફાર કરો',
  verdictReconsider: 'ફરી વિચારો',
  toolsTitle: 'વ્યવહારુ ધંધા પ્લાનર',
  toolsSubtitle: 'દરેક રૂપિયો સીધો યોજનાના નિયમો અને તમારા ગામની માહિતી પરથી ગણાયેલ છે.',
  toolIdeasTab: 'વિચારો',
  toolFeasibilityTab: 'તપાસ',
  toolCapitalTab: 'ખર્ચ',
  toolRiskTab: 'જોખમો',
  ideasTitle: 'તમારા ગામ માટે યોગ્ય ધંધો શોધો',
  ideasResourcesLabel: 'ગામમાં ઉપલબ્ધ સંસાધનો પસંદ કરો:',
  ideasFitNow: 'બજેટમાં બંધબેસે',
  ideasTightFit: 'ઓછા બજેટમાં શક્ય',
  ideasAboveBudget: 'વધુ મૂડી જરૂરી',
  ideasCheckThis: 'શક્યતા અને મૂડી તપાસો',
  feasCheckTitle: 'શું આ ધંધો અહીં ચાલશે?',
  feasIdeaLabel: 'તપાસવાનો બિઝનેસ આઈડિયા',
  feasDemandLabel: 'ગામમાં અપેક્ષિત માંગ',
  feasExpenseOverride: 'માસિક સ્થિર ખર્ચ બદલો (₹, વૈકલ્પિક)',
  feasPractical: 'વ્યવહારુ',
  feasCaution: 'સાવચેતી સાથે આગળ વધો',
  feasNotPractical: 'હજી વ્યવહારુ નથી',
  feasMissingNote: 'સ્થાનિક સ્તરે ચકાસવા જેવો ડેટા',
  capitalTitle: 'સ્ટાર્ટઅપ મૂડી કેલ્ક્યુલેટર',
  capitalScaleLabel: 'શરૂઆતનું કદ',
  scaleMini: 'મિની',
  scaleStarter: 'સ્ટાર્ટર',
  scaleGrowth: 'ગ્રોથ',
  premisesLabel: 'ધંધાની જગ્યા',
  premisesOwn: 'પોતાનો રૂમ / શેડ',
  premisesRented: 'ભાડાની દુકાન',
  wcMonthsLabel: 'કાર્યશીલ મૂડી (મહિના)',
  contingencyPctLabel: 'સલામતી અનામત (%)',
  capitalTotalLabel: 'કુલ શરૂઆતી મૂડી જરૂરી',
  capitalCashGap: 'તમારા માર્જિન કરતાં વધારાની રોકડ જરૂર',
  capitalApplyPlan: 'આ શ્રેણી મારી લોન યોજનામાં વાપરો',
  riskTitle: 'પૈસા લગાવતા પહેલા મુખ્ય જોખમો',
  riskFinancial: 'નાણાકીય જોખમ',
  riskOperational: 'કામગીરી જોખમ',
  riskOverall: 'કુલ જોખમ સ્તર',
  riskLow: 'ઓછું જોખમ',
  riskMedium: 'મધ્યમ જોખમ',
  riskHigh: 'ઉચ્ચ જોખમ',
  riskMitigationLabel: 'જોખમ ઘટાડવાનો ઉપાય:',
  disclaimerNote: 'તમામ ગણતરી યોજનાના નિયમો અને તમારા આંકડા પરથી કરેલી છે. અંતિમ શરતો બેંક શાખા પાસે ચકાસો.',
  reasonLabels: {
    above_scheme_limit: 'પ્રોજેક્ટ ખર્ચ ₹50 લાખથી વધુ હોવાથી કોઈ યોજના લાગુ પડતી નથી.',
    extra_margin_required: 'લોન મર્યાદાને કારણે વધુ પોતાના પૈસા ઉમેરવા પડશે.',
    right_sized_recommended: 'તમે મોટી લોન માટે પાત્ર છો, પરંતુ સલામત હપ્તા માટે નાનું કદ યોગ્ય છે.',
    strong_repayment: 'સામાન્ય મહિનાની કમાણીમાંથી ખર્ચ અને હપ્તો આરામથી નીકળી જાય છે.',
    thin_baseline_margin: 'સામાન્ય મહિનામાં ખર્ચ અને હપ્તા પછી બહુ ઓછા પૈસા બચે છે.',
    weak_baseline_repayment: 'સામાન્ય વેચાણમાં પણ હપ્તો ચૂકવવો મુશ્કેલ લાગે છે.',
    fails_sales_drop: 'વેચાણ 30% ઘટે તો હપ્તો પૂરો ન થાય.',
    fails_lean_season: '3 મહિનાની મંદીમાં દબાણ આવશે.',
    high_competition: 'નજીકમાં ઘણી સમાન દુકાનો છે; અલગ સેવા રાખો.',
    no_confirmed_buyer: 'હજી પાકો ખરીદદાર નક્કી નથી.',
    no_regular_supplier: 'નિયમિત સપ્લાયર નક્કી નથી.',
  },
};

export const UI_STRINGS: Record<Language, UiStrings> = { en, hi, gu };
