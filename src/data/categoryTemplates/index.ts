import type { BusinessCategoryId, CategoryTemplate, DocumentItem } from '../types.ts';

const COMMON_DOCUMENTS: DocumentItem[] = [
    { id: 'kyc_aadhaar_pan', title: { en: 'Aadhaar Card & PAN Card', hi: 'आधार कार्ड और पैन कार्ड', gu: 'આધાર કાર્ડ અને પાન કાર્ડ' }, description: { en: 'Identity and address proof.', hi: 'पहचान और पते का प्रमाण।', gu: 'ઓળખ અને સરનામાનો પુરાવો.' }, required: true },
    { id: 'passport_photos', title: { en: '2 Passport-size Photographs', hi: '2 पासपोर्ट साइज फोटो', gu: '2 પાસપોર્ટ સાઈઝના ફોટા' }, description: { en: 'Recent colour photographs.', hi: 'हाल की रंगीन फोटो।', gu: 'તાજેતરના રંગીન ફોટા.' }, required: true },
    { id: 'bank_statement', title: { en: 'Bank Passbook / 6-Month Statement', hi: 'बैंक पासबुक / 6 माह स्टेटमेंट', gu: 'બેંક પાસબુક / 6 મહિનાનું સ્ટેટમેન્ટ' }, description: { en: 'Shows savings account and margin money.', hi: 'बचत खाता और मार्जिन मनी दिखाने हेतु।', gu: 'બચત ખાતું અને માર્જિન મની દર્શાવવા માટે.' }, required: true },
    { id: 'udyam_reg', title: { en: 'Udyam Registration (Free)', hi: 'उद्यम रजिस्ट्रेशन (निःशुल्क)', gu: 'ઉદ્યમ રજીસ્ટ્રેશન (મફત)' }, description: { en: 'Online at udyamregistration.gov.in.', hi: 'udyamregistration.gov.in पर निःशुल्क पंजीकरण।', gu: 'udyamregistration.gov.in પર મફત નોંધણી.' }, required: true },
    { id: 'quotation', title: { en: 'Supplier Quotations', hi: 'सप्लायर कोटेशन', gu: 'સપ્લાયર કોટેશન' }, description: { en: 'Written quotes for assets or opening stock.', hi: 'मशीन, पशु या माल के लिखित कोटेशन।', gu: 'મશીન, પશુ કે માલના લેખિત કોટેશન.' }, required: true },
    { id: 'gram_panchayat_noc', title: { en: 'Premises Proof / Panchayat NOC', hi: 'जगह का प्रमाण / पंचायत एनओसी', gu: 'જગ્યાનો પુરાવો / પંચાયત NOC' }, description: { en: 'Own shed/shop proof or rent agreement.', hi: 'अपनी जगह का प्रमाण या किरायानामा।', gu: 'પોતાની જગ્યાનો પુરાવો અથવા ભાડા કરાર.' }, required: false },
];

export const CATEGORY_TEMPLATES: Record<BusinessCategoryId, CategoryTemplate> = {
    dairy: {
        id: 'dairy',
        name: { en: 'Dairy & Milk Products', hi: 'डेयरी और दूध उत्पाद', gu: 'ડેરી અને દૂધ ઉત્પાદનો' },
        shortDesc: { en: 'Milch cattle unit, milk collection, paneer, ghee, or curd supply.', hi: 'दुधारू पशु इकाई, दूध संग्रह, पनीर, घी या दही बिक्री।', gu: 'દુધાળા પશુ એકમ, દૂધ સંગ્રહ, પનીર, ઘી અથવા દહીં વેચાણ.' },
        typicalMinProjectCost: 90_000,
        typicalMaxStarterProjectCost: 350_000,
        costSplit: { fixedAssetsPct: 0.65, initialStockPct: 0.15, workingCapitalPct: 0.1, contingencyPct: 0.1 },
        monthlyRevenueMultiplier: 0.24,
        workingCapitalCycleDays: 20,
        defaultLeanSeasonRevenuePct: 65,
        leanSeasonLabel: { en: 'Summer dry period (Apr–Jun, lower milk yield)', hi: 'गर्मी का सूखा मौसम (अप्रैल–जून)', gu: 'ઉનાળાનો સૂકો સમય (એપ્રિલ–જૂન)' },
        operatingCosts: [
            { id: 'fodder_feed', label: { en: 'Green/dry fodder & cattle feed', hi: 'चारा और पशु आहार', gu: 'ઘાસચારો અને પશુ આહાર' }, kind: 'variable_pct', revenueSharePct: 50, note: { en: 'Track mandi fodder/grain prices.', hi: 'मंडी भाव के साथ बदलता है।', gu: 'મંડી ભાવ પ્રમાણે બદલાય છે.' } },
            { id: 'vet_medicine', label: { en: 'Veterinary care & vaccination', hi: 'पशु चिकित्सा व टीकाकरण', gu: 'પશુ ચિકિત્સા અને રસીકરણ' }, kind: 'fixed', baseMonthlyAmount: 1_200, note: { en: 'Routine checkups.', hi: 'नियमित जांच।', gu: 'નિયમિત તપાસ.' } },
            { id: 'utilities_transport', label: { en: 'Water, electricity & delivery', hi: 'पानी, बिजली व ढुलाई', gu: 'પાણી, વીજળી અને પરિવહન' }, kind: 'fixed', baseMonthlyAmount: 1_800, note: { en: 'Transport to mandali/homes.', hi: 'मंडली या घर आपूर्ति।', gu: 'મંડળી કે ઘરે સપ્લાય.' } },
        ],
        suggestedPriceRange: { en: 'Check local cooperative fat/SNF rate card first; direct paneer/ghee carries higher margin (local price data not bundled offline).', hi: 'स्थानीय सहकारी डेयरी का फैट/SNF रेट देखें (ऑफलाइन उपलब्ध नहीं)।', gu: 'સ્થાનિક સહકારી ડેરીનો ફેટ/SNF દર તપાસો (ઓફલાઇન ઉપલબ્ધ નથી).' },
        underservedNiches: [
            { en: 'Fresh morning paneer, curd & buttermilk subscription', hi: 'ताजा पनीर, दही और छाछ सब्सक्रिप्शन', gu: 'તાજું પનીર, દહીં અને છાશ સબ્સ્ક્રિપ્શન' },
            { en: 'Small-pack cattle feed beside village milk society', hi: 'दूध मंडली के पास छोटे पैक पशु आहार', gu: 'દૂધ મંડળી પાસે નાના પેક પશુ આહાર' },
            { en: 'Hygienic bottle milk delivery to nearby towns', hi: 'पास के कस्बे में बोतल पैक दूध डिलीवरी', gu: 'નજીકના શહેરમાં બોટલ પેક દૂધ ડિલિવરી' },
        ],
        salesChannels: [
            { en: 'Village dairy cooperative (mandali)', hi: 'ग्राम दुग्ध सहकारी समिति', gu: 'ગામની દૂધ સહકારી મંડળી' },
            { en: 'Direct household subscriptions (5 km)', hi: '5 किमी में घरेलू सप्लाई', gu: '5 કિમીમાં ઘરેલુ સપ્લાય' },
            { en: 'Tea stalls & sweet shops', hi: 'चाय और मिठाई दुकानें', gu: 'ચા અને મીઠાઈ દુકાનો' },
        ],
        localRisks: {
            supply: { en: 'Dry-season fodder price spikes squeeze margin.', hi: 'सूखे में चारा महंगा होने से मुनाफा घटता है।', gu: 'સૂકા મહિનામાં ચારાના ભાવ વધવાથી નફો ઘટે છે.' },
            seasonality: { en: 'Summer heat reduces milk yield.', hi: 'गर्मी में दूध उत्पादन कम होता है।', gu: 'ઉનાળામાં દૂધ ઉત્પાદન ઘટે છે.' },
            singleBuyer: { en: 'Keep cooperative backup instead of relying on one private buyer.', hi: 'सिर्फ एक निजी खरीदार पर निर्भर न रहें।', gu: 'ફક્ત એક ખાનગી ખરીદદાર પર નિર્ભર ન રહો.' },
        },
        swotHints: {
            strengths: [{ en: 'Daily cash flow and strong cooperative network in Anand.', hi: 'रोज़ाना नकद आय और आणंद का सहकारी नेटवर्क।', gu: 'રોજિંદી રોકડ આવક અને આણંદનું સહકારી નેટવર્ક.' }],
            weaknesses: [{ en: 'Perishable milk requires quick sales or cooling.', hi: 'दूध जल्द खराब होता है।', gu: 'દૂધ ઝડપથી બગડે છે.' }],
            opportunities: [{ en: 'Value-added paneer, curd & ghee lift margins.', hi: 'पनीर, दही व घी से अधिक कमाई।', gu: 'પનીર, દહીં અને ઘીથી વધુ કમાણી.' }],
            threats: [{ en: 'Cattle illness & fodder inflation.', hi: 'पशु बीमारी व चारा महंगाई।', gu: 'પશુ રોગ અને ચારાની મોંઘવારી.' }],
        },
        documents: [
            ...COMMON_DOCUMENTS,
            { id: 'livestock_insurance', title: { en: 'Vet Health Certificate & Cattle Insurance Quote', hi: 'पशु स्वास्थ्य प्रमाणपत्र व बीमा कोटेशन', gu: 'પશુ આરોગ્ય પ્રમાણપત્ર અને વીમા કોટેશન' }, description: { en: 'Usually needed for dairy loans.', hi: 'डेयरी लोन हेतु आवश्यक।', gu: 'ડેરી લોન માટે જરૂરી.' }, required: true, categorySpecific: 'dairy' },
            { id: 'fssai_basic', title: { en: 'Basic FSSAI (if selling paneer/ghee)', hi: 'बेसिक FSSAI (पनीर/घी हेतु)', gu: 'બેઝિક FSSAI (પનીર/ઘી માટે)' }, description: { en: 'Simple food registration.', hi: 'सरल खाद्य पंजीकरण।', gu: 'સરળ ખાદ્ય નોંધણી.' }, required: false, categorySpecific: 'dairy' },
        ],
    },
    retail: {
        id: 'retail',
        name: { en: 'Retail & Kirana Shop', hi: 'रिटेल और किराना दुकान', gu: 'રિટેલ અને કરિયાણાની દુકાન' },
        shortDesc: { en: 'Village general store, FMCG, stationery, or dry grocery retail.', hi: 'जनरल स्टोर, किराना, स्टेशनरी या सूखा अनाज दुकान।', gu: 'જનરલ સ્ટોર, કરિયાણું, સ્ટેશનરી અથવા સૂકા અનાજની દુકાન.' },
        typicalMinProjectCost: 70_000,
        typicalMaxStarterProjectCost: 300_000,
        costSplit: { fixedAssetsPct: 0.25, initialStockPct: 0.45, workingCapitalPct: 0.2, contingencyPct: 0.1 },
        monthlyRevenueMultiplier: 0.34,
        workingCapitalCycleDays: 30,
        defaultLeanSeasonRevenuePct: 50,
        leanSeasonLabel: { en: 'Post-sowing / monsoon lull (3 months)', hi: 'मानसून / बुआई के बाद मंदी (3 महीने)', gu: 'ચોમાસાની / વાવણી પછીની મંદી (3 મહિના)' },
        operatingCosts: [
            { id: 'stock_replenish', label: { en: 'Wholesale inventory purchase (COGS)', hi: 'थोक माल खरीद (COGS)', gu: 'જથ્થાબંધ માલ ખરીદી (COGS)' }, kind: 'variable_pct', revenueSharePct: 72, note: { en: 'Fast turnover keeps thin margins healthy.', hi: 'माल जल्दी बेचें।', gu: 'માલ ઝડપથી વેચો.' } },
            { id: 'rent_power', label: { en: 'Shop rent & electricity', hi: 'किराया और बिजली', gu: 'ભાડું અને વીજળી' }, kind: 'fixed', baseMonthlyAmount: 3_000, note: { en: 'Lower from own house.', hi: 'घर से चलाने पर कम खर्च।', gu: 'ઘરેથી ચલાવવાથી ઓછો ખર્ચ.' } },
            { id: 'transport_shrink', label: { en: 'Restock transport & wastage', hi: 'भाड़ा व टूट-फूट', gu: 'ભાડું અને બગાડ' }, kind: 'fixed', baseMonthlyAmount: 1_500, note: { en: 'Weekly town trips.', hi: 'साप्ताहिक थोक बाजार खर्च।', gu: 'સાપ્તાહિક બજાર ખર્ચ.' } },
        ],
        suggestedPriceRange: { en: 'MRP on packaged items; better margin on loose pulses, spices & stationery (confirm local bazaar rates).', hi: 'पैक्ड पर MRP; खुले अनाज/मसाले पर बेहतर मार्जिन।', gu: 'પેક્ડ પર MRP; છૂટક દાળ/મસાલા પર વધુ માર્જિન.' },
        underservedNiches: [
            { en: '₹5–₹20 sachets + loose pulses/oil refill counter', hi: '₹5–₹20 पैक व खुले अनाज रिफिल', gu: '₹5–₹20 પેક અને છૂટક અનાજ રિફિલ' },
            { en: 'WhatsApp evening doorstep delivery', hi: 'व्हाट्सएप शाम होम डिलीवरी', gu: 'વોટ્સએપ સાંજની હોમ ડિલિવરી' },
            { en: 'School stationery & bill-pay desk', hi: 'स्टेशनरी व बिल भुगतान केंद्र', gu: 'સ્ટેશનરી અને બિલ ચુકવણી કેન્દ્ર' },
        ],
        salesChannels: [
            { en: 'Walk-in village households', hi: 'गांव के नियमित ग्राहक', gu: 'ગામના નિયમિત ગ્રાહકો' },
            { en: 'WhatsApp monthly ration orders', hi: 'व्हाट्सएप मासिक ऑर्डर', gu: 'વોટ્સએપ માસિક ઓર્ડર' },
            { en: 'Festival bulk packs', hi: 'त्योहार के थोक पैक', gu: 'તહેવારના પેક' },
        ],
        localRisks: {
            supply: { en: 'Stock-outs push regulars to rival shops.', hi: 'माल खत्म होने से ग्राहक दूसरी दुकान जाते हैं।', gu: 'માલ ખૂટે તો ગ્રાહકો બીજી દુકાને જાય છે.' },
            seasonality: { en: 'Credit (udhaar) spikes before harvest.', hi: 'फसल से पहले उधारी बढ़ती है।', gu: 'લણણી પહેલાં ઉધારી વધે છે.' },
            singleBuyer: { en: 'Large unpaid credit from 1–2 families freezes cash.', hi: 'बड़ी उधारी से पूंजी फंस सकती है।', gu: 'મોટી ઉધારીથી મૂડી અટકી શકે છે.' },
        },
        swotHints: {
            strengths: [{ en: 'Steady daily household demand.', hi: 'रोज़मर्रा की पक्की मांग।', gu: 'રોજિંદી પાકી માંગ.' }],
            weaknesses: [{ en: 'Thin per-item margin & udhaar risk.', hi: 'कम मार्जिन और उधारी जोखिम।', gu: 'ઓછું માર્જિન અને ઉધારી જોખમ.' }],
            opportunities: [{ en: 'Add UPI QR, stationery or dairy counter.', hi: 'UPI QR व स्टेशनरी जोड़कर कमाई बढ़ाएं।', gu: 'UPI QR અને સ્ટેશનરી ઉમેરી કમાણી વધારો.' }],
            threats: [{ en: 'Town supermarkets & dense kirana clusters.', hi: 'बड़े स्टोर व पास-पास खुली दुकानें।', gu: 'મોટા સ્ટોર અને નજીકની દુકાનોની સ્પર્ધા.' }],
        },
        documents: [
            ...COMMON_DOCUMENTS,
            { id: 'shop_act', title: { en: 'Shop & Establishment Registration', hi: 'शॉप एक्ट / गुमास्ता पंजीकरण', gu: 'ગુમાસ્તા લાયસન્સ' }, description: { en: 'Local retail registration where applicable.', hi: 'स्थानीय दुकान पंजीकरण।', gu: 'સ્થાનિક દુકાન નોંધણી.' }, required: false, categorySpecific: 'retail' },
            { id: 'fssai_kirana', title: { en: 'Basic FSSAI Registration', hi: 'बेसिक FSSAI पंजीकरण', gu: 'બેઝિક FSSAI રજીસ્ટ્રેશન' }, description: { en: 'For packaged/loose food retail.', hi: 'खाद्य सामग्री बेचने हेतु।', gu: 'ખાદ્ય ચીજો વેચવા માટે.' }, required: true, categorySpecific: 'retail' },
        ],
    },
    textiles: {
        id: 'textiles',
        name: { en: 'Textiles, Tailoring & Apparel', hi: 'कपड़ा, सिलाई और परिधान', gu: 'કાપડ, સિલાઈ અને વસ્ત્રો' },
        shortDesc: { en: 'Tailoring boutique, blouse/dress stitching, uniforms, or cloth retail.', hi: 'सिलाई बुटीक, यूनिफॉर्म या कपड़ा दुकान।', gu: 'સિલાઈ બુટીક, યુનિફોર્મ અથવા કાપડ દુકાન.' },
        typicalMinProjectCost: 60_000,
        typicalMaxStarterProjectCost: 280_000,
        costSplit: { fixedAssetsPct: 0.45, initialStockPct: 0.28, workingCapitalPct: 0.17, contingencyPct: 0.1 },
        monthlyRevenueMultiplier: 0.26,
        workingCapitalCycleDays: 35,
        defaultLeanSeasonRevenuePct: 50,
        leanSeasonLabel: { en: 'Non-wedding / monsoon lull (3 months)', hi: 'गैर-त्योहार / बारिश मंदी (3 महीने)', gu: 'તહેવાર વગરનો / ચોમાસાનો સમય (3 મહિના)' },
        operatingCosts: [
            { id: 'fabric_trims', label: { en: 'Cloth, thread, lining & trims', hi: 'कपड़ा, धागा, अस्तर व बटन', gu: 'કાપડ, દોરો, અસ્તર અને સામગ્રી' }, kind: 'variable_pct', revenueSharePct: 45, note: { en: 'Lower for pure stitching.', hi: 'सिर्फ सिलाई में कम खर्च।', gu: 'ફક્ત સિલાઈમાં ઓછો ખર્ચ.' } },
            { id: 'rent_power_textile', label: { en: 'Rent, electricity & maintenance', hi: 'किराया, बिजली व मरम्मत', gu: 'ભાડું, વીજળી અને સમારકામ' }, kind: 'fixed', baseMonthlyAmount: 2_600, note: { en: 'Includes machine servicing.', hi: 'मशीन सर्विसिंग शामिल।', gu: 'મશીન સર્વિસિંગ સામેલ.' } },
            { id: 'helper_wage', label: { en: 'Part-time helper / finishing', hi: 'सहायक / फिनिशिंग खर्च', gu: 'મદદનીશ / ફિનિશિંગ ખર્ચ' }, kind: 'fixed', baseMonthlyAmount: 2_000, note: { en: 'Useful in peak orders.', hi: 'त्योहार ऑर्डर में सहायक।', gu: 'તહેવારના ઓર્ડરમાં ઉપયોગી.' } },
        ],
        suggestedPriceRange: { en: 'Clear tiered stitching rates + express alteration packs (verify local rates).', hi: 'सामान्य व डिजाइनर सिलाई की साफ दर रखें।', gu: 'સામાન્ય અને ડિઝાઈનર સિલાઈના સ્પષ્ટ દર રાખો.' },
        underservedNiches: [
            { en: 'School/college uniform batch stitching', hi: 'स्कूल-कॉलेज यूनिफॉर्म सिलाई ऑर्डर', gu: 'સ્કૂલ-કોલેજ યુનિફોર્મ સિલાઈ' },
            { en: '24-hour blouse & garment alteration', hi: '24 घंटे ब्लाउज व अल्टरेशन सेवा', gu: '24 કલાક બ્લાઉઝ અને ઓલ્ટરેશન' },
            { en: 'Cotton kurtis & festival ethnic bundles', hi: 'सूती कुर्ती व त्योहार पैक', gu: 'કોટન કુર્તી અને તહેવાર પેક' },
        ],
        salesChannels: [
            { en: 'Repeat village families', hi: 'गांव के नियमित परिवार', gu: 'ગામના નિયમિત પરિવારો' },
            { en: 'WhatsApp photo catalogue', hi: 'व्हाट्सएप कैटलॉग', gu: 'વોટ્સએપ કેટલોગ' },
            { en: 'School / SHG / boutique job-work', hi: 'स्कूल, SHG या बुटीक जॉब-वर्क', gu: 'સ્કૂલ, SHG કે બુટીક જોબ-વર્ક' },
        ],
        localRisks: {
            supply: { en: 'Wholesale fabric delays or shade/size mismatch.', hi: 'थोक कपड़ा देरी व साइज मिलान दिक्कत।', gu: 'જથ્થાબંધ કાપડ વિલંબ કે સાઈઝ તફાવત.' },
            seasonality: { en: 'Spikes in Navratri/Diwali/weddings, slow off-season.', hi: 'त्योहार में तेज, बाकी समय मंदी।', gu: 'તહેવારમાં વધુ, બાકી સમયે મંદી.' },
            singleBuyer: { en: 'Relying on one boutique leaves machines idle if orders stop.', hi: 'सिर्फ एक कॉन्ट्रैक्टर पर निर्भर रहना जोखिमपूर्ण।', gu: 'ફક્ત એક કોન્ટ્રાક્ટર પર નિર્ભર રહેવું જોખમી.' },
        },
        swotHints: {
            strengths: [{ en: 'Low fixed rent from home; skill-based margin.', hi: 'घर से कम खर्च व कौशल से अच्छा मार्जिन।', gu: 'ઘરેથી ઓછો ખર્ચ અને કૌશલ્યથી સારું માર્જિન.' }],
            weaknesses: [{ en: 'Tied to owner hours & festivals.', hi: 'कमाई समय व त्योहारों पर निर्भर।', gu: 'કમાણી સમય અને તહેવાર પર નિર્ભર.' }],
            opportunities: [{ en: 'Ahmedabad/Surat wholesale hubs nearby.', hi: 'अहमदाबाद/सूरत बाजार नजदीक।', gu: 'અમદાવાદ/સુરત બજાર નજીક.' }],
            threats: [{ en: 'Cheap online readymade clothing.', hi: 'सस्ते ऑनलाइन रेडीमेड कपड़े।', gu: 'સસ્તા ઓનલાઇન રેડીમેડ કપડાં.' }],
        },
        documents: [
            ...COMMON_DOCUMENTS,
            { id: 'skill_cert', title: { en: 'Tailoring / SHG Training Certificate', hi: 'सिलाई / SHG प्रशिक्षण प्रमाणपत्र', gu: 'સિલાઈ / SHG તાલીમ પ્રમાણપત્ર' }, description: { en: 'Optional, strengthens application.', hi: 'वैकल्पिक, आवेदन मजबूत करता है।', gu: 'વૈકલ્પિક, અરજી મજબૂત કરે છે.' }, required: false, categorySpecific: 'textiles' },
        ],
    },
};

export const CATEGORY_LIST: CategoryTemplate[] = [
    CATEGORY_TEMPLATES.dairy,
    CATEGORY_TEMPLATES.retail,
    CATEGORY_TEMPLATES.textiles,
];

