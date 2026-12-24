import { CheckCircle2, CheckSquare, Download, Printer, Square } from 'lucide-react';
import type { CategoryTemplate, Language } from '../data/types.ts';
import type { LoanCalculationResult } from '../domain/financialEngine.ts';
import type { StressTestReport } from '../domain/stressTest.ts';
import type { VerdictResult } from '../domain/verdictEngine.ts';
import type { BusinessBalanceSheet } from '../domain/balanceSheet.ts';
import { pickText, type UiStrings } from '../i18n/index.ts';
import { SIMPLE_FINANCE_TERMS, type SimpleFinanceTerms } from '../i18n/simpleTerms.ts';
import { ReadAloudButton } from '../components/VoiceButton.tsx';
import { downloadCsv, formatInr, formatInrExact } from '../utils/format.ts';

function BalanceSheetCard({
  title,
  snapshot,
  labels,
  showRetainedProfit,
}: {
  title: string;
  snapshot: BusinessBalanceSheet['opening'];
  labels: SimpleFinanceTerms;
  showRetainedProfit: boolean;
}) {
  return (
    <div className="print-break-inside-avoid rounded-xl border border-stone-200 bg-white p-3">
      <div className="mb-2 flex items-center justify-between gap-2 border-b border-stone-100 pb-1.5">
        <span className="text-xs font-extrabold text-stone-900">{title}</span>
        {snapshot.isBalanced && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
            <CheckCircle2 className="h-3 w-3" />
            <span>{labels.bsBalancedOk}</span>
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
        {/* Assets Column */}
        <div className="rounded-lg bg-stone-50 p-2.5">
          <div className="mb-1.5 text-[11px] font-extrabold uppercase tracking-wide text-stone-600">
            {labels.bsAssetsHeading}
          </div>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-stone-700">{labels.bsFixedAssets}</span>
              <strong>{formatInrExact(snapshot.assets.fixedAssets)}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-700">{labels.bsStockGoods}</span>
              <strong>{formatInrExact(snapshot.assets.openingOrClosingStock)}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-700">{labels.bsCashInHand}</span>
              <strong>{formatInrExact(snapshot.assets.cashInHand)}</strong>
            </div>
            <div className="mt-1.5 flex justify-between border-t border-stone-300 pt-1.5 font-extrabold text-stone-900">
              <span>{labels.bsTotalAssets}</span>
              <span>{formatInrExact(snapshot.assets.totalAssets)}</span>
            </div>
          </div>
        </div>

        {/* Liabilities & Own Money Column */}
        <div className="rounded-lg bg-emerald-50/50 p-2.5">
          <div className="mb-1.5 text-[11px] font-extrabold uppercase tracking-wide text-emerald-900">
            {labels.bsSourcesHeading}
          </div>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-stone-700">{labels.bsBankLoanOwed}</span>
              <strong>{formatInrExact(snapshot.liabilitiesAndEquity.remainingBankLoan)}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-700">{labels.bsYourOwnMoney}</span>
              <strong>{formatInrExact(snapshot.liabilitiesAndEquity.ownerOwnMoney)}</strong>
            </div>
            {showRetainedProfit && (
              <div className="flex justify-between">
                <span className="text-stone-700">{labels.bsSavedProfit}</span>
                <strong>{formatInrExact(snapshot.liabilitiesAndEquity.retainedProfit)}</strong>
              </div>
            )}
            <div className="mt-1.5 flex justify-between border-t border-emerald-300 pt-1.5 font-extrabold text-emerald-950">
              <span>{labels.bsTotalSources}</span>
              <span>{formatInrExact(snapshot.liabilitiesAndEquity.totalLiabilitiesAndEquity)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SummaryExportScreen({
  language,
  strings,
  villageName,
  blockName,
  districtName,
  applicantName,
  onChangeApplicantName,
  template,
  loan,
  stress,
  verdict,
  balanceSheet,
  checkedDocIds,
  onToggleDoc,
}: {
  language: Language;
  strings: UiStrings;
  villageName: string;
  blockName: string;
  districtName: string;
  applicantName: string;
  onChangeApplicantName: (name: string) => void;
  template: CategoryTemplate;
  loan: LoanCalculationResult;
  stress: StressTestReport;
  verdict: VerdictResult;
  balanceSheet: BusinessBalanceSheet;
  checkedDocIds: string[];
  onToggleDoc: (docId: string) => void;
}) {
  const t = SIMPLE_FINANCE_TERMS[language];

  const handleScheduleCsv = () => {
    const header = ['Quarter', 'Months', 'Phase', 'OpeningBalance', 'Interest', 'Principal', 'Payment', 'ClosingBalance'];
    const rows = loan.schedule.map((r) => [
      `Q${r.quarter}`,
      r.monthRange,
      r.phase,
      r.openingBalance,
      r.interest,
      r.principal,
      r.payment,
      r.closingBalance,
    ]);
    downloadCsv(`graminsathi-${template.id}-emi-calendar.csv`, [header, ...rows]);
  };

  const handleBalanceSheetCsv = () => {
    const rows: Array<Array<string | number>> = [
      ['Section', 'Line Item', 'Day 1 Opening (INR)', 'Year 1 Projected (INR)'],
      ['Assets', 'Equipment / Shed / Animals', balanceSheet.opening.assets.fixedAssets, balanceSheet.year1Projected.assets.fixedAssets],
      ['Assets', 'Opening Stock / Feed / Cloth', balanceSheet.opening.assets.openingOrClosingStock, balanceSheet.year1Projected.assets.openingOrClosingStock],
      ['Assets', 'Cash in Hand', balanceSheet.opening.assets.cashInHand, balanceSheet.year1Projected.assets.cashInHand],
      ['Assets', 'Total Assets', balanceSheet.opening.assets.totalAssets, balanceSheet.year1Projected.assets.totalAssets],
      ['Loan & Own Money', 'Bank Loan Remaining', balanceSheet.opening.liabilitiesAndEquity.remainingBankLoan, balanceSheet.year1Projected.liabilitiesAndEquity.remainingBankLoan],
      ['Loan & Own Money', 'Owner Own Money (Capital)', balanceSheet.opening.liabilitiesAndEquity.ownerOwnMoney, balanceSheet.year1Projected.liabilitiesAndEquity.ownerOwnMoney],
      ['Loan & Own Money', 'Year-1 Profit Kept', balanceSheet.opening.liabilitiesAndEquity.retainedProfit, balanceSheet.year1Projected.liabilitiesAndEquity.retainedProfit],
      ['Loan & Own Money', 'Total Loan + Own Money', balanceSheet.opening.liabilitiesAndEquity.totalLiabilitiesAndEquity, balanceSheet.year1Projected.liabilitiesAndEquity.totalLiabilitiesAndEquity],
    ];
    downloadCsv(`graminsathi-${template.id}-balance-sheet.csv`, rows);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-4 pb-24 lg:max-w-5xl lg:px-6 lg:py-6 lg:pb-12">
      <div className="no-print flex items-center justify-between gap-2">
        <h2 className="text-lg font-extrabold text-stone-900">{t.bsTitle}</h2>
        <ReadAloudButton
          text={`${t.bsTitle}. ${t.ownMoney}: ${formatInr(loan.requiredUserContribution)}. ${t.bankLoan}: ${formatInr(loan.loanAmount)}. ${t.emiEvery3Months}: ${formatInr(Math.round(loan.quarterlyInstalment))}.`}
          language={language}
          labelListen={strings.listenBtn}
          labelStop={strings.stopListenBtn}
        />
      </div>

      {/* Controls — hidden when printing to PDF */}
      <div className="no-print grid grid-cols-1 gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <label className="block text-xs font-semibold text-stone-700" htmlFor="applicant-name">
            {strings.applicantNameLabel}
          </label>
          <input
            id="applicant-name"
            type="text"
            value={applicantName}
            onChange={(e) => onChangeApplicantName(e.target.value)}
            placeholder={strings.applicantNamePlaceholder}
            className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
          />
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:col-span-7">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800"
          >
            <Printer className="h-4 w-4" />
            <span>{t.bsDownloadPdf}</span>
          </button>
          <button
            type="button"
            onClick={handleBalanceSheetCsv}
            className="flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t.bsDownloadCsv}</span>
          </button>
          <button
            type="button"
            disabled={loan.schedule.length === 0}
            onClick={handleScheduleCsv}
            className="flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-xs font-semibold text-stone-800 hover:bg-stone-50 disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t.bsLoanScheduleCsv}</span>
          </button>
        </div>
        <p className="text-[11px] text-stone-500 lg:col-span-12">{t.bsPdfTip}</p>
      </div>

      {/* Printable A4 PDF Sheet */}
      <article className="print-sheet space-y-4 rounded-2xl border border-stone-300 bg-white p-5 shadow-sm">
        <header className="flex flex-wrap items-start justify-between gap-2 border-b-2 border-emerald-700 pb-3">
          <div>
            <div className="text-lg font-extrabold text-emerald-900">GraminSaathi — Balance Sheet & Loan Summary</div>
            <div className="text-xs text-stone-700">
              {applicantName ? <strong>{applicantName} • </strong> : null}
              {villageName}, {blockName}, {districtName}
            </div>
            <div className="mt-0.5 text-xs font-semibold text-stone-800">
              {pickText(template.name, language)} • {loan.scheme?.name ?? t.bsOver50L} • Verdict: {verdict.verdict}
            </div>
          </div>
          <div className="text-right text-[11px] text-stone-500">
            <div>Date: {new Date().toISOString().slice(0, 10)}</div>
            <div>{t.saveEveryMonth}: ~{formatInr(Math.round(loan.quarterlyInstalment / 3))}</div>
          </div>
        </header>

        {/* Simple Top Summary Strip */}
        <section className="print-break-inside-avoid grid grid-cols-2 gap-2 sm:grid-cols-4 text-xs">
          <div className="rounded-lg bg-stone-50 p-2.5"><div className="text-stone-500">{t.ownMoney}</div><strong className="text-sm">{formatInr(loan.requiredUserContribution)}</strong></div>
          <div className="rounded-lg bg-emerald-50 p-2.5"><div className="text-emerald-800">{t.bankLoan}</div><strong className="text-sm text-emerald-900">{formatInr(loan.loanAmount)}</strong></div>
          <div className="rounded-lg bg-amber-50 p-2.5"><div className="text-amber-800">{t.emiEvery3Months}</div><strong className="text-sm text-amber-950">{formatInrExact(loan.quarterlyInstalment)}</strong></div>
          <div className="rounded-lg bg-stone-50 p-2.5"><div className="text-stone-500">{strings.reserveLabel}</div><strong className="text-sm">{formatInr(stress.recommendedCashReserve)}</strong></div>
        </section>

        {/* Day-1 Opening Balance Sheet */}
        <BalanceSheetCard
          title={t.bsOpenDay1}
          snapshot={balanceSheet.opening}
          labels={t}
          showRetainedProfit={false}
        />

        {/* Year-1 Projected Balance Sheet */}
        <BalanceSheetCard
          title={t.bsYear1End}
          snapshot={balanceSheet.year1Projected}
          labels={t}
          showRetainedProfit={true}
        />

        {/* Simple Year-1 Profit Summary */}
        <section className="print-break-inside-avoid rounded-xl border border-stone-200 bg-stone-50 p-3 text-xs">
          <h3 className="mb-2 text-xs font-extrabold text-stone-900">{t.bsYear1ProfitTitle}</h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
            <div className="flex justify-between"><span>{t.bsTotalSales}</span><strong>{formatInr(balanceSheet.year1Summary.annualSales)}</strong></div>
            <div className="flex justify-between"><span>{t.bsTotalExpenses}</span><strong>{formatInr(balanceSheet.year1Summary.annualCosts)}</strong></div>
            <div className="flex justify-between"><span>{t.bsLoanInterest}</span><strong>{formatInr(balanceSheet.year1Summary.year1InterestPaid)}</strong></div>
            <div className="flex justify-between"><span>{t.bsWearTear}</span><strong>{formatInr(balanceSheet.year1Summary.year1Depreciation)}</strong></div>
            <div className="flex justify-between sm:col-span-2 font-extrabold text-emerald-900">
              <span>{t.bsNetProfit}</span>
              <span>{formatInr(balanceSheet.year1Summary.year1NetProfit)}</span>
            </div>
          </div>
        </section>

        {/* Tickable Document Checklist */}
        <section className="print-break-inside-avoid">
          <h3 className="text-sm font-bold text-stone-900">{strings.checklistTitle}</h3>
          <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {template.documents.map((doc) => {
              const checked = checkedDocIds.includes(doc.id);
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => onToggleDoc(doc.id)}
                  className="flex w-full items-start gap-2 rounded-lg border border-stone-200 p-2 text-left text-xs"
                >
                  {checked ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-stone-400" />
                  )}
                  <div className="flex-1">
                    <div className="font-bold text-stone-900">
                      <span className={checked ? 'line-through text-stone-500' : ''}>
                        {pickText(doc.title, language)}
                      </span>
                    </div>
                    <p className="text-[10px] text-stone-600">{pickText(doc.description, language)}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <footer className="border-t border-stone-200 pt-2 text-[10px] text-stone-500">
          {strings.disclaimerNote}
        </footer>
      </article>
    </div>
  );
}

