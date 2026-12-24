import type { DistrictDataSnapshot, SourcedValue } from '../types.ts';

const unavailable = <T,>(note: string, source = 'Not yet loaded in offline snapshot'): SourcedValue<T> => ({
    value: null,
    meta: { source, year: null, confidence: 'low', note },
});

const anandVillage = (id: string, name: string, population: number, catchmentRadiusKm: number) => ({
    id,
    name,
    blockId: 'anand',
    blockName: 'Anand',
    districtName: 'Anand',
    stateName: 'Gujarat',
    population: {
        value: population,
        unit: 'people',
        meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium' as const, coverage: 'village' as const, note: '2011 baseline; verify local growth.' },
    },
    households: unavailable<number>('Household count not bundled offline.', 'Census of India 2011 (village sheet pending)'),
    literacyRatePct: unavailable<number>('Village literacy extract not bundled offline.', 'Census of India 2011 (village sheet pending)'),
    catchmentRadiusKm,
    hasMilkSociety: unavailable<boolean>('Verify locally via Village Milk Cooperative.', 'Mission Antyodaya 2022–23 (extract pending)'),
    hasWeeklyMarket: unavailable<boolean>('Verify locally whether a weekly haat operates.', 'Mission Antyodaya 2022–23 (extract pending)'),
    hasBankBranch: unavailable<boolean>('Verify nearest bank branch.', 'Mission Antyodaya 2022–23 (extract pending)'),
    nearestMandiKm: unavailable<number>('Verify distance to Anand APMC yard.', 'Agmarknet / Local check'),
    osmMappedCompetitors: {
        dairy: unavailable<number>('Live Overpass query not bundled; please count nearby dairies locally.', 'OpenStreetMap (not queried live)'),
        retail: unavailable<number>('Rural kirana shops are under-mapped in OSM; please count locally.', 'OpenStreetMap (not queried live)'),
        textiles: unavailable<number>('Tailors and cloth shops are under-mapped in OSM; please count locally.', 'OpenStreetMap (not queried live)'),
    },
});

export const ANAND_DISTRICT_DATA: DistrictDataSnapshot = {
    districtName: 'Anand',
    stateName: 'Gujarat',
    snapshotDate: '2026-12-23',
    totalPopulation: {
        value: 2_092_745,
        unit: 'people',
        meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'district', note: '2011 baseline; current population is likely higher.' },
    },
    ruralPopulation: {
        value: 1_457_758,
        unit: 'people',
        meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'district', note: '~69.66% rural share (2011 baseline).' },
    },
    totalHouseholds: {
        value: 427_605,
        unit: 'households',
        meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'district' },
    },
    ruralHouseholds: {
        value: 297_658,
        unit: 'households',
        meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'district' },
    },
    ruralLiteracyPct: {
        value: 82.68,
        unit: '%',
        meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'district' },
    },
    overallLiteracyPct: {
        value: 84.37,
        unit: '%',
        meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'district' },
    },
    udyamRegisteredMsme: {
        value: null,
        unit: 'units',
        meta: {
            source: 'Udyam Registration Portal (MoMSME)',
            year: null,
            confidence: 'low',
            coverage: 'district',
            note: 'Historical reports cite ~28,900+ district MSMEs; live NIC-wise split for dairy/retail/textiles unavailable offline.',
        },
    },
    blocks: [
        { id: 'anand', name: 'Anand', totalPopulation: { value: 609_307, unit: 'people', meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'block' } }, villageCount: { value: 37, unit: 'villages', meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'block' } } },
        { id: 'borsad', name: 'Borsad', totalPopulation: { value: 379_650, unit: 'people', meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'block' } }, villageCount: { value: 64, unit: 'villages', meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'block' } } },
        { id: 'petlad', name: 'Petlad', totalPopulation: { value: 287_924, unit: 'people', meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'block' } }, villageCount: { value: 55, unit: 'villages', meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'block' } } },
        { id: 'khambhat', name: 'Khambhat', totalPopulation: { value: 285_679, unit: 'people', meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'block' } }, villageCount: { value: 57, unit: 'villages', meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'block' } } },
        { id: 'umreth', name: 'Umreth', totalPopulation: { value: 188_029, unit: 'people', meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'block' } }, villageCount: { value: 36, unit: 'villages', meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'block' } } },
        { id: 'anklav', name: 'Anklav', totalPopulation: { value: 147_108, unit: 'people', meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'block' } }, villageCount: { value: 32, unit: 'villages', meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'block' } } },
        { id: 'sojitra', name: 'Sojitra', totalPopulation: { value: 106_526, unit: 'people', meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'block' } }, villageCount: { value: 22, unit: 'villages', meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'block' } } },
        { id: 'tarapur', name: 'Tarapur', totalPopulation: { value: 88_522, unit: 'people', meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'block' } }, villageCount: { value: 42, unit: 'villages', meta: { source: 'Census of India 2011', year: 2011, confidence: 'medium', coverage: 'block' } } },
    ],
    villages: [
        anandVillage('samarkha', 'Samarkha', 22_712, 8),
        anandVillage('chikhodra', 'Chikhodra', 15_957, 7),
        anandVillage('sarsa', 'Sarsa', 14_582, 8),
        anandVillage('adas', 'Adas', 12_582, 7),
        anandVillage('vadod', 'Vadod', 11_996, 7),
        anandVillage('khambholaj', 'Khambholaj', 9_463, 6),
        anandVillage('mogar', 'Mogar', 9_028, 6),
        anandVillage('valasan', 'Valasan', 8_050, 6),
        anandVillage('navli', 'Navli', 6_750, 5),
        anandVillage('ode', 'Ode (Town / Municipality)', 23_250, 8),
    ],
    sourceCoverage: [
        { id: 'census_2011', name: 'Census of India 2011', coverageStatus: 'available', year: '2011', granularity: 'District, 8 Blocks, 10 Anand Taluka villages', confidence: 'medium', summary: 'Total population (20,92,745), rural share (69.66%), households (4,27,605), literacy (84.37% / 82.68% rural).', gaps: '2011 baseline (15 years old). Village household/literacy sheets for other 7 blocks pending extract.' },
        { id: 'mission_antyodaya', name: 'Mission Antyodaya', coverageStatus: 'partial', year: '2017–2023', granularity: 'Gram Panchayat / Village', confidence: 'medium', summary: 'Survey cycles covered Gujarat villages (2017–18, 2019, 2020, 2022–23).', gaps: 'Per-village CSV extract not bundled offline yet; verify locally.' },
        { id: 'udyam', name: 'Udyam Registration (MoMSME)', coverageStatus: 'partial', year: 'Dynamic', granularity: 'District-level (~28,900+ historical)', confidence: 'low', summary: 'Covers registered micro/small enterprises including retail/wholesale.', gaps: 'Live NIC-wise split unavailable offline; informal units uncounted.' },
        { id: 'agmarknet', name: 'Agmarknet (APMC Mandis)', coverageStatus: 'partial', year: 'Live / daily', granularity: 'Anand APMC & Veg Yard', confidence: 'high', summary: 'Tracks wholesale rates for grains, fodder ingredients (maize, bajra), cotton, and vegetables.', gaps: 'No kirana SKUs, finished garments, or live milk procurement rates offline.' },
        { id: 'osm', name: 'OpenStreetMap (OSM)', coverageStatus: 'gap', year: 'Live', granularity: 'Point / 5–10 km radius', confidence: 'low', summary: 'Well mapped around Anand town, Vidyanagar, and cooperative hubs.', gaps: 'Rural shops and tailors under-mapped; missing pins do NOT mean zero competitors.' },
    ],
};

