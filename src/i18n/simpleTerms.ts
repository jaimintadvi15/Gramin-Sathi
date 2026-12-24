import type { Language } from '../data/types.ts';

export interface SimpleFinanceTerms {
  pageTitle: string;
  pageSubtitle: string;
  ownMoney: string;
  bankLoan: string;
  totalBusiness: string;
  emiEvery3Months: string;
  saveEveryMonth: string;
  saveEveryMonthHint: string;
  interestRateLine: string;
  canPayTitle: string;
  normalTime: string;
  ifSalesDrop: string;
  slowSeason3m: string;
  leftOver: string;
  shortBy: string;
  safeEasy: string;
  tightCareful: string;
  keepBackupCash: string;
  firstWaitPeriod: string;
  waitPeriodDetail: string;
  seeMoreDetails: string;
  hideMoreDetails: string;
  seePaymentCalendar: string;
  hidePaymentCalendar: string;
  // Balance sheet terms
  bsTitle: string;
  bsSubtitle: string;
  bsOpenDay1: string;
  bsYear1End: string;
  bsAssetsHeading: string;
  bsSourcesHeading: string;
  bsFixedAssets: string;
  bsStockGoods: string;
  bsCashInHand: string;
  bsTotalAssets: string;
  bsBankLoanOwed: string;
  bsYourOwnMoney: string;
  bsSavedProfit: string;
  bsTotalSources: string;
  bsBalancedOk: string;
  bsDownloadPdf: string;
  bsDownloadCsv: string;
  bsPdfTip: string;
  bsYear1ProfitTitle: string;
  bsTotalSales: string;
  bsTotalExpenses: string;
  bsLoanInterest: string;
  bsWearTear: string;
  bsNetProfit: string;
  bsLoanScheduleCsv: string;
  bsCapGapShort: string;
  bsOver50L: string;
}

const EN: SimpleFinanceTerms = {
  pageTitle: 'Simple Loan & EMI Plan',
  pageSubtitle: 'Easy numbers so anyone can understand before going to the bank.',
  ownMoney: 'Your Own Money',
  bankLoan: 'Bank Loan',
  totalBusiness: 'Total Starting Money',
  emiEvery3Months: 'Pay Every 3 Months (EMI)',
  saveEveryMonth: 'Keep Aside Every Month',
  saveEveryMonthHint: 'Approximate monthly saving so the 3-month EMI feels easy.',
  interestRateLine: 'Interest',
  canPayTitle: 'Can you pay the loan easily?',
  normalTime: 'Normal months',
  ifSalesDrop: 'If sales fall 30%',
  slowSeason3m: '3 slow months',
  leftOver: 'Left after EMI',
  shortBy: 'Short by',
  safeEasy: 'Safe',
  tightCareful: 'Tight',
  keepBackupCash: 'Keep this backup cash ready before starting:',
  firstWaitPeriod: 'Wait period (first few months)',
  waitPeriodDetail: 'Only small interest is paid before full EMI starts.',
  seeMoreDetails: 'Show full bank details & chart',
  hideMoreDetails: 'Hide extra details',
  seePaymentCalendar: 'Show full 3-month payment calendar',
  hidePaymentCalendar: 'Hide payment calendar',
  bsTitle: 'Simple Balance Sheet (PDF)',
  bsSubtitle: 'Shows what your business owns and where the money came from.',
  bsOpenDay1: 'Day 1 (Opening)',
  bsYear1End: 'After 1 Year (Estimate)',
  bsAssetsHeading: 'What You Own (Assets)',
  bsSourcesHeading: 'Where Money Came From',
  bsFixedAssets: 'Equipment / Shed / Animals',
  bsStockGoods: 'Opening Stock / Feed / Cloth',
  bsCashInHand: 'Cash Kept for Daily Work',
  bsTotalAssets: 'Total Owned (Assets)',
  bsBankLoanOwed: 'Bank Loan Remaining',
  bsYourOwnMoney: 'Your Own Money (Capital)',
  bsSavedProfit: 'Year-1 Profit Kept in Business',
  bsTotalSources: 'Total Loan + Own Money',
  bsBalancedOk: 'Balanced: Assets = Loan + Own Money',
  bsDownloadPdf: 'Download Balance Sheet (PDF)',
  bsDownloadCsv: 'Download Balance Sheet (CSV)',
  bsPdfTip: 'In the print window, choose "Save as PDF" to download cleanly in Gujarati, Hindi, or English.',
  bsYear1ProfitTitle: 'Estimated Year-1 Profit Summary',
  bsTotalSales: 'Total Sales (12 mo)',
  bsTotalExpenses: 'Running Costs (12 mo)',
  bsLoanInterest: 'Loan Interest (Year 1)',
  bsWearTear: 'Equipment Wear & Tear (10%)',
  bsNetProfit: 'Estimated Net Profit',
  bsLoanScheduleCsv: 'Download EMI Calendar (CSV)',
  bsCapGapShort: 'Loan reached its maximum limit, so please bring this own money:',
  bsOver50L: 'Above ₹50 lakh — neither Micro Finance nor Term Loan applies.',
};

const HI: SimpleFinanceTerms = {
  pageTitle: 'सरल लोन और किश्त (EMI) योजना',
  pageSubtitle: 'बैंक जाने से पहले आसान भाषा में पूरा हिसाब समझें।',
  ownMoney: 'आपका अपना पैसा',
  bankLoan: 'बैंक से लोन',
  totalBusiness: 'कुल शुरुआती पूंजी',
  emiEvery3Months: 'हर 3 महीने की किश्त (EMI)',
  saveEveryMonth: 'हर महीने अलग रखें',
  saveEveryMonthHint: 'इतनी रकम हर महीने बचाएं ताकि 3 महीने वाली किश्त आसानी से भर जाए।',
  interestRateLine: 'ब्याज दर',
  canPayTitle: 'क्या आप आसानी से किश्त चुका पाएंगे?',
  normalTime: 'सामान्य महीने',
  ifSalesDrop: 'बिक्री 30% कम हो तो',
  slowSeason3m: '3 मंदी के महीने',
  leftOver: 'किश्त के बाद बचत',
  shortBy: 'कमी पड़ेगी',
  safeEasy: 'सुरक्षित',
  tightCareful: 'ध्यान रखें',
  keepBackupCash: 'शुरू करने से पहले इतनी आपातकालीन बचत रखें:',
  firstWaitPeriod: 'शुरुआती छूट समय (मोरेटोरियम)',
  waitPeriodDetail: 'पूरी किश्त शुरू होने से पहले केवल छोटा ब्याज देना होता है।',
  seeMoreDetails: 'पूरा बैंक हिसाब और चार्ट देखें',
  hideMoreDetails: 'अतिरिक्त जानकारी छुपाएं',
  seePaymentCalendar: 'पूरा किश्त कैलेंडर देखें',
  hidePaymentCalendar: 'किश्त कैलेंडर छुपाएं',
  bsTitle: 'सरल बैलेंस शीट (PDF)',
  bsSubtitle: 'दिखाता है आपके पास क्या संपत्ति है और पैसा कहां से आया।',
  bsOpenDay1: 'पहला दिन (शुरुआत)',
  bsYear1End: '1 साल बाद (अनुमान)',
  bsAssetsHeading: 'आपकी संपत्ति (Assets)',
  bsSourcesHeading: 'पैसा कहां से आया (Loan + अपना पैसा)',
  bsFixedAssets: 'मशीन / शेड / पशु',
  bsStockGoods: 'शुरुआती माल / चारा / कपड़ा',
  bsCashInHand: 'रोज़मर्रा काम के लिए नकद',
  bsTotalAssets: 'कुल संपत्ति (Assets)',
  bsBankLoanOwed: 'बैंक लोन बाकी',
  bsYourOwnMoney: 'आपका अपना पैसा (पूंजी)',
  bsSavedProfit: 'पहले साल का मुनाफा',
  bsTotalSources: 'कुल लोन + अपना पैसा',
  bsBalancedOk: 'बैलेंस सही है: संपत्ति = लोन + अपना पैसा',
  bsDownloadPdf: 'बैलेंस शीट PDF डाउनलोड करें',
  bsDownloadCsv: 'बैलेंस शीट CSV डाउनलोड करें',
  bsPdfTip: 'प्रिंट बॉक्स में "Save as PDF" चुनें ताकि हिंदी/गुजराती साफ दिखे।',
  bsYear1ProfitTitle: 'पहले साल की अनुमानित कमाई',
  bsTotalSales: 'कुल बिक्री (12 महीने)',
  bsTotalExpenses: 'कुल खर्च (12 महीने)',
  bsLoanInterest: 'लोन ब्याज (1 साल)',
  bsWearTear: 'मशीन घिसाई (10%)',
  bsNetProfit: 'अनुमानित शुद्ध लाभ',
  bsLoanScheduleCsv: 'किश्त कैलेंडर (CSV)',
  bsCapGapShort: 'लोन सीमा पूरी हो गई, इसलिए इतना अपना पैसा लाना होगा:',
  bsOver50L: '₹50 लाख से ऊपर — दोनों में से कोई योजना लागू नहीं होती।',
};

const GU: SimpleFinanceTerms = {
  pageTitle: 'સરળ લોન અને હપ્તા (EMI) યોજના',
  pageSubtitle: 'બેંક જતાં પહેલાં સરળ ભાષામાં બધો હિસાબ સમજો.',
  ownMoney: 'તમારા પોતાના પૈસા',
  bankLoan: 'બેંક લોન',
  totalBusiness: 'કુલ શરૂઆતની મૂડી',
  emiEvery3Months: 'દર 3 મહિને હપ્તો (EMI)',
  saveEveryMonth: 'દર મહિને અલગ રાખો',
  saveEveryMonthHint: 'દર મહિને આટલા પૈસા બચાવો તો 3 મહિનાનો હપ્તો સરળ લાગશે.',
  interestRateLine: 'વ્યાજ દર',
  canPayTitle: 'શું તમે સરળતાથી હપ્તો ચૂકવી શકશો?',
  normalTime: 'સામાન્ય મહિના',
  ifSalesDrop: 'વેચાણ 30% ઘટે તો',
  slowSeason3m: '3 મંદીના મહિના',
  leftOver: 'હપ્તા પછી બચત',
  shortBy: 'ઘટશે',
  safeEasy: 'સલામત',
  tightCareful: 'સાવચેત રહો',
  keepBackupCash: 'શરૂ કરતાં પહેલાં આટલી બચત અલગ રાખો:',
  firstWaitPeriod: 'શરૂઆતનો રાહત સમય (મોરેટોરિયમ)',
  waitPeriodDetail: 'પૂરો હપ્તો શરૂ થાય તે પહેલાં માત્ર નાનું વ્યાજ ભરવાનું હોય છે.',
  seeMoreDetails: 'વધુ બેંક વિગત અને ચાર્ટ જુઓ',
  hideMoreDetails: 'વધારાની વિગત છુપાવો',
  seePaymentCalendar: 'પૂરું હપ્તા પત્રક જુઓ',
  hidePaymentCalendar: 'હપ્તા પત્રક છુપાવો',
  bsTitle: 'સરળ બેલેન્સ શીટ (PDF)',
  bsSubtitle: 'તમારા ધંધામાં શું મિલકત છે અને પૈસા ક્યાંથી આવ્યા તે દર્શાવે છે.',
  bsOpenDay1: 'પ્રથમ દિવસ (શરૂઆત)',
  bsYear1End: '1 વર્ષ પછી (અંદાજ)',
  bsAssetsHeading: 'તમારી મિલકત (Assets)',
  bsSourcesHeading: 'પૈસા ક્યાંથી આવ્યા (લોન + પોતાના પૈસા)',
  bsFixedAssets: 'મશીન / શેડ / પશુ',
  bsStockGoods: 'શરૂઆતનો માલ / ચારો / કાપડ',
  bsCashInHand: 'રોજિંદા કામ માટે રોકડ',
  bsTotalAssets: 'કુલ મિલકત (Assets)',
  bsBankLoanOwed: 'બાકી બેંક લોન',
  bsYourOwnMoney: 'તમારા પોતાના પૈસા (મૂડી)',
  bsSavedProfit: 'પહેલા વર્ષનો નફો',
  bsTotalSources: 'કુલ લોન + પોતાના પૈસા',
  bsBalancedOk: 'હિસાબ સરભર: મિલકત = લોન + પોતાના પૈસા',
  bsDownloadPdf: 'બેલેન્સ શીટ PDF ડાઉનલોડ કરો',
  bsDownloadCsv: 'બેલેન્સ શીટ CSV ડાઉનલોડ કરો',
  bsPdfTip: 'પ્રિન્ટ વિન્ડોમાં "Save as PDF" પસંદ કરો જેથી ગુજરાતી/હિન્દી સાફ દેખાય.',
  bsYear1ProfitTitle: 'પહેલા વર્ષની અંદાજિત કમાણી',
  bsTotalSales: 'કુલ વેચાણ (12 મહિના)',
  bsTotalExpenses: 'કુલ ખર્ચ (12 મહિના)',
  bsLoanInterest: 'લોન વ્યાજ (1 વર્ષ)',
  bsWearTear: 'મશીન ઘસારો (10%)',
  bsNetProfit: 'અંદાજિત ચોખ્ખો નફો',
  bsLoanScheduleCsv: 'હપ્તા પત્રક (CSV)',
  bsCapGapShort: 'લોન મર્યાદા આવી ગઈ છે, તેથી આટલા પોતાના પૈસા લાવવા પડશે:',
  bsOver50L: '₹50 લાખથી વધુ — બંનેમાંથી કોઈ યોજના લાગુ પડતી નથી.',
};

export const SIMPLE_FINANCE_TERMS: Record<Language, SimpleFinanceTerms> = { en: EN, hi: HI, gu: GU };
