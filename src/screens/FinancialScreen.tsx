import { Suspense, lazy } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { CategoryTemplate, Language, MoratoriumInterestMode } from '../data/types.ts';
import type { LoanCalculationResult } from '../domain/financialEngine.ts';
import type { StressTestReport } from '../domain/stressTest.ts';
import type { OperatingEconomics, ProjectCostBreakdown } from '../domain/unitEconomics.ts';
import { pickText, type UiStrings } from '../i18n/index.ts';
import { ReadAloudButton } from '../components/VoiceButton.tsx';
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
  stress,
  leanSeasonPct,
  onChangeLeanSeasonPct,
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
  stress: StressTestReport;
  leanSeasonPct: number;
  onChangeLeanSeasonPct: (pct: number) => void;
}) {
  const audioSummary =
    loan.status === 'NEITHER_SCHEME_APPLIES'
      ? strings.neitherSchemeShort
      : `${strings.loanAmountLabel}: ${formatInr(loan.loanAmount)}. ${strings.contributionLabel}: ${formatInr(loan.requiredUserContribution)}. ${strings.quarterlyInstalmentLabel}: ${formatInr(Math.round(loan.quarterlyInstalment))}.`;

  return (
    <div className="mx-auto max-w-lg space-y-4 px-4 py-4 pb-24">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-extrabold text-stone-900">{strings.financeTitle}</h2>
        <ReadAloudButton text={audioSummary} language={language} labelListen={strings.listenBtn} labelStop={strings.stopListenBtn} />
      </div>

      {maxLoan.status === 'ELIGIBLE' && (
        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-stone-200/70 p-1">
          <button type="button" onClick={() => onToggleSize(true)} className={`rounded-xl py-2 text-xs font-bold ${useRecommendedSize ? 'bg-white text-emerald-800 shadow-sm' : 'text-stone-600'}`}>{strings.useRecommended}</button>
          <button type="button" onClick={() => onToggleSize(false)} className={`rounded-xl py-2 text-xs font-bold ${!useRecommendedSize ? 'bg-white text-emerald-800 shadow-sm' : 'text-stone-600'}`}>{strings.useMaxEligible}</button>
        </div>
      )}

      {loan.status === 'NEITHER_SCHEME_APPLIES' ? (
        <div className="rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
          <div className="flex items-center gap-2 font-extrabold"><AlertTriangle className="h-5 w-5" /><span>{strings.neitherSchemeShort}</span></div>
        </div>
      ) : (
        <>
          <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs text-stone-500">{strings.schemeLabel}</span>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-900">{loan.scheme?.name} ({((loan.scheme?.annualInterestRate ?? 0) * 100).toFixed(1)}% p.a.)</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-sm">
              <div className="rounded-xl bg-stone-50 p-3"><div className="text-[11px] text-stone-500">{strings.projectCostLabel}</div><div className="font-extrabold">{formatInr(loan.projectCost)}</div></div>
              <div className="rounded-xl bg-emerald-50 p-3"><div className="text-[11px] text-emerald-800">{strings.loanAmountLabel}</div><div className="font-extrabold text-emerald-900">{formatInr(loan.loanAmount)}</div></div>
              <div className="rounded-xl bg-stone-50 p-3"><div className="text-[11px] text-stone-500">{strings.contributionLabel}</div><div className="font-extrabold">{formatInr(loan.requiredUserContribution)}</div></div>
              <div className="rounded-xl bg-amber-50 p-3"><div className="text-[11px] text-amber-800">{strings.quarterlyInstalmentLabel}</div><div className="font-extrabold text-amber-950">{formatInrExact(loan.quarterlyInstalment)}</div></div>
            </div>
            {loan.isLoanCapped && (
              <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-semibold text-amber-950">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div>{strings.capGapWarning} {formatInr(loan.requiredUserContribution)}</div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-2 text-xs text-stone-600">
              <div>{strings.moratoriumInterestLabel}: <strong>{moratoriumMode === 'pay_as_due' ? formatInrExact(loan.moratoriumQuarterlyInterest) : '₹0 (capitalized)'}</strong></div>
              <div>{strings.totalInterestLabel}: <strong>{formatInr(Math.round(loan.totalInterestPaid))}</strong></div>
            </div>
            <div className="grid grid-cols-2 gap-2 border-t border-stone-100 pt-2">
              <button type="button" onClick={() => onChangeMoratoriumMode('pay_as_due')} className={`rounded-lg border px-2 py-2 text-[11px] font-semibold ${moratoriumMode === 'pay_as_due' ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : 'border-stone-200 text-stone-600'}`}>{strings.moratoriumPayAsDue}</button>
              <button type="button" onClick={() => onChangeMoratoriumMode('capitalize')} className={`rounded-lg border px-2 py-2 text-[11px] font-semibold ${moratoriumMode === 'capitalize' ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : 'border-stone-200 text-stone-600'}`}>{strings.moratoriumCapitalize}</button>
            </div>
          </section>

          <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm text-xs">
            <h3 className="mb-2 text-sm font-bold text-stone-900">{strings.costBreakdownTitle}</h3>
            {[
              [strings.fixedAssets, breakdown.fixedAssets],
              [strings.initialStock, breakdown.initialStock],
              [strings.workingCapital, breakdown.workingCapital],
              [strings.contingency, breakdown.contingency],
            ].map(([label, val]) => (
              <div key={String(label)} className="flex justify-between border-b border-stone-100 py-1.5 last:border-0"><span className="text-stone-600">{label}</span><strong>{formatInr(Number(val))}</strong></div>
            ))}
          </section>

          <section className="space-y-2 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm text-xs">
            <h3 className="text-sm font-bold text-stone-900">{strings.opexTitle}</h3>
            <div className="grid grid-cols-3 gap-2 rounded-xl bg-stone-50 p-2.5 text-center">
              <div><div className="text-[10px] text-stone-500">{strings.estMonthlyRev}</div><strong>{formatInr(economics.estimatedMonthlyRevenue)}</strong></div>
              <div><div className="text-[10px] text-stone-500">{strings.estMonthlyOpex}</div><strong>{formatInr(economics.monthlyTotalOpex)}</strong></div>
              <div><div className="text-[10px] text-stone-500">{strings.estQuarterlySurplus}</div><strong className="text-emerald-800">{formatInr(economics.quarterlyOperatingCashFlow)}</strong></div>
            </div>
            {template.operatingCosts.map((line, i) => (
              <div key={line.id} className="flex justify-between border-b border-stone-100 py-1 last:border-0"><span>{pickText(line.label, language)}</span><strong>{formatInr(economics.costLineItems[i]?.monthlyAmount ?? 0)}/mo</strong></div>
            ))}
          </section>

          <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-bold text-stone-900">{strings.stressTitle}</h3>
            <div>
              <div className="flex justify-between text-xs text-stone-600"><span>{strings.leanSliderLabel}</span><strong>{leanSeasonPct}%</strong></div>
              <input type="range" min={20} max={90} step={5} value={leanSeasonPct} onChange={(e) => onChangeLeanSeasonPct(Number(e.target.value))} className="mt-1 w-full accent-emerald-700" />
            </div>
            {[{ label: strings.scenarioBaseline, data: stress.scenarios.baseline }, { label: strings.scenarioDrop30, data: stress.scenarios.sales_drop_30 }, { label: strings.scenarioLean, data: stress.scenarios.lean_season_3m }].map(({ label, data }) => (
              <div key={data.id} className={`rounded-xl border p-3 text-xs ${data.canServiceDebt ? 'border-emerald-200 bg-emerald-50/70' : 'border-amber-300 bg-amber-50'}`}>
                <div className="flex justify-between font-bold"><span>{label}</span><span className="inline-flex items-center gap-1">{data.canServiceDebt ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" /> : <AlertTriangle className="h-3.5 w-3.5 text-amber-700" />}{data.canServiceDebt ? strings.safeBadge : strings.tightBadge}</span></div>
                <div className="mt-1 flex justify-between text-[11px] text-stone-700"><span>Cash: {formatInr(data.quarterlyOperatingCashFlow)}</span><span>EMI: {formatInr(data.quarterlyDebtService)}</span><span>{strings.dscrLabel}: <strong>{data.dscr !== null ? data.dscr.toFixed(2) : '—'}</strong></span></div>
              </div>
            ))}
            <div className="rounded-xl bg-stone-100 px-3 py-2 text-xs">{strings.reserveLabel}: <strong>{formatInr(stress.recommendedCashReserve)}</strong></div>
            <Suspense fallback={<div className="py-6 text-center text-xs text-stone-500">Loading chart...</div>}><LazyStressChart stress={stress} strings={strings} /></Suspense>
          </section>

          <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <h3 className="mb-2 text-sm font-bold text-stone-900">{strings.scheduleTitle}</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[460px] text-left text-[11px]">
                <thead className="border-b border-stone-200 text-stone-500">
                  <tr>
                    <th className="py-2 pr-2">{strings.colQuarter}</th><th className="py-2 pr-2">{strings.colPhase}</th>
                    <th className="py-2 pr-2 text-right">{strings.colOpening}</th><th className="py-2 pr-2 text-right">{strings.colInterest}</th>
                    <th className="py-2 pr-2 text-right">{strings.colPrincipal}</th><th className="py-2 pr-2 text-right">{strings.colPayment}</th><th className="py-2 text-right">{strings.colClosing}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {loan.schedule.map((row) => (
                    <tr key={row.quarter} className={row.phase === 'moratorium' ? 'bg-amber-50/50' : ''}>
                      <td className="py-1.5 pr-2 font-semibold">Q{row.quarter}</td>
                      <td className="py-1.5 pr-2">{row.phase === 'moratorium' ? strings.phaseMoratorium : strings.phaseRepayment}</td>
                      <td className="py-1.5 pr-2 text-right">{formatInr(row.openingBalance)}</td>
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
        </>
      )}
    </div>
  );
}
