import type {
  BusinessCategoryId,
  ExperienceLevel,
  LocalizedText,
  VillageRecord,
} from '../data/types.ts';
import { computeMaxProjectCostFromMargin } from './financialEngine.ts';

export type VillageResourceId =
  | 'own_shed_or_land'
  | 'main_road_frontage'
  | 'milk_cooperative_nearby'
  | 'school_or_market_nearby'
  | 'reliable_water_power'
  | 'family_helper'
  | 'smartphone_whatsapp'
  | 'basic_machine_or_tools';

export interface IdeaCatalogItem {
  id: string;
  category: BusinessCategoryId;
  title: LocalizedText;
  summary: LocalizedText;
  minProjectCost: number;
  maxStarterProjectCost: number;
  skillKeywords: string[];
  preferredResources: VillageResourceId[];
  experienceFriendly: ExperienceLevel[];
  demandNote: LocalizedText;
  firstStep: LocalizedText;
}

export interface GeneratedIdeaRecommendation {
  idea: IdeaCatalogItem;
  matchScore: number; // 0-100 deterministic score
  capitalFit: 'fits_now' | 'tight_fit' | 'above_budget';
  requiredMarginAtMin: number;
  matchedResources: VillageResourceId[];
  matchedSkills: string[];
  reasons: LocalizedText[];
}

export const VILLAGE_RESOURCES: Array<{ id: VillageResourceId; label: LocalizedText }> = [
  {
    id: 'own_shed_or_land',
    label: { en: 'Own shed / room / land', hi: 'अपना शेड / कमरा / जमीन', gu: 'પોતાનો શેડ / રૂમ / જમીન' },
  },
  {
    id: 'main_road_frontage',
    label: { en: 'Main road frontage', hi: 'मुख्य सड़क पर जगह', gu: 'મુખ્ય રસ્તા પર જગ્યા' },
  },
  {
    id: 'milk_cooperative_nearby',
    label: { en: 'Milk cooperative (mandali)', hi: 'दूध मंडली पास में', gu: 'દૂધ મંડળી નજીક' },
  },
  {
    id: 'school_or_market_nearby',
    label: { en: 'School / weekly market', hi: 'स्कूल / साप्ताहिक बाजार', gu: 'સ્કૂલ / સાપ્તાહિક બજાર' },
  },
  {
    id: 'reliable_water_power',
    label: { en: 'Water & electricity', hi: 'पानी और बिजली सुविधा', gu: 'પાણી અને વીજળી' },
  },
  {
    id: 'family_helper',
    label: { en: 'Family member can help', hi: 'परिवार का सहयोग', gu: 'પરિવારનો સહયોગ' },
  },
  {
    id: 'smartphone_whatsapp',
    label: { en: 'Smartphone / WhatsApp / UPI', hi: 'स्मार्टफोन / व्हाट्सएप / UPI', gu: 'સ્માર્ટફોન / વોટ્સએપ / UPI' },
  },
  {
    id: 'basic_machine_or_tools',
    label: { en: 'Existing machine / tools', hi: 'मौजूदा मशीन / औजार', gu: 'હાલનું મશીન / સાધનો' },
  },
];

export const IDEA_CATALOG: IdeaCatalogItem[] = [
  {
    id: 'dairy_buffalo_unit',
    category: 'dairy',
    title: {
      en: 'Mini Dairy Unit (1–2 Milch Animals)',
      hi: 'मिनी डेयरी इकाई (1–2 दुधारू पशु)',
      gu: 'મિની ડેરી એકમ (1–2 દુધાળા પશુ)',
    },
    summary: {
      en: 'Daily milk pour to the village cooperative with household surplus sales.',
      hi: 'गांव की दूध मंडली और परिवारों को रोज़ाना ताजा दूध आपूर्ति।',
      gu: 'ગામની દૂધ મંડળી અને પરિવારોને રોજિંદું તાજું દૂધ વેચાણ.',
    },
    minProjectCost: 90_000,
    maxStarterProjectCost: 220_000,
    skillKeywords: ['dairy', 'milk', 'buffalo', 'cow', 'cattle', 'fodder', 'farm', 'दूध', 'ભેંસ', 'ગાય', 'પશુ', 'डेयरी', 'ડેરી'],
    preferredResources: ['own_shed_or_land', 'milk_cooperative_nearby', 'reliable_water_power', 'family_helper'],
    experienceFriendly: ['beginner', 'some', 'experienced'],
    demandNote: {
      en: 'Daily cash flow via local dairy cooperative network.',
      hi: 'स्थानीय सहकारी नेटवर्क से नियमित नकद आय।',
      gu: 'સ્થાનિક સહકારી નેટવર્કથી નિયમિત રોકડ આવક.',
    },
    firstStep: {
      en: 'Check local cooperative fat/SNF rate and arrange dry fodder source.',
      hi: 'स्थानीय मंडली का फैट/SNF भाव और सूखे चारे की व्यवस्था जांचें।',
      gu: 'સ્થાનિક મંડળીનો ફેટ/SNF ભાવ અને સૂકા ચારાની વ્યવસ્થા તપાસો.',
    },
  },
  {
    id: 'dairy_value_added',
    category: 'dairy',
    title: {
      en: 'Paneer, Curd & Ghee Micro-Unit',
      hi: 'पनीर, दही और घी सूक्ष्म इकाई',
      gu: 'પનીર, દહીં અને ઘી નાનું એકમ',
    },
    summary: {
      en: 'Convert local raw milk into higher-margin fresh paneer, curd, buttermilk & ghee.',
      hi: 'कच्चे दूध से अधिक मार्जिन वाले ताजा पनीर, दही, छाछ और घी बनाएं।',
      gu: 'કાચા દૂધમાંથી વધુ માર્જિનવાળા તાજા પનીર, દહીં, છાશ અને ઘી બનાવો.',
    },
    minProjectCost: 110_000,
    maxStarterProjectCost: 350_000,
    skillKeywords: ['paneer', 'ghee', 'sweet', 'food', 'dairy', 'milk', 'cooking', 'पनीर', 'घी', 'પનીર', 'ઘી', 'ફૂડ'],
    preferredResources: ['reliable_water_power', 'smartphone_whatsapp', 'milk_cooperative_nearby', 'own_shed_or_land'],
    experienceFriendly: ['some', 'experienced'],
    demandNote: {
      en: 'Better margin than raw milk when serving nearby town families & tea stalls.',
      hi: 'पास के कस्बे के परिवारों व चाय/मिठाई दुकानों में बेहतर मार्जिन।',
      gu: 'નજીકના શહેરના પરિવારો અને ચા/મીઠાઈ દુકાનોમાં વધુ માર્જિન.',
    },
    firstStep: {
      en: 'Collect 10 pre-orders from local families/sweet shops and verify basic FSSAI rules.',
      hi: 'स्थानीय परिवारों/मिठाई दुकानों से 10 शुरुआती ऑर्डर पक्के करें व FSSAI नियम देखें।',
      gu: 'સ્થાનિક પરિવારો/મીઠાઈ દુકાનોથી 10 શરૂઆતના ઓર્ડર લો અને FSSAI નિયમ જુઓ.',
    },
  },
  {
    id: 'dairy_cattle_feed',
    category: 'dairy',
    title: {
      en: 'Cattle Feed & Mineral Mix Corner',
      hi: 'पशु आहार और मिनरल मिक्स केंद्र',
      gu: 'પશુ આહાર અને મિનરલ મિક્સ કેન્દ્ર',
    },
    summary: {
      en: 'Small-pack cattle feed, dry fodder & supplements sold beside the milk collection point.',
      hi: 'दूध मंडली के पास छोटे पैक में पशु आहार, चारा व मिनरल मिक्स बिक्री।',
      gu: 'દૂધ મંડળી પાસે નાના પેકમાં પશુ આહાર, ચારો અને મિનરલ મિક્સ વેચાણ.',
    },
    minProjectCost: 80_000,
    maxStarterProjectCost: 260_000,
    skillKeywords: ['feed', 'fodder', 'shop', 'trade', 'farm', 'dairy', 'चारा', 'आहार', 'ઘાસચારો', 'વેપાર'],
    preferredResources: ['milk_cooperative_nearby', 'main_road_frontage', 'own_shed_or_land'],
    experienceFriendly: ['beginner', 'some', 'experienced'],
    demandNote: {
      en: 'Steady repeat purchase from dairy farmers every week.',
      hi: 'पशुपालकों से हर हफ्ते पक्की दोहराव वाली खरीद।',
      gu: 'પશુપાલકો તરફથી દર અઠવાડિયે નિયમિત ખરીદી.',
    },
    firstStep: {
      en: 'Compare wholesale feed prices from 2 local suppliers & nearby APMC maize/bajra trends.',
      hi: '2 थोक सप्लायर और नजदीकी APMC अनाज भाव की तुलना करें।',
      gu: '2 જથ્થાબંધ સપ્લાયર અને નજીકના APMC ભાવની તુલના કરો.',
    },
  },
  {
    id: 'retail_kirana_essentials',
    category: 'retail',
    title: {
      en: 'Smart Village Kirana & Refill Store',
      hi: 'स्मार्ट ग्रामीण किराना व रिफिल स्टोर',
      gu: 'સ્માર્ટ ગ્રામીણ કરિયાણા અને રિફિલ સ્ટોર',
    },
    summary: {
      en: 'Daily essentials, ₹5–₹20 sachets, loose grains & WhatsApp home-delivery packs.',
      hi: 'रोज़मर्रा सामान, ₹5–₹20 पैक, खुला अनाज और व्हाट्सएप होम डिलीवरी।',
      gu: 'રોજિંદી વસ્તુઓ, ₹5–₹20 પેક, છૂટક અનાજ અને વોટ્સએપ હોમ ડિલિવરી.',
    },
    minProjectCost: 70_000,
    maxStarterProjectCost: 300_000,
    skillKeywords: ['shop', 'retail', 'kirana', 'sales', 'grocery', 'store', 'किराना', 'दुकान', 'કરિયાણું', 'દુકાન', 'વેચાણ'],
    preferredResources: ['main_road_frontage', 'family_helper', 'smartphone_whatsapp'],
    experienceFriendly: ['beginner', 'some', 'experienced'],
    demandNote: {
      en: 'Consistent household need; success depends on tight udhaar (credit) limits.',
      hi: 'रोज़ाना मांग पक्की; उधारी नियंत्रण से नकदी सुरक्षित रहती है।',
      gu: 'રોજિંદી માંગ પાકી; ઉધારી મર્યાદાથી રોકડ સલામત રહે છે.',
    },
    firstStep: {
      en: 'Count rival kiranas within 5 km and list top 40 fast-moving items villagers buy weekly.',
      hi: '5 किमी में किराना दुकानें गिनें और 40 जरूरी वस्तुओं की सूची बनाएं।',
      gu: '5 કિમીમાં કરિયાણા દુકાનો ગણો અને 40 જરૂરી વસ્તુઓની યાદી બનાવો.',
    },
  },
  {
    id: 'retail_stationery_digital',
    category: 'retail',
    title: {
      en: 'School Stationery & Mini Utility Desk',
      hi: 'स्कूल स्टेशनरी व मिनी सेवा केंद्र',
      gu: 'સ્કૂલ સ્ટેશનરી અને મિની સેવા કેન્દ્ર',
    },
    summary: {
      en: 'Notebooks, uniforms accessories, photocopy/print, recharge & bill-pay support.',
      hi: 'कॉपी-किताब, प्रिंटआउट, रिचार्ज और बिल भुगतान सेवा।',
      gu: 'નોટબુક, પ્રિન્ટઆઉટ, રિચાર્જ અને બિલ ચુકવણી સેવા.',
    },
    minProjectCost: 60_000,
    maxStarterProjectCost: 180_000,
    skillKeywords: ['computer', 'phone', 'print', 'stationery', 'school', 'online', 'किताब', 'कंप्यूटर', 'કમ્પ્યુટર', 'સ્ટેશનરી'],
    preferredResources: ['school_or_market_nearby', 'reliable_water_power', 'smartphone_whatsapp', 'main_road_frontage'],
    experienceFriendly: ['beginner', 'some', 'experienced'],
    demandNote: {
      en: 'Strong peak before June/July school opening and exam seasons.',
      hi: 'जून-जुलाई स्कूल सत्र और परीक्षा के समय तेज मांग।',
      gu: 'જૂન-જુલાઈ સ્કૂલ સત્ર અને પરીક્ષા સમયે વધુ માંગ.',
    },
    firstStep: {
      en: 'Confirm distance to the nearest photocopy/stationery shop from the local school.',
      hi: 'स्थानीय स्कूल से सबसे नजदीकी स्टेशनरी/फोटोकॉपी दुकान की दूरी देखें।',
      gu: 'સ્થાનિક સ્કૂલથી નજીકની સ્ટેશનરી/ઝેરોક્ષ દુકાનનું અંતર તપાસો.',
    },
  },
  {
    id: 'retail_agri_packaging',
    category: 'retail',
    title: {
      en: 'Dry Grocery & Spice Packing Retail',
      hi: 'सूखे मसाले व दाल पैकिंग रिटेल',
      gu: 'સૂકા મસાલા અને દાળ પેકિંગ રિટેલ',
    },
    summary: {
      en: 'Cleanly packed loose spices, pulses & grains sourced from nearby APMC mandi for local sale.',
      hi: 'नजदीकी APMC मंडी से लाए साफ मसाले, दाल व अनाज की छोटे पैक में बिक्री।',
      gu: 'નજીકના APMC માંથી લાવેલા સાફ મસાલા, દાળ અને અનાજનું નાના પેકમાં વેચાણ.',
    },
    minProjectCost: 90_000,
    maxStarterProjectCost: 300_000,
    skillKeywords: ['spice', 'grain', 'food', 'pack', 'retail', 'shop', 'मसाला', 'दाल', 'મસાલા', 'દાળ'],
    preferredResources: ['school_or_market_nearby', 'own_shed_or_land', 'family_helper', 'smartphone_whatsapp'],
    experienceFriendly: ['beginner', 'some', 'experienced'],
    demandNote: {
      en: 'Higher gross margin than branded packaged FMCG goods.',
      hi: 'ब्रांडेड पैक सामान से बेहतर मार्जिन।',
      gu: 'બ્રાન્ડેડ પેક્ડ માલ કરતાં વધુ માર્જિન.',
    },
    firstStep: {
      en: 'Check nearby APMC wholesale rates and test 100g/250g pack demand in weekly haat.',
      hi: 'नजदीकी APMC के थोक भाव जांचें और साप्ताहिक बाजार में 100g/250g पैक परखें।',
      gu: 'નજીકના APMC ના જથ્થાબંધ ભાવ તપાસો અને બજારમાં નાના પેકની માંગ જુઓ.',
    },
  },
  {
    id: 'textiles_tailoring_boutique',
    category: 'textiles',
    title: {
      en: 'Home Tailoring & Express Alteration',
      hi: 'घरेलू सिलाई व तुरंत अल्टरेशन केंद्र',
      gu: 'ઘરેલું સિલાઈ અને તાત્કાલિક ઓલ્ટરેશન કેન્દ્ર',
    },
    summary: {
      en: '24-hour blouse, dress stitching, and fitting/repair with low fixed rent.',
      hi: 'कम किराए में 24 घंटे ब्लाउज, सूट सिलाई और फिटिंग/मरम्मत सेवा।',
      gu: 'ઓછા ભાડામાં 24 કલાક બ્લાઉઝ, ડ્રેસ સિલાઈ અને ફિટિંગ/સમારકામ સેવા.',
    },
    minProjectCost: 60_000,
    maxStarterProjectCost: 160_000,
    skillKeywords: ['tailor', 'stitch', 'sewing', 'blouse', 'dress', 'cloth', 'boutique', 'सिलाई', 'कपड़ा', 'સિલાઈ', 'કાપડ', 'બુટીક'],
    preferredResources: ['basic_machine_or_tools', 'own_shed_or_land', 'reliable_water_power', 'smartphone_whatsapp'],
    experienceFriendly: ['some', 'experienced'],
    demandNote: {
      en: 'Repeat orders from village women; peaks during Navratri, Diwali & weddings.',
      hi: 'गांव की महिलाओं से नियमित ऑर्डर; नवरात्रि/शादी में तेज मांग।',
      gu: 'ગામની મહિલાઓ તરફથી નિયમિત ઓર્ડર; નવરાત્રી/લગ્નમાં વધુ માંગ.',
    },
    firstStep: {
      en: 'Publish a simple WhatsApp rate card and check local tailoring charges.',
      hi: 'सरल व्हाट्सएप रेट कार्ड बनाएं और स्थानीय सिलाई दरों की पुष्टि करें।',
      gu: 'સરળ વોટ્સએપ દર પત્રક બનાવો અને સ્થાનિક સિલાઈ દર તપાસો.',
    },
  },
  {
    id: 'textiles_school_uniform',
    category: 'textiles',
    title: {
      en: 'School Uniform & SHG Batch Stitching',
      hi: 'स्कूल यूनिफॉर्म व बैच सिलाई इकाई',
      gu: 'સ્કૂલ યુનિફોર્મ અને બેચ સિલાઈ એકમ',
    },
    summary: {
      en: 'Bulk stitching for nearby schools, workwear, or town boutique job-work.',
      hi: 'आसपास के स्कूलों, वर्कवियर या कस्बे के बुटीक के लिए थोक सिलाई।',
      gu: 'નજીકની સ્કૂલો, વર્કવેર અથવા શહેરના બુટીક માટે જથ્થાબંધ સિલાઈ.',
    },
    minProjectCost: 120_000,
    maxStarterProjectCost: 300_000,
    skillKeywords: ['uniform', 'stitch', 'tailor', 'sewing', 'garment', 'shg', 'यूनिफॉर्म', 'सिलाई', 'યુનિફોર્મ', 'સિલાઈ'],
    preferredResources: ['basic_machine_or_tools', 'school_or_market_nearby', 'family_helper', 'reliable_water_power'],
    experienceFriendly: ['some', 'experienced'],
    demandNote: {
      en: 'Batch contracts smooth income when paired with regular household alterations.',
      hi: 'थोक ऑर्डर व नियमित फिटिंग साथ रखने से आमदनी स्थिर रहती है।',
      gu: 'જથ્થાબંધ ઓર્ડર અને નિયમિત ફિટિંગ સાથે આવક સ્થિર રહે છે.',
    },
    firstStep: {
      en: 'Visit 3 nearby schools or boutiques before buying extra sewing machines.',
      hi: 'नई मशीन खरीदने से पहले 3 पास के स्कूल या बुटीक से बात करें।',
      gu: 'નવું મશીન લેતા પહેલા નજીકની 3 સ્કૂલ અથવા બુટીકનો સંપર્ક કરો.',
    },
  },
  {
    id: 'textiles_ethnic_retail',
    category: 'textiles',
    title: {
      en: 'Cotton Kurti & Seasonal Apparel Stall',
      hi: 'सूती कुर्ती व मौसमी कपड़ा बिक्री',
      gu: 'કોટન કુર્તી અને મોસમી કપડાં વેચાણ',
    },
    summary: {
      en: 'Sourced small-batch cotton daily wear & festival apparel sold locally and on WhatsApp.',
      hi: 'छोटे बैच में सूती रोज़मर्रा और त्योहार के कपड़े लाकर स्थानीय/ऑनलाइन बिक्री।',
      gu: 'નાના બેચમાં કોટન રોજિંદા અને તહેવારના કપડાં લાવી સ્થાનિક/વોટ્સએપ વેચાણ.',
    },
    minProjectCost: 85_000,
    maxStarterProjectCost: 280_000,
    skillKeywords: ['saree', 'kurti', 'garment', 'cloth', 'fashion', 'sell', 'retail', 'साड़ी', 'कुर्ती', 'કુર્તી', 'સાડી', 'કાપડ'],
    preferredResources: ['smartphone_whatsapp', 'school_or_market_nearby', 'family_helper', 'main_road_frontage'],
    experienceFriendly: ['beginner', 'some', 'experienced'],
    demandNote: {
      en: 'Ahmedabad/Surat wholesale proximity supports low-inventory test batches.',
      hi: 'अहमदाबाद/सूरत थोक बाजार नजदीक होने से छोटा स्टॉक लाकर शुरू कर सकते हैं।',
      gu: 'અમદાવાદ/સુરત નજીક હોવાથી નાના સ્ટોકથી શરૂઆત સરળ છે.',
    },
    firstStep: {
      en: 'Start with fast-selling sizes only and collect half-advance on festive pre-orders.',
      hi: 'सिर्फ ज्यादा बिकने वाले साइज रखें और त्योहार ऑर्डर पर एडवांस लें।',
      gu: 'ફક્ત વધુ વેચાતી સાઇઝ રાખો અને તહેવારના ઓર્ડરમાં એડવાન્સ લો.',
    },
  },
];

export interface IdeaGeneratorInput {
  marginMoney: number;
  skillsText: string;
  experience: ExperienceLevel;
  resources: VillageResourceId[];
  village?: VillageRecord;
  categoryFilter?: BusinessCategoryId | 'all';
}

export function generateBusinessIdeas(input: IdeaGeneratorInput): GeneratedIdeaRecommendation[] {
  const maxProject = computeMaxProjectCostFromMargin(input.marginMoney);
  const tokens = input.skillsText
    .toLowerCase()
    .split(/[\s,;/]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);

  const resourceSet = new Set<VillageResourceId>(input.resources);
  // Also factor verified village amenities if present
  if (input.village?.hasMilkSociety.value === true) resourceSet.add('milk_cooperative_nearby');
  if (input.village?.hasWeeklyMarket.value === true) resourceSet.add('school_or_market_nearby');

  const items =
    input.categoryFilter && input.categoryFilter !== 'all'
      ? IDEA_CATALOG.filter((item) => item.category === input.categoryFilter)
      : IDEA_CATALOG;

  const ranked = items.map<GeneratedIdeaRecommendation>((idea) => {
    let score = 20;
    const reasons: LocalizedText[] = [];

    // 1. Capital fit (0–35 pts)
    const requiredMarginAtMin = Math.ceil(idea.minProjectCost * 0.1);
    let capitalFit: GeneratedIdeaRecommendation['capitalFit'] = 'above_budget';
    if (maxProject >= idea.minProjectCost * 1.15) {
      capitalFit = 'fits_now';
      score += 35;
      reasons.push({
        en: 'Fits comfortably inside your available margin and 90% loan eligibility.',
        hi: 'आपकी उपलब्ध पूंजी और 90% लोन पात्रता में आराम से फिट बैठता है।',
        gu: 'તમારી ઉપલબ્ધ મૂડી અને 90% લોન પાત્રતામાં આરામથી બંધબેસે છે.',
      });
    } else if (maxProject >= idea.minProjectCost * 0.85) {
      capitalFit = 'tight_fit';
      score += 22;
      reasons.push({
        en: 'Possible with a tight budget — start leaner or add a small buffer.',
        hi: 'कम बजट में संभव है — छोटे स्तर से शुरू करें या थोड़ी बचत जोड़ें।',
        gu: 'ઓછા બજેટમાં શક્ય છે — નાના પાયે શરૂ કરો અથવા થોડી બચત ઉમેરો.',
      });
    } else {
      capitalFit = 'above_budget';
      score += 5;
      reasons.push({
        en: `Needs roughly ₹${requiredMarginAtMin.toLocaleString('en-IN')} margin at 10% (above current budget).`,
        hi: `10% मार्जिन के हिसाब से लगभग ₹${requiredMarginAtMin.toLocaleString('en-IN')} पूंजी चाहिए।`,
        gu: `10% માર્જિન મુજબ આશરે ₹${requiredMarginAtMin.toLocaleString('en-IN')} મૂડી જરૂરી છે.`,
      });
    }

    // 2. Resource fit (0–25 pts)
    const matchedResources = idea.preferredResources.filter((r) => resourceSet.has(r));
    if (idea.preferredResources.length > 0) {
      const ratio = matchedResources.length / idea.preferredResources.length;
      score += Math.round(ratio * 25);
      if (matchedResources.length > 0) {
        reasons.push({
          en: `Matches ${matchedResources.length} of ${idea.preferredResources.length} helpful village resources you selected.`,
          hi: `आपके चुने गए ${matchedResources.length}/${idea.preferredResources.length} स्थानीय संसाधनों से मेल खाता है।`,
          gu: `તમારા પસંદ કરેલા ${matchedResources.length}/${idea.preferredResources.length} સ્થાનિક સંસાધનો સાથે મેળ ખાય છે.`,
        });
      }
    }

    // 3. Skill keyword match (0–12 pts)
    const matchedSkills = tokens.filter((tok) =>
      idea.skillKeywords.some((kw) => kw.includes(tok) || tok.includes(kw)),
    );
    const uniqueSkills = Array.from(new Set(matchedSkills));
    if (uniqueSkills.length > 0) {
      score += Math.min(12, uniqueSkills.length * 6);
      reasons.push({
        en: `Directly uses your stated skills (${uniqueSkills.slice(0, 3).join(', ')}).`,
        hi: `आपके बताए गए कौशल (${uniqueSkills.slice(0, 3).join(', ')}) का सीधा उपयोग।`,
        gu: `તમારા જણાવેલા કૌશલ્ય (${uniqueSkills.slice(0, 3).join(', ')}) નો સીધો ઉપયોગ.`,
      });
    }

    // 4. Experience friendliness (0–8 pts)
    if (idea.experienceFriendly.includes(input.experience)) {
      score += 8;
    }

    return {
      idea,
      matchScore: Math.max(0, Math.min(100, score)),
      capitalFit,
      requiredMarginAtMin,
      matchedResources,
      matchedSkills: uniqueSkills,
      reasons,
    };
  });

  return ranked.sort((a, b) => b.matchScore - a.matchScore);
}
