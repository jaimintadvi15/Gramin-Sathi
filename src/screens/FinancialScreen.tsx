import { Suspense, lazy, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangleIcon,
  BalanceSheetIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  DownloadIcon,
  RepaymentIcon,
  SavingsIcon,
} from '../components/icons/index.ts';
import type { CategoryTemplate, Language, MoratoriumInterestMode, RealNumbersInput } from '../data/types.ts';
import type { LoanCalculationResult } from '../domain/financialEngine.ts';
import type { StressTestReport } from '../domain/stressTest.ts';
import type { OperatingEconomics, ProjectCostBreakdown } from '../domain/unitEconomics.ts';
import type { BusinessBalanceSheet } from '../domain/balanceSheet.ts';
import { pickText, type UiStrings } from '../i18n/index.ts';
import { SIMPLE_FINANCE_TERMS } from '../i18n/simpleTerms.ts';
import { ReadAloudButton } from '../components/VoiceButton.tsx';
import { RealNumbersCard } from '../components/RealNumbersCard.tsx';
import { formatInr, formatInrExact } from '../utils/format.ts';

const LazyStressChart = lazy(() => import('../components/StressChart.tsx'));

export function FinancialScreen({
  language,
  strings,
  template,
  loan,
  maxLoan,
  useRecommendedSize,
  onToggleSize,
  moratoriumMode,
  onChangeMoratoriumMode,
  breakdown,
  economics,
  realNumbers,
  activeEconomicsSource,
  onChangeRealNumbers,
  stress,
  balanceSheet,
  leanSeasonPct,
  onChangeLeanSeasonPct,
  onOpenBalanceSheetPdf,
}: {
  language: Language;
  strings: UiStrings;
  template: CategoryTemplate;
  loan: LoanCalculationResult;
  maxLoan: LoanCalculationResult;
  useRecommendedSize: boolean;
  onToggleSize: (useRec: boolean) => void;
  moratoriumMode: MoratoriumInterestMode;
  onChangeMoratoriumMode: (mode: MoratoriumInterestMode) => void;
  breakdown: ProjectCostBreakdown;
  economics: OperatingEconomics;
  realNumbers: RealNumbersInput;
  activeEconomicsSource: 'user_numbers' | 'model_estimate';
  onChangeRealNumbers: (next: RealNumbersInput) => void;
  stress: StressTestReport;
  balanceSheet: BusinessBalanceSheet;
  leanSeasonPct: number;
  onChangeLeanSeasonPct: (pct: number) => void;
  onOpenBalanceSheetPdf: () => void;
}) {
  const t = SIMPLE_FINANCE_TERMS[language];
  const [showDetails, setShowDetails] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const monthlySavingNeeded = Math.round(loan.quarterlyInstalment / 3);

  const audioSummary =
    loan.status === 'NEITHER_SCHEME_APPLIES'
      ? t.bsOver50L
      : `${t.ownMoney}: ${formatInr(loan.requiredUserContribution)}. ${t.bankLoan}: ${formatInr(loan.loanAmount)}. ${t.emiEvery3Months}: ${formatInr(Math.round(loan.quarterlyInstalment))}. ${t.saveEveryMonth}: ${formatInr(monthlySavingNeeded)}.`;

  return (
    <div className="mx-auto max-w-lg space-y-6 px-4 py-6 pb-24 lg:max-w-6xl lg:px-8 lg:py-10 lg:pb-16">
      {/* Page Title */}
      <div className="gs-page-header flex flex-wrap items-end justify-between gap-3 pb-4">
        <div>
          <div className="gs-section-eyebrow">{loan.scheme?.name ?? 'Scheme Check'}</div>
          <h1 className="mt-1 text-2xl font-extrabold text-[#26332D] sm:text-3xl">{t.pageTitle}</h1>
          <p className="mt-1 text-sm text-[#505B55]">{t.pageSubtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ReadAloudButton
            text={audioSummary}
            language={language}
            labelListen={strings.listenBtn}
            labelStop={strings.stopListenBtn}
          />
          {maxLoan.status === 'ELIGIBLE' && (
            <div className="inline-flex divide-x divide-[#E5E5DE] overflow-hidden rounded-lg border border-[#D4D4CA] bg-white">
              <button
                type="button"
                onClick={() => onToggleSize(true)}
                className={`min-h-[38px] px-3 text-xs font-semibold transition-colors ${
                  useRecommendedSize ? 'bg-[#174C3C] text-white' : 'bg-white text-[#505B55] hover:bg-[#F2F6F1]'
                }`}
              >
                {strings.useRecommended}
              </button>
              <button
                type="button"
                onClick={() => onToggleSize(false)}
                className={`min-h-[38px] px-3 text-xs font-semibold transition-colors ${
                  !useRecommendedSize ? 'bg-[#174C3C] text-white' : 'bg-white text-[#505B55] hover:bg-[#F2F6F1]'
                }`}
              >
                {strings.useMaxEligible}
              </button>
            </div>
          )}
        </div>
      </div>

      {loan.status === 'NEITHER_SCHEME_APPLIES' ? (
        <div className="gs-surface-negative rounded-xl border-l-4 border-l-[#8E2A2A] p-5 text-sm font-semibold text-[#8E2A2A]">
          <div className="flex items-center gap-2">
            <AlertTriangleIcon size={20} />
            <span>{t.bsOver50L}</span>
          </div>
        </div>
      ) : (
        <>
          {/* Clean Horizontal 4-Metric Ledger Strip */}
          <section className="gs-surface grid grid-cols-2 divide-y divide-[#E5E5DE] overflow-hidden tabular-nums lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            <div className="p-4 sm:p-5">
              <div className="text-xs font-medium text-[#777F79]">{t.ownMoney}</div>
              <div className="mt-1 text-2xl font-bold text-[#26332D]">
                {formatInr(loan.requiredUserContribution)}
              </div>
              <div className="mt-1 text-[11px] text-[#777F79]">{t.totalBusiness}: {formatInr(loan.projectCost)}</div>
            </div>
            <div className="bg-[#F2F6F1]/75 p-4 sm:p-5">
              <div className="text-xs font-semibold text-[#174C3C]">{t.bankLoan}</div>
              <div className="mt-1 text-2xl font-bold text-[#174C3C]">{formatInr(loan.loanAmount)}</div>
              <div className="mt-1 text-[11px] text-[#505B55]">
                {t.interestRateLine}: {((loan.scheme?.annualInterestRate ?? 0) * 100).toFixed(1)}% p.a.
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#777F79]">
                <RepaymentIcon size={15} animation="contextual" />
                <span>{t.emiEvery3Months}</span>
              </div>
              <div className="mt-1 text-2xl font-bold text-[#26332D]">
                {formatInr(Math.round(loan.quarterlyInstalment))}
              </div>
              <div className="mt-1 text-[11px] text-[#777F79]">
                {t.firstWaitPeriod}: {loan.scheme?.moratoriumMonths} mo
              </div>
            </div>
            <div className="bg-[#FAF3E6] p-4 sm:p-5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8F5A12]">
                <SavingsIcon size={15} color="#8F5A12" secondaryColor="#C5A46D" accentColor="#C5A46D" animation="contextual" />
                <span>{t.saveEveryMonth}</span>
              </div>
              <div className="mt-1 text-2xl font-bold text-[#8F5A12]">
                ~{formatInr(monthlySavingNeeded)}
              </div>
              <div className="mt-1 text-[11px] text-[#8F5A12]/80">{t.saveEveryMonthHint}</div>
            </div>
          </section>

          {loan.isLoanCapped && (
            <div className="gs-surface-warning flex items-start gap-2.5 rounded-xl border-l-4 border-l-[#C5A46D] px-4 py-3 text-sm font-medium text-[#8F5A12]">
              <AlertTriangleIcon size={16} className="mt-0.5 shrink-0" />
              <span>
                {t.bsCapGapShort} <strong className="tabular-nums">{formatInr(loan.requiredUserContribution)}</strong>
              </span>
            </div>
          )}

          {/* Two-column body: Repayment Safety Ledger | Balance Sheet Summary */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <section className="gs-surface p-5 lg:col-span-7">
              <h2 className="border-b border-[#E5E5DE] pb-2.5 text-base font-bold text-[#26332D]">
                {t.canPayTitle}
              </h2>
              <div className="divide-y divide-[#E5E5DE]">
                {(
                  [
                    { label: t.normalTime, data: stress.scenarios.baseline },
                    { label: t.ifSalesDrop, data: stress.scenarios.sales_drop_30 },
                    { label: t.slowSeason3m, data: stress.scenarios.lean_season_3m },
                  ] as const
                ).map(({ label, data }) => {
                  const surplus = Math.round(data.quarterlyNetSurplus);
                  return (
                    <div
                      key={data.id}
                      className="flex items-center justify-between gap-4 py-3.5 text-sm"
                    >
                      <div className="flex items-center gap-3">
                        {data.canServiceDebt ? (
                          <CheckCircleIcon size={16} color="#174C3C" className="shrink-0" />
                        ) : (
                          <AlertTriangleIcon size={16} color="#8F5A12" className="shrink-0" />
                        )}
                        <div>
                          <div className="font-semibold text-[#26332D]">{label}</div>
                          <div className="text-xs tabular-nums text-[#777F79]">
                            {surplus >= 0
                              ? `${t.leftOver}: ${formatInr(surplus)} / 3 mo`
                              : `${t.shortBy}: ${formatInr(Math.abs(surplus))} / 3 mo`}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          data.canServiceDebt
                            ? 'bg-[#E8F0E9] text-[#174C3C]'
                            : 'bg-[#FAF3E6] text-[#8F5A12]'
                        }`}
                      >
                        {data.canServiceDebt ? t.safeEasy : t.tightCareful}
                      </span>
                    </div>
                  );
                })}
              </div>
              <p className="mt-3 rounded-lg bg-[#F2EFE6]/75 px-3.5 py-2 text-xs text-[#505B55]">
                {t.keepBackupCash}{' '}
                <strong className="tabular-nums text-[#26332D]">
                  {formatInr(stress.recommendedCashReserve)}
                </strong>
              </p>
            </section>

            <section className="gs-surface-sage p-5 lg:col-span-5">
              <div className="flex items-baseline justify-between border-b border-[#D5E2D7] pb-2.5">
                <h2 className="inline-flex items-center gap-2 text-base font-bold text-[#26332D]">
                  <BalanceSheetIcon size={18} animation="draw" />
                  <span>{t.bsTitle}</span>
                </h2>
                {balanceSheet.opening.isBalanced && (
                  <span className="text-[11px] font-semibold text-[#174C3C]">✓ Balanced</span>
                )}
              </div>
              <dl className="mt-2 divide-y divide-[#D5E2D7] text-sm tabular-nums">
                <div className="flex justify-between py-3">
                  <dt className="text-[#505B55]">{t.bsOpenDay1}</dt>
                  <dd className="font-bold text-[#26332D]">
                    {formatInr(balanceSheet.opening.assets.totalAssets)}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[#505B55]">{t.bsYear1End}</dt>
                  <dd className="font-bold text-[#174C3C]">
                    {formatInr(balanceSheet.year1Projected.assets.totalAssets)}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[#505B55]">{t.bsNetProfit}</dt>
                  <dd className="font-bold text-[#26332D]">
                    {formatInr(balanceSheet.year1Summary.year1NetProfit)}
                  </dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={onOpenBalanceSheetPdf}
                className="gs-btn-primary mt-4 w-full"
              >
                <DownloadIcon size={16} animation="hover" />
                <span>{t.bsDownloadPdf}</span>
              </button>
            </section>
          </div>

          {/* Real Numbers Override Card */}
          <RealNumbersCard
            language={language}
            category={template.id}
            realNumbers={realNumbers}
            effectiveEconomics={economics}
            activeSource={activeEconomicsSource}
            listenLabel={strings.listenBtn}
            stopLabel={strings.stopListenBtn}
            onChange={onChangeRealNumbers}
          />

          {/* Disclosure Rows for Bank Details & Full Repayment Calendar */}
          <div className="gs-surface divide-y divide-[#E5E5DE] px-5">
            <div>
              <button
                type="button"
                onClick={() => setShowDetails((v) => !v)}
                className="flex min-h-[52px] w-full items-center justify-between py-3 text-left text-sm font-semibold text-[#26332D] hover:text-[#174C3C]"
              >
                <span>{showDetails ? t.hideMoreDetails : t.seeMoreDetails}</span>
                {showDetails ? <ChevronUpIcon size={16} /> : <ChevronDownIcon size={16} />}
              </button>
              <AnimatePresence initial={false}>
                {showDetails && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-1 gap-6 pb-6 pt-2 lg:grid-cols-2">
                      <div className="space-y-4">
                        <div>
                          <div className="gs-label">{strings.moratoriumToggleLabel}</div>
                          <div className="grid grid-cols-2 divide-x divide-[#E5E5DE] overflow-hidden rounded-lg border border-[#D4D4CA] bg-white">
                            <button
                              type="button"
                              onClick={() => onChangeMoratoriumMode('pay_as_due')}
                              className={`min-h-[40px] px-2 text-xs font-semibold ${
                                moratoriumMode === 'pay_as_due' ? 'bg-[#174C3C] text-white' : 'bg-white text-[#505B55] hover:bg-[#F2F6F1]'
                              }`}
                            >
                              {strings.moratoriumPayAsDue}
                            </button>
                            <button
                              type="button"
                              onClick={() => onChangeMoratoriumMode('capitalize')}
                              className={`min-h-[40px] px-2 text-xs font-semibold ${
                                moratoriumMode === 'capitalize' ? 'bg-[#174C3C] text-white' : 'bg-white text-[#505B55] hover:bg-[#F2F6F1]'
                              }`}
                            >
                              {strings.moratoriumCapitalize}
                            </button>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs text-[#505B55]">
                            <span>{strings.leanSliderLabel}</span>
                            <strong className="tabular-nums text-[#26332D]">{leanSeasonPct}%</strong>
                          </div>
                          <input
                            type="range"
                            min={20}
                            max={90}
                            step={5}
                            value={leanSeasonPct}
                            onChange={(e) => onChangeLeanSeasonPct(Number(e.target.value))}
                            className="mt-1.5 w-full accent-[#174C3C]"
                          />
                        </div>

                        <dl className="divide-y divide-[#E5E5DE] border-t border-[#E5E5DE] text-xs tabular-nums">
                          <div className="flex justify-between py-2">
                            <dt className="text-[#505B55]">{strings.dscrLabel} (baseline)</dt>
                            <dd className="font-bold text-[#174C3C]">{stress.scenarios.baseline.dscr?.toFixed(2) ?? '—'}</dd>
                          </div>
                          <div className="flex justify-between py-2">
                            <dt className="text-[#505B55]">{t.bsFixedAssets}</dt>
                            <dd className="font-bold text-[#26332D]">{formatInr(breakdown.fixedAssets)}</dd>
                          </div>
                          <div className="flex justify-between py-2">
                            <dt className="text-[#505B55]">{t.bsStockGoods}</dt>
                            <dd className="font-bold text-[#26332D]">{formatInr(breakdown.initialStock)}</dd>
                          </div>
                          <div className="flex justify-between py-2">
                            <dt className="text-[#505B55]">{t.bsCashInHand}</dt>
                            <dd className="font-bold text-[#26332D]">{formatInr(breakdown.workingCapital + breakdown.contingency)}</dd>
                          </div>
                          {template.operatingCosts.map((line, i) => (
                            <div key={line.id} className="flex justify-between py-2 text-[#505B55]">
                              <dt>{pickText(line.label, language)}</dt>
                              <dd>{formatInr(economics.costLineItems[i]?.monthlyAmount ?? 0)} / mo</dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      <div className="rounded-xl border border-[#E5E5DE] bg-[#FAF9F5] p-4">
                        <Suspense fallback={<div className="py-10 text-center text-xs text-[#777F79]">Loading chart…</div>}>
                          <LazyStressChart stress={stress} strings={strings} />
                        </Suspense>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setShowCalendar((v) => !v)}
                className="flex min-h-[52px] w-full items-center justify-between py-3 text-left text-sm font-semibold text-[#26332D] hover:text-[#174C3C]"
              >
                <span>{showCalendar ? t.hidePaymentCalendar : t.seePaymentCalendar}</span>
                {showCalendar ? <ChevronUpIcon size={16} /> : <ChevronDownIcon size={16} />}
              </button>
              <AnimatePresence initial={false}>
                {showCalendar && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <div className="overflow-x-auto pb-6">
                      <table className="w-full min-w-[500px] border-collapse text-left text-xs tabular-nums">
                        <thead className="gs-table-head">
                          <tr className="text-[11px] uppercase tracking-wider text-[#505B55]">
                            <th className="px-3 py-2.5 font-semibold">{strings.colQuarter}</th>
                            <th className="py-2.5 pr-3 font-semibold">{strings.colPhase}</th>
                            <th className="py-2.5 pr-3 text-right font-semibold">{strings.colInterest}</th>
                            <th className="py-2.5 pr-3 text-right font-semibold">{strings.colPrincipal}</th>
                            <th className="py-2.5 pr-3 text-right font-semibold">{strings.colPayment}</th>
                            <th className="px-3 py-2.5 text-right font-semibold">{strings.colClosing}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5E5DE] bg-white">
                          {loan.schedule.map((row) => (
                            <tr
                              key={row.quarter}
                              className={row.phase === 'moratorium' ? 'bg-[#FAF3E6]/75' : 'hover:bg-[#F2F6F1]/40'}
                            >
                              <td className="px-3 py-2.5 font-semibold text-[#26332D]">Q{row.quarter}</td>
                              <td className="py-2.5 pr-3 text-[#505B55]">
                                {row.phase === 'moratorium' ? strings.phaseMoratorium : strings.phaseRepayment}
                              </td>
                              <td className="py-2.5 pr-3 text-right text-[#505B55]">{formatInrExact(row.interest)}</td>
                              <td className="py-2.5 pr-3 text-right text-[#505B55]">{formatInrExact(row.principal)}</td>
                              <td className="py-2.5 pr-3 text-right font-bold text-[#174C3C]">{formatInrExact(row.payment)}</td>
                              <td className="px-3 py-2.5 text-right text-[#26332D]">{formatInr(row.closingBalance)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
