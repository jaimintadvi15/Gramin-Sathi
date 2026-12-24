import { type LoanCalculationResult, round2 } from './financialEngine.ts';
import type { OperatingEconomics, ProjectCostBreakdown } from './unitEconomics.ts';

export interface BalanceSheetLine {
  id: string;
  amount: number;
}

export interface BalanceSheetSnapshot {
  assets: {
    fixedAssets: number;
    openingOrClosingStock: number;
    cashInHand: number;
    totalAssets: number;
  };
  liabilitiesAndEquity: {
    remainingBankLoan: number;
    ownerOwnMoney: number;
    retainedProfit: number;
    totalLiabilitiesAndEquity: number;
  };
  isBalanced: boolean;
  difference: number;
}

export interface BusinessBalanceSheet {
  opening: BalanceSheetSnapshot;
  year1Projected: BalanceSheetSnapshot;
  year1Summary: {
    annualSales: number;
    annualCosts: number;
    annualOperatingProfit: number;
    year1InterestPaid: number;
    year1PrincipalRepaid: number;
    year1Depreciation: number;
    year1NetProfit: number;
  };
  depreciationRatePct: number;
}

const DEFAULT_DEPRECIATION_RATE = 0.10; // 10% simple yearly depreciation on equipment/assets (assumption)

function checkBalance(
  fixedAssets: number,
  stock: number,
  cash: number,
  bankLoan: number,
  ownerMoney: number,
  retainedProfit: number,
): BalanceSheetSnapshot {
  const f = round2(fixedAssets);
  const s = round2(stock);
  const c = round2(cash);
  const totalAssets = round2(f + s + c);

  const l = round2(bankLoan);
  const o = round2(ownerMoney);
  const r = round2(retainedProfit);
  const totalLiabilitiesAndEquity = round2(l + o + r);
  const difference = round2(totalAssets - totalLiabilitiesAndEquity);

  return {
    assets: {
      fixedAssets: f,
      openingOrClosingStock: s,
      cashInHand: c,
      totalAssets,
    },
    liabilitiesAndEquity: {
      remainingBankLoan: l,
      ownerOwnMoney: o,
      retainedProfit: r,
      totalLiabilitiesAndEquity,
    },
    isBalanced: Math.abs(difference) < 0.01,
    difference,
  };
}

/**
 * Generates mathematically balanced Day-1 (Opening) and Year-1 Projected
 * Balance Sheets strictly in deterministic TypeScript code (zero LLM math).
 *
 * Accounting identity guaranteed on both snapshots:
 *   Total Assets = Remaining Bank Loan + Owner's Own Money + Retained Profit
 */
export function generateBalanceSheet(
  loan: LoanCalculationResult,
  breakdown: ProjectCostBreakdown,
  economics: OperatingEconomics,
  depreciationRatePct = 10,
): BusinessBalanceSheet {
  const depRate = Math.max(0, Math.min(30, depreciationRatePct)) / 100;

  // --- Opening (Day 1) Balance Sheet ---
  const openFixed = round2(breakdown.fixedAssets);
  const openStock = round2(breakdown.initialStock);
  // Combine working capital + contingency as starting cash reserve
  const openCash = round2(breakdown.workingCapital + breakdown.contingency);
  const openLoan = loan.status === 'ELIGIBLE' ? round2(loan.loanAmount) : 0;
  const openOwner = round2(breakdown.totalProjectCost - openLoan);

  const opening = checkBalance(openFixed, openStock, openCash, openLoan, openOwner, 0);

  // --- Year-1 End (Projected) Balance Sheet ---
  const year1Rows = loan.schedule.slice(0, 4); // first 4 quarters = Year 1
  const year1InterestPaid = round2(year1Rows.reduce((sum, row) => sum + row.interest, 0));
  const year1PrincipalRepaid = round2(year1Rows.reduce((sum, row) => sum + row.principal, 0));
  const remainingLoanAfterY1 =
    loan.status === 'ELIGIBLE' && year1Rows.length > 0
      ? round2(year1Rows[year1Rows.length - 1].closingBalance)
      : openLoan;

  // Capitalized moratorium interest increases loan liability without cash outflow
  const capitalizedInterest =
    loan.moratoriumMode === 'capitalize'
      ? round2(year1Rows.filter((r) => r.phase === 'moratorium').reduce((s, r) => s + r.interest, 0))
      : 0;
  const cashInterestPaid = round2(year1InterestPaid - capitalizedInterest);

  const annualSales = round2(economics.estimatedQuarterlyRevenue * 4);
  const annualCosts = round2(economics.quarterlyTotalOpex * 4);
  const annualOperatingProfit = round2(annualSales - annualCosts);
  const year1Depreciation = round2(openFixed * depRate);
  const year1NetProfit = round2(annualOperatingProfit - year1InterestPaid - year1Depreciation);

  // Cash flow bridge keeps Assets = Liabilities + Equity exact:
  //   Ending Cash = Opening Cash + Operating Profit - Cash Interest Paid - Principal Repaid
  const closingFixed = round2(openFixed - year1Depreciation);
  const closingStock = openStock; // steady-state stock assumption
  const closingCash = round2(openCash + annualOperatingProfit - cashInterestPaid - year1PrincipalRepaid);

  const year1Projected = checkBalance(
    closingFixed,
    closingStock,
    closingCash,
    remainingLoanAfterY1,
    openOwner,
    year1NetProfit,
  );

  return {
    opening,
    year1Projected,
    year1Summary: {
      annualSales,
      annualCosts,
      annualOperatingProfit,
      year1InterestPaid,
      year1PrincipalRepaid,
      year1Depreciation,
      year1NetProfit,
    },
    depreciationRatePct: depRate * 100 || DEFAULT_DEPRECIATION_RATE * 100,
  };
}
