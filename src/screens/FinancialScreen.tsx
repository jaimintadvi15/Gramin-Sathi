import { Suspense, lazy, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileDown,
} from 'lucide-react';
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
    <div className="mx-auto max-w-lg space-y-4 px-4 py-4 pb-24 lg:max-w-6xl lg:px-6 lg:py-6 lg:pb-12">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-extrabold text-stone-900">{t.pageTitle}</h2>
          <p className="text-xs text-stone-600">{t.pageSubtitle}</p>
        </div>
        <ReadAloudButton text={audioSummary} language={language} labelListen={strings.listenBtn} labelStop={strings.stopListenBtn} />
      </div>

      {maxLoan.status === 'ELIGIBLE' && (
        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-stone-200/70 p-1">
          <button
            type="button"
            onClick={() => onToggleSize(true)}
            className={`rounded-xl py-2 text-xs font-bold transition ${useRecommendedSize ? 'bg-white text-emerald-800 shadow-sm' : 'text-stone-600'}`}
          >
            {strings.useRecommended}
          </button>
          <button
            type="button"
            onClick={() => onToggleSize(false)}
            className={`rounded-xl py-2 text-xs font-bold transition ${!useRecommendedSize ? 'bg-white text-emerald-800 shadow-sm' : 'text-stone-600'}`}
          >
            {strings.useMaxEligible}
          </button>
        </div>
      )}

      {loan.status === 'NEITHER_SCHEME_APPLIES' ? (
        <div className="rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
          <div className="flex items-center gap-2 font-extrabold">
            <AlertTriangle className="h-5 w-5" />
            <span>{t.bsOver50L}</span>
          </div>
        </div>
      ) : (
        <>
          {/* Crystal-clear 4-number villager card */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
          <section className="space-y-3 rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm lg:col-span-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-stone-500">{loan.scheme?.name}</span>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900">
                {t.interestRateLine}: {((loan.scheme?.annualInterestRate ?? 0) * 100).toFixed(1)}% / yr
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-stone-50 p-3">
                <div className="text-[11px] font-medium text-stone-600">{t.ownMoney}</div>
                <div className="mt-0.5 text-xl font-extrabold text-stone-900">{formatInr(loan.requiredUserContribution)}</div>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3">
                <div className="text-[11px] font-medium text-emerald-800">{t.bankLoan}</div>
                <div className="mt-0.5 text-xl font-extrabold text-emerald-900">{formatInr(loan.loanAmount)}</div>
              </div>
            </div>

            {/* Hero EMI Highlight */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-bold text-amber-900">{t.emiEvery3Months}</span>
                <span className="text-2xl font-extrabold text-amber-950">{formatInr(Math.round(loan.quarterlyInstalment))}</span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-amber-200/70 pt-2 text-xs text-amber-900">
                <span>{t.saveEveryMonth}</span>
                <strong className="text-sm">~{formatInr(monthlySavingNeeded)} / mo</strong>
              </div>
              <p className="mt-1 text-[11px] text-amber-800">{t.saveEveryMonthHint}</p>
            </div>

            {loan.isLoanCapped && (
              <div className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs font-semibold text-amber-950">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>{t.bsCapGapShort} <strong>{formatInr(loan.requiredUserContribution)}</strong></span>
              </div>
            )}

            <div className="rounded-xl bg-stone-50 px-3 py-2 text-[11px] text-stone-600">
              <strong className="text-stone-800">{t.firstWaitPeriod} ({loan.scheme?.moratoriumMonths} mo): </strong>
              {moratoriumMode === 'pay_as_due'
                ? `${formatInr(Math.round(loan.moratoriumQuarterlyInterest))} / 3 mo. ${t.waitPeriodDetail}`
                : 'Interest added into loan balance.'}
            </div>
          </section>

          {/* Simple "Can you pay easily?" traffic lights */}
          <div className="space-y-4 lg:col-span-6">
          <section className="space-y-2.5 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-extrabold text-stone-900">{t.canPayTitle}</h3>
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
                  className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs ${
                    data.canServiceDebt ? 'border-emerald-200 bg-emerald-50/70' : 'border-amber-300 bg-amber-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {data.canServiceDebt ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" />
                    )}
                    <div>
                      <div className="font-bold text-stone-900">{label}</div>
                      <div className="text-[11px] text-stone-600">
                        {surplus >= 0 ? `${t.leftOver}: ${formatInr(surplus)}` : `${t.shortBy}: ${formatInr(Math.abs(surplus))}`}
                      </div>
                    </div>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${data.canServiceDebt ? 'bg-emerald-200/70 text-emerald-900' : 'bg-amber-200/70 text-amber-950'}`}>
                    {data.canServiceDebt ? t.safeEasy : t.tightCareful}
                  </span>
                </div>
              );
            })}

            <div className="rounded-xl bg-stone-100 px-3 py-2 text-xs text-stone-800">
              {t.keepBackupCash} <strong>{formatInr(stress.recommendedCashReserve)}</strong>
            </div>
          </section>

          {/* Direct CTA to PDF Balance Sheet */}
          <section className="rounded-2xl border border-emerald-300 bg-emerald-50 p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold text-emerald-950">{t.bsTitle}</h3>
                <p className="mt-0.5 text-xs text-emerald-900">{t.bsSubtitle}</p>
              </div>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                {balanceSheet.opening.isBalanced ? '✓ Balanced' : 'Check'}
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-xl bg-white p-2.5">
                <div className="text-[10px] text-stone-500">{t.bsOpenDay1}</div>
                <strong className="text-sm text-stone-900">{formatInr(balanceSheet.opening.assets.totalAssets)}</strong>
              </div>
              <div className="rounded-xl bg-white p-2.5">
                <div className="text-[10px] text-stone-500">{t.bsYear1End}</div>
                <strong className="text-sm text-emerald-800">{formatInr(balanceSheet.year1Projected.assets.totalAssets)}</strong>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenBalanceSheetPdf}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-xs font-bold text-white hover:bg-emerald-800"
            >
              <FileDown className="h-4 w-4" />
              <span>{t.bsDownloadPdf}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </section>
          </div>
          </div>

          {/* Real Local Numbers Input Card */}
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

          {/* Collapsible Extra Details (keeps screen calm & simple!) */}
          <button
            type="button"
            onClick={() => setShowDetails((v) => !v)}
            className="flex w-full items-center justify-between rounded-2xl border border-stone-200 bg-white px-4 py-3 text-xs font-bold text-stone-700 shadow-sm"
          >
            <span>{showDetails ? t.hideMoreDetails : t.seeMoreDetails}</span>
            {showDetails ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>

          <AnimatePresence initial={false}>
            {showDetails && (
              <motion.div
                key="bank-details"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="space-y-4 pt-1">
              <section className="space-y-2 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm text-xs">
                <div className="font-bold text-stone-900">{strings.moratoriumToggleLabel}</div>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => onChangeMoratoriumMode('pay_as_due')} className={`rounded-lg border px-2 py-2 text-[11px] font-semibold ${moratoriumMode === 'pay_as_due' ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : 'border-stone-200 text-stone-600'}`}>{strings.moratoriumPayAsDue}</button>
                  <button type="button" onClick={() => onChangeMoratoriumMode('capitalize')} className={`rounded-lg border px-2 py-2 text-[11px] font-semibold ${moratoriumMode === 'capitalize' ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : 'border-stone-200 text-stone-600'}`}>{strings.moratoriumCapitalize}</button>
                </div>
                <div className="pt-2">
                  <div className="flex justify-between text-stone-600"><span>{strings.leanSliderLabel}</span><strong>{leanSeasonPct}%</strong></div>
                  <input type="range" min={20} max={90} step={5} value={leanSeasonPct} onChange={(e) => onChangeLeanSeasonPct(Number(e.target.value))} className="mt-1 w-full accent-emerald-700" />
                </div>
              </section>

              <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm text-xs">
                <h3 className="mb-2 text-sm font-bold text-stone-900">{strings.costBreakdownTitle}</h3>
                {[
                  [t.bsFixedAssets, breakdown.fixedAssets],
                  [t.bsStockGoods, breakdown.initialStock],
                  [t.bsCashInHand, breakdown.workingCapital + breakdown.contingency],
                ].map(([label, val]) => (
                  <div key={String(label)} className="flex justify-between border-b border-stone-100 py-1.5 last:border-0">
                    <span className="text-stone-600">{label}</span>
                    <strong>{formatInr(Number(val))}</strong>
                  </div>
                ))}
                <div className="mt-2 pt-2 border-t border-stone-100 space-y-1">
                  {template.operatingCosts.map((line, i) => (
                    <div key={line.id} className="flex justify-between text-[11px] text-stone-600">
                      <span>{pickText(line.label, language)}</span>
                      <span>{formatInr(economics.costLineItems[i]?.monthlyAmount ?? 0)}/mo</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
                <Suspense fallback={<div className="py-6 text-center text-xs text-stone-500">Loading chart...</div>}>
                  <LazyStressChart stress={stress} strings={strings} />
                </Suspense>
              </section>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Collapsible Quarterly Payment Calendar */}
          <button
            type="button"
            onClick={() => setShowCalendar((v) => !v)}
            className="flex w-full items-center justify-between rounded-2xl border border-stone-200 bg-white px-4 py-3 text-xs font-bold text-stone-700 shadow-sm"
          >
            <span>{showCalendar ? t.hidePaymentCalendar : t.seePaymentCalendar}</span>
            {showCalendar ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>

          <AnimatePresence initial={false}>
            {showCalendar && (
              <motion.div
                key="payment-calendar"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
            <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[440px] text-left text-[11px]">
                  <thead className="border-b border-stone-200 text-stone-500">
                    <tr>
                      <th className="py-2 pr-2">{strings.colQuarter}</th>
                      <th className="py-2 pr-2">{strings.colPhase}</th>
                      <th className="py-2 pr-2 text-right">{strings.colInterest}</th>
                      <th className="py-2 pr-2 text-right">{strings.colPrincipal}</th>
                      <th className="py-2 pr-2 text-right">{strings.colPayment}</th>
                      <th className="py-2 text-right">{strings.colClosing}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {loan.schedule.map((row) => (
                      <tr key={row.quarter} className={row.phase === 'moratorium' ? 'bg-amber-50/50' : ''}>
                        <td className="py-1.5 pr-2 font-semibold">Q{row.quarter}</td>
                        <td className="py-1.5 pr-2">{row.phase === 'moratorium' ? strings.phaseMoratorium : strings.phaseRepayment}</td>
                        <td className="py-1.5 pr-2 text-right">{formatInrExact(row.interest)}</td>
                        <td className="py-1.5 pr-2 text-right">{formatInrExact(row.principal)}</td>
                        <td className="py-1.5 pr-2 text-right font-semibold">{formatInrExact(row.payment)}</td>
                        <td className="py-1.5 text-right">{formatInr(row.closingBalance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}

