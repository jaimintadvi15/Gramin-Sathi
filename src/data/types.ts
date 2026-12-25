export type Language = 'gu' | 'hi' | 'en';

export type BusinessCategoryId = 'dairy' | 'retail' | 'textiles';

export type ExperienceLevel = 'beginner' | 'some' | 'experienced';

export type Confidence = 'high' | 'medium' | 'low';

export interface SourceMeta {
    source: string;
    year: number | null;
    confidence: Confidence;
    coverage?: 'village' | 'block' | 'district' | 'state' | 'user' | 'model_assumption';
    note?: string;
}

export interface SourcedValue<T> {
    value: T | null;
    unit?: string;
    meta: SourceMeta;
}

export interface VillageRecord {
    id: string;
    name: string;
    blockId: string;
    blockName: string;
    districtName: string;
    stateName: string;
    population: SourcedValue<number>;
    households: SourcedValue<number>;
    literacyRatePct: SourcedValue<number>;
    catchmentRadiusKm: number;
    hasMilkSociety: SourcedValue<boolean>;
    hasWeeklyMarket: SourcedValue<boolean>;
    hasBankBranch: SourcedValue<boolean>;
    nearestMandiKm: SourcedValue<number>;
    osmMappedCompetitors: Record<BusinessCategoryId, SourcedValue<number>>;
}

export interface BlockRecord {
    id: string;
    name: string;
    totalPopulation: SourcedValue<number>;
    villageCount: SourcedValue<number>;
}

export interface SourceCoverageItem {
    id: 'census_2011' | 'mission_antyodaya' | 'udyam' | 'agmarknet' | 'osm';
    name: string;
    coverageStatus: 'available' | 'partial' | 'gap';
    year: string;
    granularity: string;
    confidence: Confidence;
    summary: string;
    gaps: string;
}

export interface DistrictDataSnapshot {
    districtName: string;
    stateName: string;
    snapshotDate: string;
    totalPopulation: SourcedValue<number>;
    ruralPopulation: SourcedValue<number>;
    totalHouseholds: SourcedValue<number>;
    ruralHouseholds: SourcedValue<number>;
    ruralLiteracyPct: SourcedValue<number>;
    overallLiteracyPct: SourcedValue<number>;
    udyamRegisteredMsme: SourcedValue<number>;
    blocks: BlockRecord[];
    villages: VillageRecord[];
    sourceCoverage: SourceCoverageItem[];
}

export interface LocalizedText {
    en: string;
    hi: string;
    gu: string;
}

export interface DocumentItem {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
    required: boolean;
    categorySpecific?: BusinessCategoryId;
}

export interface OperatingCostLine {
    id: string;
    label: LocalizedText;
    kind: 'fixed' | 'variable_pct';
    baseMonthlyAmount?: number;
    revenueSharePct?: number;
    note: LocalizedText;
}

export interface CategoryTemplate {
    id: BusinessCategoryId;
    name: LocalizedText;
    shortDesc: LocalizedText;
    typicalMinProjectCost: number;
    typicalMaxStarterProjectCost: number;
    costSplit: {
        fixedAssetsPct: number;
        initialStockPct: number;
        workingCapitalPct: number;
        contingencyPct: number;
    };
    monthlyRevenueMultiplier: number;
    workingCapitalCycleDays: number;
    defaultLeanSeasonRevenuePct: number;
    leanSeasonLabel: LocalizedText;
    operatingCosts: OperatingCostLine[];
    suggestedPriceRange: LocalizedText;
    underservedNiches: LocalizedText[];
    salesChannels: LocalizedText[];
    localRisks: {
        supply: LocalizedText;
        seasonality: LocalizedText;
        singleBuyer: LocalizedText;
    };
    swotHints: {
        strengths: LocalizedText[];
        weaknesses: LocalizedText[];
        opportunities: LocalizedText[];
        threats: LocalizedText[];
    };
    documents: DocumentItem[];
}

export interface LocalVerificationInput {
    skipped: boolean;
    nearbyCompetitors: number | null;
    hasRegularSupplier: boolean | null;
    hasConfirmedBuyer: boolean | null;
    leanMonthsCount: number | null;
    notes: string;
    verifiedAt: string | null;
}

export interface UserInputs {
    language: Language;
    blockId: string;
    villageId: string;
    customVillageName: string;
    marginMoney: number;
    category: BusinessCategoryId;
    categoryPreset?: string;
    customBusinessName?: string;
    skills: string;
    experience: ExperienceLevel;
}

export type MoratoriumInterestMode = 'pay_as_due' | 'capitalize';

export interface RealNumbersInput {
    enabled: boolean;
    unitPrice: number | null;
    dailyUnits: number | null;
    daysOpenPerMonth: number | null;
    monthlySalesOverride: number | null;
    monthlyVariableCostOverride: number | null;
    monthlyFixedCostOverride: number | null;
}

export interface AdvisoryNarrative {
    source: 'gemini' | 'deterministic_fallback';
    language: Language;
    summaryHeadline: string;
    viabilityExplanation: string;
    sizingExplanation: string;
    repaymentExplanation: string;
    nicheHighlights: string[];
    actionSteps: string[];
    disclaimer: string;
}

