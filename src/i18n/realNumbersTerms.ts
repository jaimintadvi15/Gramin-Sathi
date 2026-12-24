import type { BusinessCategoryId, Language } from '../data/types.ts';

export interface RealNumbersStrings {
  cardTitle: string;
  cardSubtitle: string;
  toggleUseMine: string;
  badgeUser: string;
  badgeEstimate: string;
  unitPriceLabel: Record<BusinessCategoryId, string>;
  dailyUnitsLabel: Record<BusinessCategoryId, string>;
  daysOpenLabel: string;
  orDirectSales: string;
  monthlySalesPlaceholder: string;
  varCostLabel: Record<BusinessCategoryId, string>;
  fixedCostLabel: Record<BusinessCategoryId, string>;
  previewMonthlyIn: string;
  previewMonthlyOut: string;
  previewMonthlyLeft: string;
  resetBtn: string;
  autoPlaceholder: string;
  voicePrompt: string;
  updatedNotice: string;
}

const EN: RealNumbersStrings = {
  cardTitle: 'Use Your Own Real Local Numbers',
  cardSubtitle: 'Replace our estimate with your village prices, daily sales, and actual expenses. Your verdict updates right away.',
  toggleUseMine: 'Use my numbers',
  badgeUser: 'Your real numbers',
  badgeEstimate: 'Model estimate',
  unitPriceLabel: {
    dairy: 'Local milk/product price (₹ per litre)',
    retail: 'Average customer bill (₹)',
    textiles: 'Average order / stitching rate (₹)',
  },
  dailyUnitsLabel: {
    dairy: 'Litres sold per day',
    retail: 'Customers per day',
    textiles: 'Orders / pieces per day',
  },
  daysOpenLabel: 'Working days / month',
  orDirectSales: 'Or enter total monthly sales directly (₹)',
  monthlySalesPlaceholder: 'Leave blank to use price × daily units',
  varCostLabel: {
    dairy: 'Monthly fodder & cattle feed (₹)',
    retail: 'Monthly wholesale stock buying (₹)',
    textiles: 'Monthly cloth, thread & trims (₹)',
  },
  fixedCostLabel: {
    dairy: 'Monthly vet, power & delivery (₹)',
    retail: 'Monthly shop rent & electricity (₹)',
    textiles: 'Monthly rent, power & helper (₹)',
  },
  previewMonthlyIn: 'Money in / mo',
  previewMonthlyOut: 'Money out / mo',
  previewMonthlyLeft: 'Left / mo (before EMI)',
  resetBtn: 'Reset to estimate',
  autoPlaceholder: 'Auto',
  voicePrompt: 'Enter your local price, daily sales, and monthly expenses to recalculate your verdict.',
  updatedNotice: 'Verdict, safety check, and Balance Sheet are now using your own local numbers.',
};

const HI: RealNumbersStrings = {
  cardTitle: 'अपने गांव के असली भाव और खर्च डालें',
  cardSubtitle: 'हमारे अनुमान की जगह अपनी स्थानीय कीमत, रोज़ की बिक्री और असली खर्च लिखें। फैसला तुरंत बदल जाएगा।',
  toggleUseMine: 'मेरे नंबर उपयोग करें',
  badgeUser: 'आपके असली नंबर',
  badgeEstimate: 'अनुमानित मॉडल',
  unitPriceLabel: {
    dairy: 'दूध / उत्पाद का भाव (₹ प्रति लीटर)',
    retail: 'औसत ग्राहक बिल (₹)',
    textiles: 'औसत सिलाई / ऑर्डर दर (₹)',
  },
  dailyUnitsLabel: {
    dairy: 'रोज़ कितने लीटर बिक्री',
    retail: 'रोज़ कितने ग्राहक',
    textiles: 'रोज़ कितने ऑर्डर / पीस',
  },
  daysOpenLabel: 'महीने में कितने दिन काम',
  orDirectSales: 'या सीधे कुल मासिक बिक्री लिखें (₹)',
  monthlySalesPlaceholder: 'खाली छोड़ें तो भाव × रोज़ बिक्री लगेगा',
  varCostLabel: {
    dairy: 'मासिक चारा व पशु आहार खर्च (₹)',
    retail: 'मासिक थोक माल खरीद खर्च (₹)',
    textiles: 'मासिक कपड़ा, धागा व सामान (₹)',
  },
  fixedCostLabel: {
    dairy: 'मासिक दवा, बिजली व ढुलाई (₹)',
    retail: 'मासिक दुकान किराया व बिजली (₹)',
    textiles: 'मासिक किराया, बिजली व सहायक (₹)',
  },
  previewMonthlyIn: 'मासिक आमदनी',
  previewMonthlyOut: 'मासिक खर्च',
  previewMonthlyLeft: 'बचत (किश्त से पहले)',
  resetBtn: 'अनुमान पर वापस जाएं',
  autoPlaceholder: 'ऑटो',
  voicePrompt: 'अपने गांव के भाव, रोज़ की बिक्री और मासिक खर्च लिखें ताकि सही फैसला मिल सके।',
  updatedNotice: 'फैसला, सुरक्षा जांच और बैलेंस शीट अब आपके असली नंबरों से बने हैं।',
};

const GU: RealNumbersStrings = {
  cardTitle: 'તમારા ગામના સાચા ભાવ અને ખર્ચ નાખો',
  cardSubtitle: 'અમારા અંદાજને બદલે તમારા સ્થાનિક ભાવ, રોજનું વેચાણ અને સાચો ખર્ચ લખો. નિર્ણય તરત બદલાઈ જશે.',
  toggleUseMine: 'મારા આંકડા વાપરો',
  badgeUser: 'તમારા સાચા આંકડા',
  badgeEstimate: 'અંદાજિત મોડલ',
  unitPriceLabel: {
    dairy: 'દૂધ / ઉત્પાદનનો ભાવ (₹ પ્રતિ લિટર)',
    retail: 'સરેરાશ ગ્રાહક બિલ (₹)',
    textiles: 'સરેરાશ સિલાઈ / ઓર્ડર દર (₹)',
  },
  dailyUnitsLabel: {
    dairy: 'રોજ કેટલા લિટર વેચાણ',
    retail: 'રોજ કેટલા ગ્રાહકો',
    textiles: 'રોજ કેટલા ઓર્ડર / પીસ',
  },
  daysOpenLabel: 'મહિનામાં કેટલા દિવસ કામ',
  orDirectSales: 'અથવા સીધું કુલ માસિક વેચાણ લખો (₹)',
  monthlySalesPlaceholder: 'ખાલી રાખો તો ભાવ × રોજનું વેચાણ ગણાશે',
  varCostLabel: {
    dairy: 'માસિક ઘાસચારો અને પશુ આહાર (₹)',
    retail: 'માસિક જથ્થાબંધ માલ ખરીદી (₹)',
    textiles: 'માસિક કાપડ, દોરો અને સામગ્રી (₹)',
  },
  fixedCostLabel: {
    dairy: 'માસિક દવા, વીજળી અને પરિવહન (₹)',
    retail: 'માસિક દુકાન ભાડું અને વીજળી (₹)',
    textiles: 'માસિક ભાડું, વીજળી અને મદદનીશ (₹)',
  },
  previewMonthlyIn: 'માસિક આવક',
  previewMonthlyOut: 'માસિક ખર્ચ',
  previewMonthlyLeft: 'બચત (હપ્તા પહેલા)',
  resetBtn: 'અંદાજ પર પાછા જાઓ',
  autoPlaceholder: 'ઓટો',
  voicePrompt: 'તમારા ગામના ભાવ, રોજનું વેચાણ અને માસિક ખર્ચ નાખો જેથી સાચો નિર્ણય મળે.',
  updatedNotice: 'નિર્ણય, સલામતી તપાસ અને બેલેન્સ શીટ હવે તમારા સાચા આંકડા પરથી બનેલ છે.',
};

export const REAL_NUMBERS_TERMS: Record<Language, RealNumbersStrings> = {
  en: EN,
  hi: HI,
  gu: GU,
};
