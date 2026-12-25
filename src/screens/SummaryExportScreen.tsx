import {
  BalanceSheetIcon,
  CheckSquareIcon,
  DownloadIcon,
  PrinterIcon,
  SquareIcon,
} from '../components/icons/index.ts';
import type { CategoryTemplate, Language } from '../data/types.ts';
import type { LoanCalculationResult } from '../domain/financialEngine.ts';
import type { StressTestReport } from '../domain/stressTest.ts';
import type { VerdictResult } from '../domain/verdictEngine.ts';
import type { BusinessBalanceSheet } from '../domain/balanceSheet.ts';
import { pickText, type UiStrings } from '../i18n/index.ts';
import { SIMPLE_FINANCE_TERMS, type SimpleFinanceTerms } from '../i18n/simpleTerms.ts';
import { ReadAloudButton } from '../components/VoiceButton.tsx';
import { downloadCsv, formatInr, formatInrExact } from '../utils/format.ts';

function BalanceSheetSection({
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
    <div className="print-break-inside-avoid">
      <div className="mb-2 flex items-baseline justify-between border-b border-[#D4D4CA] pb-1.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#26332D]">{title}</h3>
        {snapshot.isBalanced && (
          <span className="rounded-full bg-[#E8F0E9] px-2 py-0.5 text-[10px] font-semibold text-[#174C3C]">
            ✓ {labels.bsBalancedOk}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 text-xs tabular-nums">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-[#E5E5DE] bg-[#F2EFE6]/70 text-left text-[10px] uppercase tracking-wider text-[#505B55]">
              <th className="px-2 py-1.5 font-semibold">{labels.bsAssetsHeading}</th>
              <th className="px-2 py-1.5 text-right font-semibold">₹</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5DE]">
            <tr>
              <td className="px-2 py-1.5 text-[#505B55]">{labels.bsFixedAssets}</td>
              <td className="px-2 py-1.5 text-right text-[#26332D]">{formatInrExact(snapshot.assets.fixedAssets)}</td>
            </tr>
            <tr>
              <td className="px-2 py-1.5 text-[#505B55]">{labels.bsStockGoods}</td>
              <td className="px-2 py-1.5 text-right text-[#26332D]">{formatInrExact(snapshot.assets.openingOrClosingStock)}</td>
            </tr>
            <tr>
              <td className="px-2 py-1.5 text-[#505B55]">{labels.bsCashInHand}</td>
              <td className="px-2 py-1.5 text-right text-[#26332D]">{formatInrExact(snapshot.assets.cashInHand)}</td>
            </tr>
            <tr className="border-t border-[#D4D4CA] bg-[#F2F6F1] font-bold text-[#26332D]">
              <td className="px-2 py-2">{labels.bsTotalAssets}</td>
              <td className="px-2 py-2 text-right">{formatInrExact(snapshot.assets.totalAssets)}</td>
            </tr>
          </tbody>
        </table>

        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-[#E5E5DE] bg-[#F2EFE6]/70 text-left text-[10px] uppercase tracking-wider text-[#505B55]">
              <th className="px-2 py-1.5 font-semibold">{labels.bsSourcesHeading}</th>
              <th className="px-2 py-1.5 text-right font-semibold">₹</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5DE]">
            <tr>
              <td className="px-2 py-1.5 text-[#505B55]">{labels.bsBankLoanOwed}</td>
              <td className="px-2 py-1.5 text-right text-[#26332D]">{formatInrExact(snapshot.liabilitiesAndEquity.remainingBankLoan)}</td>
            </tr>
            <tr>
              <td className="px-2 py-1.5 text-[#505B55]">{labels.bsYourOwnMoney}</td>
              <td className="px-2 py-1.5 text-right text-[#26332D]">{formatInrExact(snapshot.liabilitiesAndEquity.ownerOwnMoney)}</td>
            </tr>
            {showRetainedProfit && (
              <tr>
                <td className="px-2 py-1.5 text-[#505B55]">{labels.bsSavedProfit}</td>
                <td className="px-2 py-1.5 text-right text-[#26332D]">{formatInrExact(snapshot.liabilitiesAndEquity.retainedProfit)}</td>
              </tr>
            )}
            <tr className="border-t border-[#D4D4CA] bg-[#E8F0E9] font-bold text-[#174C3C]">
              <td className="px-2 py-2">{labels.bsTotalSources}</td>
              <td className="px-2 py-2 text-right">
                {formatInrExact(snapshot.liabilitiesAndEquity.totalLiabilitiesAndEquity)}
              </td>
            </tr>
          </tbody>
        </table>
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
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-6 pb-24 lg:max-w-5xl lg:px-8 lg:py-10 lg:pb-16">
      <div className="no-print gs-page-header flex flex-wrap items-end justify-between gap-3 pb-4">
        <div>
          <div className="gs-section-eyebrow">Bank Printout</div>
          <h1 className="mt-1 inline-flex items-center gap-2.5 text-2xl font-extrabold text-[#26332D] sm:text-3xl">
            <BalanceSheetIcon size={26} animation="draw" />
            <span>{t.bsTitle}</span>
          </h1>
        </div>
        <ReadAloudButton
          text={`${t.bsTitle}. ${t.ownMoney}: ${formatInr(loan.requiredUserContribution)}. ${t.bankLoan}: ${formatInr(loan.loanAmount)}. ${t.emiEvery3Months}: ${formatInr(Math.round(loan.quarterlyInstalment))}.`}
          language={language}
          labelListen={strings.listenBtn}
          labelStop={strings.stopListenBtn}
        />
      </div>

      {/* Action Toolbar */}
      <div className="no-print gs-surface-beige grid grid-cols-1 gap-3 p-4 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <label className="gs-label" htmlFor="applicant-name">
            {strings.applicantNameLabel}
          </label>
          <input
            id="applicant-name"
            type="text"
            value={applicantName}
            onChange={(e) => onChangeApplicantName(e.target.value)}
            placeholder={strings.applicantNamePlaceholder}
            className="gs-input"
          />
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:col-span-7">
          <button type="button" onClick={() => window.print()} className="gs-btn-primary text-xs">
            <PrinterIcon size={16} animation="hover" />
            <span>{t.bsDownloadPdf}</span>
          </button>
          <button type="button" onClick={handleBalanceSheetCsv} className="gs-btn-secondary text-xs">
            <DownloadIcon size={15} animation="hover" />
            <span>{t.bsDownloadCsv}</span>
          </button>
          <button
            type="button"
            disabled={loan.schedule.length === 0}
            onClick={handleScheduleCsv}
            className="gs-btn-secondary text-xs disabled:opacity-40"
          >
            <DownloadIcon size={15} animation="hover" />
            <span>{t.bsLoanScheduleCsv}</span>
          </button>
        </div>
        <p className="text-[11px] text-[#505B55] lg:col-span-12">{t.bsPdfTip}</p>
      </div>

      {/* Formal A4 Project Report & Balance Sheet Stationery */}
      <article className="print-sheet gs-surface space-y-6 p-6 shadow-[0_8px_28px_-12px_rgba(23,76,60,0.12)] sm:p-8">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#174C3C] pb-4">
          <div>
            <div className="text-lg font-extrabold tracking-tight text-[#174C3C]">
              GraminSaathi · Rural Enterprise Project Report
            </div>
            <div className="mt-1 text-sm text-[#26332D]">
              {applicantName ? <strong>{applicantName} · </strong> : null}
              {villageName}, {blockName}, {districtName}
            </div>
            <div className="mt-0.5 text-xs font-medium text-[#505B55]">
              {pickText(template.name, language)} · {loan.scheme?.name ?? t.bsOver50L} · Verdict:{' '}
              <strong className="text-[#174C3C]">{verdict.verdict}</strong>
            </div>
          </div>
          <div className="text-right text-xs tabular-nums text-[#777F79]">
            <div>Date: {new Date().toISOString().slice(0, 10)}</div>
            <div>
              {t.saveEveryMonth}: ~{formatInr(Math.round(loan.quarterlyInstalment / 3))}
            </div>
          </div>
        </header>

        {/* Summary Strip */}
        <dl className="print-break-inside-avoid grid grid-cols-2 divide-y divide-[#E5E5DE] overflow-hidden rounded-lg border border-[#E5E5DE] bg-[#FAF9F5] text-xs tabular-nums sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-3">
            <dt className="text-[#777F79]">{t.ownMoney}</dt>
            <dd className="mt-0.5 text-base font-bold text-[#26332D]">
              {formatInr(loan.requiredUserContribution)}
            </dd>
          </div>
          <div className="bg-[#F2F6F1] p-3">
            <dt className="text-[#174C3C]">{t.bankLoan}</dt>
            <dd className="mt-0.5 text-base font-bold text-[#174C3C]">{formatInr(loan.loanAmount)}</dd>
          </div>
          <div className="p-3">
            <dt className="text-[#777F79]">{t.emiEvery3Months}</dt>
            <dd className="mt-0.5 text-base font-bold text-[#26332D]">
              {formatInrExact(loan.quarterlyInstalment)}
            </dd>
          </div>
          <div className="p-3">
            <dt className="text-[#777F79]">{strings.reserveLabel}</dt>
            <dd className="mt-0.5 text-base font-bold text-[#26332D]">
              {formatInr(stress.recommendedCashReserve)}
            </dd>
          </div>
        </dl>

        <BalanceSheetSection
          title={t.bsOpenDay1}
          snapshot={balanceSheet.opening}
          labels={t}
          showRetainedProfit={false}
        />

        <BalanceSheetSection
          title={t.bsYear1End}
          snapshot={balanceSheet.year1Projected}
          labels={t}
          showRetainedProfit={true}
        />

        {/* Profit Summary */}
        <section className="print-break-inside-avoid rounded-lg border border-[#E5E5DE] bg-[#FAF9F5] p-4 text-xs tabular-nums">
          <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#26332D]">
            {t.bsYear1ProfitTitle}
          </h3>
          <div className="grid grid-cols-2 gap-x-8 gap-y-1.5 sm:grid-cols-3">
            <div className="flex justify-between">
              <span className="text-[#505B55]">{t.bsTotalSales}</span>
              <strong className="text-[#26332D]">{formatInr(balanceSheet.year1Summary.annualSales)}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[#505B55]">{t.bsTotalExpenses}</span>
              <strong className="text-[#26332D]">{formatInr(balanceSheet.year1Summary.annualCosts)}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[#505B55]">{t.bsLoanInterest}</span>
              <strong className="text-[#26332D]">{formatInr(balanceSheet.year1Summary.year1InterestPaid)}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[#505B55]">{t.bsWearTear}</span>
              <strong className="text-[#26332D]">{formatInr(balanceSheet.year1Summary.year1Depreciation)}</strong>
            </div>
            <div className="flex justify-between font-bold text-[#174C3C] sm:col-span-2">
              <span>{t.bsNetProfit}</span>
              <span>{formatInr(balanceSheet.year1Summary.year1NetProfit)}</span>
            </div>
          </div>
        </section>

        {/* Document Checklist */}
        <section className="print-break-inside-avoid border-t border-[#E5E5DE] pt-4">
          <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#26332D]">
            {strings.checklistTitle}
          </h3>
          <div className="grid grid-cols-1 divide-y divide-[#E5E5DE] sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
            {template.documents.map((doc) => {
              const checked = checkedDocIds.includes(doc.id);
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => onToggleDoc(doc.id)}
                  className="flex w-full items-start gap-2.5 border-b border-[#E5E5DE] py-2.5 text-left text-xs transition-colors hover:bg-[#F2F6F1]/50"
                >
                  {checked ? (
                    <CheckSquareIcon size={16} color="#174C3C" className="mt-0.5 shrink-0" />
                  ) : (
                    <SquareIcon size={16} className="mt-0.5 shrink-0 text-[#777F79]" />
                  )}
                  <div className="flex-1">
                    <div className="font-semibold text-[#26332D]">
                      <span className={checked ? 'text-[#777F79] line-through' : ''}>
                        {pickText(doc.title, language)}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#777F79]">{pickText(doc.description, language)}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <footer className="border-t border-[#E5E5DE] pt-3 text-[10px] text-[#777F79]">
          {strings.disclaimerNote}
        </footer>
      </article>
    </div>
  );
}
