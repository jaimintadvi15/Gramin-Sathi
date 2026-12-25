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
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#E4E1D9] pb-4">
        <div>
          <div className="gs-section-eyebrow">{loan.scheme?.name ?? 'Scheme Check'}</div>
          <h1 className="mt-1 text-2xl font-bold text-stone-900 sm:text-3xl">{t.pageTitle}</h1>
          <p className="mt-1 text-sm text-stone-600">{t.pageSubtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ReadAloudButton
            text={audioSummary}
            language={language}
            labelListen={strings.listenBtn}
            labelStop={strings.stopListenBtn}
          />
          {maxLoan.status === 'ELIGIBLE' && (
            <div className="inline-flex divide-x divide-stone-200 overflow-hidden rounded-md border border-stone-300">
              <button
                type="button"
                onClick={() => onToggleSize(true)}
                className={`min-h-[38px] px-3 text-xs font-semibold transition-colors ${
                  useRecommendedSize ? 'bg-[#14532D] text-white' : 'bg-white text-stone-700 hover:bg-stone-50'
                }`}
              >
                {strings.useRecommended}
              </button>
              <button
                type="button"
                onClick={() => onToggleSize(false)}
                className={`min-h-[38px] px-3 text-xs font-semibold transition-colors ${
                  !useRecommendedSize ? 'bg-[#14532D] text-white' : 'bg-white text-stone-700 hover:bg-stone-50'
                }`}
              >
                {strings.useMaxEligible}
              </button>
            </div>
          )}
        </div>
      </div>

      {loan.status === 'NEITHER_SCHEME_APPLIES' ? (
        <div className="border-l-4 border-[#991B1B] bg-[#FEF2F2] p-5 text-sm font-semibold text-[#991B1B]">
          <div className="flex items-center gap-2">
            <AlertTriangleIcon size={20} />
            <span>{t.bsOver50L}</span>
          </div>
        </div>
      ) : (
        <>
          {/* Clean Horizontal 4-Metric Ledger Strip */}
          <section className="grid grid-cols-2 divide-y divide-stone-200 border border-[#E4E1D9] bg-white tabular-nums lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            <div className="p-4 sm:p-5">
              <div className="text-xs font-medium text-stone-500">{t.ownMoney}</div>
              <div className="mt-1 text-2xl font-bold text-stone-900">
                {formatInr(loan.requiredUserContribution)}
              </div>
              <div className="mt-1 text-[11px] text-stone-500">{t.totalBusiness}: {formatInr(loan.projectCost)}</div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="text-xs font-medium text-stone-500">{t.bankLoan}</div>
              <div className="mt-1 text-2xl font-bold text-[#14532D]">{formatInr(loan.loanAmount)}</div>
              <div className="mt-1 text-[11px] text-stone-500">
                {t.interestRateLine}: {((loan.scheme?.annualInterestRate ?? 0) * 100).toFixed(1)}% p.a.
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="flex items-center gap-1.5 text-xs font-medium text-stone-500">
                <RepaymentIcon size={15} animation="contextual" />
                <span>{t.emiEvery3Months}</span>
              </div>
              <div className="mt-1 text-2xl font-bold text-stone-900">
                {formatInr(Math.round(loan.quarterlyInstalment))}
              </div>
              <div className="mt-1 text-[11px] text-stone-500">
                {t.firstWaitPeriod}: {loan.scheme?.moratoriumMonths} mo
              </div>
            </div>
            <div className="bg-[#FDF6EE] p-4 sm:p-5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#9A3412]">
                <SavingsIcon size={15} color="#9A3412" secondaryColor="#C5A46D" accentColor="#C5A46D" animation="contextual" />
                <span>{t.saveEveryMonth}</span>
              </div>
              <div className="mt-1 text-2xl font-bold text-[#9A3412]">
                ~{formatInr(monthlySavingNeeded)}
              </div>
              <div className="mt-1 text-[11px] text-[#9A3412]/80">{t.saveEveryMonthHint}</div>
            </div>
          </section>

          {loan.isLoanCapped && (
            <div className="flex items-start gap-2.5 border-l-4 border-[#B45309] bg-[#FDF6EE] px-4 py-3 text-sm font-medium text-[#9A3412]">
              <AlertTriangleIcon size={16} className="mt-0.5 shrink-0" />
              <span>
                {t.bsCapGapShort} <strong className="tabular-nums">{formatInr(loan.requiredUserContribution)}</strong>
              </span>
            </div>
          )}

          {/* Two-column body: Repayment Safety Ledger | Balance Sheet Summary */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <section className="lg:col-span-7">
              <h2 className="border-b border-stone-300 pb-2 text-base font-bold text-stone-900">
                {t.canPayTitle}
              </h2>
              <div className="divide-y divide-stone-200 border-b border-stone-200 bg-white">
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
                      className="flex items-center justify-between gap-4 px-4 py-3.5 text-sm"
                    >
                      <div className="flex items-center gap-3">
                        {data.canServiceDebt ? (
                          <CheckCircleIcon size={16} color="#174C3C" className="shrink-0" />
                        ) : (
                          <AlertTriangleIcon size={16} color="#9A6316" className="shrink-0" />
                        )}
                        <div>
                          <div className="font-semibold text-stone-900">{label}</div>
                          <div className="text-xs tabular-nums text-stone-500">
                            {surplus >= 0
                              ? `${t.leftOver}: ${formatInr(surplus)} / 3 mo`
                              : `${t.shortBy}: ${formatInr(Math.abs(surplus))} / 3 mo`}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 text-xs font-bold ${
                          data.canServiceDebt ? 'text-[#14532D]' : 'text-[#9A3412]'
                        }`}
                      >
                        {data.canServiceDebt ? t.safeEasy : t.tightCareful}
                      </span>
                    </div>
                  );
                })}
              </div>
              <p className="mt-2.5 text-xs text-stone-600">
                {t.keepBackupCash}{' '}
                <strong className="tabular-nums text-stone-900">
                  {formatInr(stress.recommendedCashReserve)}
                </strong>
              </p>
            </section>

            <section className="lg:col-span-5">
              <div className="flex items-baseline justify-between border-b border-stone-300 pb-2">
                <h2 className="inline-flex items-center gap-2 text-base font-bold text-stone-900">
                  <BalanceSheetIcon size={18} animation="draw" />
                  <span>{t.bsTitle}</span>
                </h2>
                {balanceSheet.opening.isBalanced && (
                  <span className="text-[11px] font-semibold text-[#14532D]">✓ Balanced</span>
                )}
              </div>
              <dl className="divide-y divide-stone-200 border-b border-stone-200 bg-white px-4 text-sm tabular-nums">
                <div className="flex justify-between py-3">
                  <dt className="text-stone-600">{t.bsOpenDay1}</dt>
                  <dd className="font-bold text-stone-900">
                    {formatInr(balanceSheet.opening.assets.totalAssets)}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-stone-600">{t.bsYear1End}</dt>
                  <dd className="font-bold text-[#14532D]">
                    {formatInr(balanceSheet.year1Projected.assets.totalAssets)}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-stone-600">{t.bsNetProfit}</dt>
                  <dd className="font-bold text-stone-900">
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
          <div className="divide-y divide-stone-300 border-t border-b border-stone-300">
            <div>
              <button
                type="button"
                onClick={() => setShowDetails((v) => !v)}
                className="flex min-h-[48px] w-full items-center justify-between py-3 text-left text-sm font-semibold text-stone-900 hover:text-[#14532D]"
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
                          <div className="grid grid-cols-2 divide-x divide-stone-200 overflow-hidden rounded-md border border-stone-300">
                            <button
                              type="button"
                              onClick={() => onChangeMoratoriumMode('pay_as_due')}
                              className={`min-h-[40px] px-2 text-xs font-semibold ${
                                moratoriumMode === 'pay_as_due' ? 'bg-[#14532D] text-white' : 'bg-white text-stone-700'
                              }`}
                            >
                              {strings.moratoriumPayAsDue}
                            </button>
                            <button
                              type="button"
                              onClick={() => onChangeMoratoriumMode('capitalize')}
                              className={`min-h-[40px] px-2 text-xs font-semibold ${
                                moratoriumMode === 'capitalize' ? 'bg-[#14532D] text-white' : 'bg-white text-stone-700'
                              }`}
                            >
                              {strings.moratoriumCapitalize}
                            </button>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs text-stone-600">
                            <span>{strings.leanSliderLabel}</span>
                            <strong className="tabular-nums">{leanSeasonPct}%</strong>
                          </div>
                          <input
                            type="range"
                            min={20}
                            max={90}
                            step={5}
                            value={leanSeasonPct}
                            onChange={(e) => onChangeLeanSeasonPct(Number(e.target.value))}
                            className="mt-1.5 w-full accent-[#14532D]"
                          />
                        </div>

                        <dl className="divide-y divide-stone-200 border-t border-stone-200 text-xs tabular-nums">
                          <div className="flex justify-between py-2">
                            <dt className="text-stone-600">{strings.dscrLabel} (baseline)</dt>
                            <dd className="font-bold">{stress.scenarios.baseline.dscr?.toFixed(2) ?? '—'}</dd>
                          </div>
                          <div className="flex justify-between py-2">
                            <dt className="text-stone-600">{t.bsFixedAssets}</dt>
                            <dd className="font-bold">{formatInr(breakdown.fixedAssets)}</dd>
                          </div>
                          <div className="flex justify-between py-2">
                            <dt className="text-stone-600">{t.bsStockGoods}</dt>
                            <dd className="font-bold">{formatInr(breakdown.initialStock)}</dd>
                          </div>
                          <div className="flex justify-between py-2">
                            <dt className="text-stone-600">{t.bsCashInHand}</dt>
                            <dd className="font-bold">{formatInr(breakdown.workingCapital + breakdown.contingency)}</dd>
                          </div>
                          {template.operatingCosts.map((line, i) => (
                            <div key={line.id} className="flex justify-between py-2 text-stone-600">
                              <dt>{pickText(line.label, language)}</dt>
                              <dd>{formatInr(economics.costLineItems[i]?.monthlyAmount ?? 0)} / mo</dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      <div className="rounded-md border border-stone-200 bg-white p-4">
                        <Suspense fallback={<div className="py-10 text-center text-xs text-stone-500">Loading chart…</div>}>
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
                className="flex min-h-[48px] w-full items-center justify-between py-3 text-left text-sm font-semibold text-stone-900 hover:text-[#14532D]"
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
                        <thead>
                          <tr className="border-b border-stone-300 text-[11px] uppercase tracking-wider text-stone-500">
                            <th className="py-2 pr-3 font-semibold">{strings.colQuarter}</th>
                            <th className="py-2 pr-3 font-semibold">{strings.colPhase}</th>
                            <th className="py-2 pr-3 text-right font-semibold">{strings.colInterest}</th>
                            <th className="py-2 pr-3 text-right font-semibold">{strings.colPrincipal}</th>
                            <th className="py-2 pr-3 text-right font-semibold">{strings.colPayment}</th>
                            <th className="py-2 text-right font-semibold">{strings.colClosing}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-200 bg-white">
                          {loan.schedule.map((row) => (
                            <tr
                              key={row.quarter}
                              className={row.phase === 'moratorium' ? 'bg-[#FDF6EE]' : ''}
                            >
                              <td className="px-2 py-2 font-semibold">Q{row.quarter}</td>
                              <td className="py-2 pr-3 text-stone-600">
                                {row.phase === 'moratorium' ? strings.phaseMoratorium : strings.phaseRepayment}
                              </td>
                              <td className="py-2 pr-3 text-right">{formatInrExact(row.interest)}</td>
                              <td className="py-2 pr-3 text-right">{formatInrExact(row.principal)}</td>
                              <td className="py-2 pr-3 text-right font-bold">{formatInrExact(row.payment)}</td>
                              <td className="px-2 py-2 text-right">{formatInr(row.closingBalance)}</td>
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
