import type { BusinessCategoryId, LocalizedText } from '../data/types.ts';
import { calculateLoan, round2, type LoanCalculationResult } from './financialEngine.ts';

export type StartupScale = 'mini' | 'starter' | 'growth';
export type PremisesType = 'own_home' | 'rented';

export interface StartupCostItemTemplate {
  id: string;
  label: LocalizedText;
  bucket: 'assets' | 'stock' | 'setup';
  baseAmount: number;
}

export interface StartupCapitalInput {
  category: BusinessCategoryId;
  scale: StartupScale;
  premises: PremisesType;
  workingCapitalMonths: number; // 1–3
  contingencyPct: number; // 0–20
  availableMargin: number;
  customOverrides?: Record<string, number>;
}

export interface StartupCapitalBreakdown {
  items: Array<{ id: string; label: LocalizedText; bucket: 'assets' | 'stock' | 'setup'; amount: number }>;
  totalAssets: number;
  totalStock: number;
  totalSetup: number;
  monthlyWorkingCapitalEstimate: number;
  workingCapitalReserve: number;
  subtotalBeforeContingency: number;
  contingencyAmount: number;
  totalStartupRequired: number;
  loanFit: LoanCalculationResult;
  cashGapVsAvailable: number; // > 0 means user needs more own cash than currently available
}

const SCALE_MULT: Record<StartupScale, number> = {
  mini: 0.75,
  starter: 1.0,
  growth: 1.6,
};

const STARTUP_ITEMS: Record<BusinessCategoryId, StartupCostItemTemplate[]> = {
  dairy: [
    { id: 'cattle_or_chiller', label: { en: 'Milch animal(s) / dairy unit', hi: 'दुधारू पशु / डेयरी उपकरण', gu: 'દુધાળા પશુ / ડેરી સાધનો' }, bucket: 'assets', baseAmount: 65_000 },
    { id: 'shed_fitout', label: { en: 'Shed flooring, trough & cans', hi: 'शेड, नांद और दूध केन', gu: 'શેડ, ગમાણ અને દૂધ કેન' }, bucket: 'assets', baseAmount: 14_000 },
    { id: 'initial_fodder', label: { en: 'Initial dry fodder & cattle feed', hi: 'शुरुआती सूखा चारा व आहार', gu: 'શરૂઆતનો સૂકો ચારો અને આહાર' }, bucket: 'stock', baseAmount: 12_000 },
    { id: 'vet_insurance', label: { en: 'Cattle insurance, tagging & FSSAI', hi: 'पशु बीमा, टैगिंग व रजिस्ट्रेशन', gu: 'પશુ વીમો, ટેગિંગ અને નોંધણી' }, bucket: 'setup', baseAmount: 4_500 },
  ],
  retail: [
    { id: 'racks_counter', label: { en: 'Shelves, counter & weighing scale', hi: 'रैक, काउंटर और तराजू', gu: 'રેક, કાઉન્ટર અને વજનકાંટો' }, bucket: 'assets', baseAmount: 22_000 },
    { id: 'board_qr_setup', label: { en: 'Shop board, lighting & UPI setup', hi: 'बोर्ड, लाइटिंग और UPI सेटअप', gu: 'બોર્ડ, લાઈટિંગ અને UPI સેટઅપ' }, bucket: 'assets', baseAmount: 6_000 },
    { id: 'opening_inventory', label: { en: 'Opening kirana / retail inventory', hi: 'शुरुआती किराना/रिटेल स्टॉक', gu: 'શરૂઆતનો કરિયાણા/રિટેલ સ્ટોક' }, bucket: 'stock', baseAmount: 48_000 },
    { id: 'licenses_setup', label: { en: 'Basic FSSAI, Udyam & deposit', hi: 'FSSAI, उद्यम व रजिस्ट्रेशन', gu: 'FSSAI, ઉદ્યમ અને નોંધણી' }, bucket: 'setup', baseAmount: 4_000 },
  ],
  textiles: [
    { id: 'sewing_machines', label: { en: 'Sewing / overlock machine(s)', hi: 'सिलाई / ओवरलॉक मशीन', gu: 'સિલાઈ / ઓવરલોક મશીન' }, bucket: 'assets', baseAmount: 32_000 },
    { id: 'table_iron_tools', label: { en: 'Cutting table, steam iron & racks', hi: 'कटिंग टेबल, प्रेस और रैक', gu: 'કટિંગ ટેબલ, પ્રેસ અને રેક' }, bucket: 'assets', baseAmount: 10_000 },
    { id: 'opening_fabric', label: { en: 'Initial fabrics, threads & trims', hi: 'शुरुआती कपड़ा, धागा व सामान', gu: 'શરૂઆતનું કાપડ, દોરો અને સામગ્રી' }, bucket: 'stock', baseAmount: 26_000 },
    { id: 'branding_setup', label: { en: 'Shop board, samples & setup', hi: 'बोर्ड, सैंपल व सेटअप', gu: 'બોર્ડ, સેમ્પલ અને સેટઅપ' }, bucket: 'setup', baseAmount: 4_000 },
  ],
};

const BASE_MONTHLY_WORKING_CAPITAL: Record<BusinessCategoryId, number> = {
  dairy: 9_000,
  retail: 10_000,
  textiles: 8_000,
};

export function getDefaultStartupItems(category: BusinessCategoryId): StartupCostItemTemplate[] {
  return STARTUP_ITEMS[category];
}

export function calculateStartupCapital(input: StartupCapitalInput): StartupCapitalBreakdown {
  const mult = SCALE_MULT[input.scale];
  const rawItems = STARTUP_ITEMS[input.category];

  const items = rawItems.map((tpl) => {
    const override = input.customOverrides?.[tpl.id];
    const scaledDefault = Math.round((tpl.baseAmount * mult) / 500) * 500;
    return {
      id: tpl.id,
      label: tpl.label,
      bucket: tpl.bucket,
      amount: override !== undefined && Number.isFinite(override) && override >= 0 ? round2(override) : scaledDefault,
    };
  });

  if (input.premises === 'rented') {
    const deposit = Math.round((12_000 * mult) / 1000) * 1000;
    items.push({
      id: 'rent_deposit',
      label: { en: 'Shop rent advance / deposit', hi: 'दुकान किराया एडवांस / डिपॉजिट', gu: 'દુકાન ભાડું એડવાન્સ / ડિપોઝિટ' },
      bucket: 'setup',
      amount: deposit,
    });
  }

  const totalAssets = round2(items.filter((i) => i.bucket === 'assets').reduce((s, i) => s + i.amount, 0));
  const totalStock = round2(items.filter((i) => i.bucket === 'stock').reduce((s, i) => s + i.amount, 0));
  const totalSetup = round2(items.filter((i) => i.bucket === 'setup').reduce((s, i) => s + i.amount, 0));

  const rentAddon = input.premises === 'rented' ? 2_500 * mult : 0;
  const monthlyWorkingCapitalEstimate = round2(
    BASE_MONTHLY_WORKING_CAPITAL[input.category] * mult + rentAddon,
  );
  const clampedMonths = Math.max(1, Math.min(3, input.workingCapitalMonths));
  const workingCapitalReserve = round2(monthlyWorkingCapitalEstimate * clampedMonths);

  const subtotalBeforeContingency = round2(totalAssets + totalStock + totalSetup + workingCapitalReserve);
  const contingencyPct = Math.max(0, Math.min(20, input.contingencyPct));
  const contingencyAmount = round2(subtotalBeforeContingency * (contingencyPct / 100));
  const totalStartupRequired = round2(subtotalBeforeContingency + contingencyAmount);

  const loanFit = calculateLoan(Math.max(1, input.availableMargin), {
    targetProjectCost: totalStartupRequired,
  });

  const cashGapVsAvailable = round2(Math.max(0, loanFit.requiredUserContribution - input.availableMargin));

  return {
    items,
    totalAssets,
    totalStock,
    totalSetup,
    monthlyWorkingCapitalEstimate,
    workingCapitalReserve,
    subtotalBeforeContingency,
    contingencyAmount,
    totalStartupRequired,
    loanFit,
    cashGapVsAvailable,
  };
}
