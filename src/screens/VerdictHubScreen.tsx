import { AlertTriangle, ArrowRight, CheckCircle2, Compass, Edit3, ShieldAlert, Sparkles } from 'lucide-react';
import { CATEGORY_TEMPLATES } from '../data/categoryTemplates/index.ts';
import type { AdvisoryNarrative, Language } from '../data/types.ts';
import type { LoanCalculationResult } from '../domain/financialEngine.ts';
import type { RightSizedEstimate } from '../domain/unitEconomics.ts';
import type { VerdictResult } from '../domain/verdictEngine.ts';
import { pickText, type UiStrings } from '../i18n/index.ts';
import { REAL_NUMBERS_TERMS } from '../i18n/realNumbersTerms.ts';
import { ReadAloudButton } from '../components/VoiceButton.tsx';
import { formatInr } from '../utils/format.ts';

export function VerdictHubScreen({
    language,
    villageName,
    strings,
    verdict,
    activeLoan,
    maxLoan,
    rightSized,
    narrative,
    useRecommendedSize,
    onToggleSize,
    dataSource,
    onOpenVerify,
    onOpenTools,
    onGoFeasibility,
    onGoFinance,
    onGoExport,
}: {
    language: Language;
    villageName: string;
    strings: UiStrings;
    verdict: VerdictResult;
    activeLoan: LoanCalculationResult;
    maxLoan: LoanCalculationResult;
    rightSized: RightSizedEstimate;
    narrative: AdvisoryNarrative;
    useRecommendedSize: boolean;
    onToggleSize: (useRec: boolean) => void;
    dataSource: 'user_numbers' | 'model_estimate';
    onOpenVerify: () => void;
    onOpenTools: () => void;
    onGoFeasibility: () => void;
    onGoFinance: () => void;
    onGoExport: () => void;
}) {
    const verdictMeta =
        verdict.verdict === 'PROCEED'
            ? { label: strings.verdictProceed, box: 'border-emerald-300 bg-emerald-50 text-emerald-950', icon: <CheckCircle2 className="h-7 w-7 text-emerald-700" /> }
            : verdict.verdict === 'MODIFY'
                ? { label: strings.verdictModify, box: 'border-amber-300 bg-amber-50 text-amber-950', icon: <AlertTriangle className="h-7 w-7 text-amber-700" /> }
                : { label: strings.verdictReconsider, box: 'border-red-300 bg-red-50 text-red-950', icon: <ShieldAlert className="h-7 w-7 text-red-700" /> };

    const audioText = `${narrative.summaryHeadline}. ${narrative.viabilityExplanation} ${narrative.sizingExplanation} ${narrative.repaymentExplanation}`;

    return (
        <div className="mx-auto max-w-lg space-y-4 px-4 py-4 pb-24 lg:max-w-6xl lg:px-6 lg:py-6 lg:pb-12">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
                <div className="space-y-4 lg:col-span-7">
                    <div className={`rounded-2xl border p-4 shadow-sm ${verdictMeta.box}`}>
                <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                        {verdictMeta.icon}
                        <div>
                            <div className="text-xs font-semibold uppercase tracking-wide opacity-75">{villageName}</div>
                            <div className="text-2xl font-extrabold">{verdictMeta.label}</div>
                        </div>
                    </div>
                    <ReadAloudButton text={audioText} language={language} labelListen={strings.listenBtn} labelStop={strings.stopListenBtn} />
                </div>
                <p className="mt-3 text-sm leading-relaxed">{narrative.viabilityExplanation}</p>
                <p className="mt-1.5 text-sm leading-relaxed">{narrative.sizingExplanation}</p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed">{narrative.repaymentExplanation}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button type="button" onClick={onOpenVerify} className="inline-flex items-center gap-1 rounded-full border border-current/20 bg-white/80 px-3 py-1.5 text-xs font-semibold hover:bg-white">
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>{strings.editBtn}</span>
                    </button>
                    <span className="text-[11px] opacity-70">{narrative.source === 'gemini' ? 'Narrative: AI grounded' : 'Narrative: Offline verified'}</span>
                    <button
                      type="button"
                      onClick={onGoFinance}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                        dataSource === 'user_numbers'
                          ? 'bg-emerald-700 text-white'
                          : 'bg-white/80 text-stone-800 hover:bg-white'
                      }`}
                    >
                      {dataSource === 'user_numbers'
                        ? REAL_NUMBERS_TERMS[language].badgeUser
                        : REAL_NUMBERS_TERMS[language].badgeEstimate}
                    </button>
                </div>
            </div>

      {maxLoan.status === 'ELIGIBLE' && (
        <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => onToggleSize(true)} className={`rounded-xl border p-3 text-left ${useRecommendedSize ? 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600' : 'border-stone-200 bg-stone-50'}`}>
              <div className="text-[11px] font-semibold text-stone-500">{strings.recommendedSizeLabel}</div>
              <div className="mt-0.5 text-lg font-extrabold text-stone-900">{formatInr(rightSized.recommendedProjectCost)}</div>
              <div className="text-[11px] font-semibold text-emerald-700">{strings.useRecommended}</div>
            </button>
            <button type="button" onClick={() => onToggleSize(false)} className={`rounded-xl border p-3 text-left ${!useRecommendedSize ? 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600' : 'border-stone-200 bg-stone-50'}`}>
              <div className="text-[11px] font-semibold text-stone-500">{strings.maxEligibleLabel}</div>
              <div className="mt-0.5 text-lg font-extrabold text-stone-900">{formatInr(maxLoan.maxProjectCostFromMargin)}</div>
              <div className="text-[11px] font-semibold text-stone-600">{strings.useMaxEligible}</div>
            </button>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-stone-50 p-3 text-center">
            <div><div className="text-[10px] font-semibold text-stone-500">{strings.loanAmountLabel}</div><div className="text-sm font-extrabold">{formatInr(activeLoan.loanAmount)}</div></div>
            <div><div className="text-[10px] font-semibold text-stone-500">{strings.contributionLabel}</div><div className="text-sm font-extrabold">{formatInr(activeLoan.requiredUserContribution)}</div></div>
            <div><div className="text-[10px] font-semibold text-stone-500">{strings.quarterlyInstalmentLabel}</div><div className="text-sm font-extrabold text-emerald-800">{formatInr(Math.round(activeLoan.quarterlyInstalment))}</div><div className="text-[10px] text-stone-500">~{formatInr(Math.round(activeLoan.quarterlyInstalment / 3))}/mo</div></div>
          </div>
        </section>
      )}

            <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
                <h3 className="text-sm font-bold text-stone-900">{strings.reasonsTitle}</h3>
                <ul className="mt-2.5 space-y-2">
                    {verdict.reasons.map((r) => (
                        <li key={r.code} className="flex items-start gap-2 rounded-xl bg-stone-50 px-3 py-2 text-xs text-stone-800">
                            <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${r.severity === 'ok' ? 'bg-emerald-600' : r.severity === 'warn' ? 'bg-amber-500' : 'bg-red-600'}`} />
                            <span>{strings.reasonLabels[r.code] || r.code}</span>
                        </li>
                    ))}
                </ul>
            </section>
                </div>

                <div className="space-y-4 lg:col-span-5">

            <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-1.5 text-sm font-bold text-stone-900"><Compass className="h-4 w-4 text-emerald-700" /><span>{strings.alternativesTitle}</span></div>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {verdict.alternatives.map((alt) => (
                        <div key={alt.id} className="rounded-xl border border-stone-200 bg-stone-50 p-3">
                            <div className="text-xs font-bold text-stone-900">{alt.kind === 'smaller_scale' ? strings.altSmallerTitle : alt.kind === 'niche_pivot' ? strings.altNicheTitle : strings.altAdjacentTitle}</div>
                            <div className="mt-1 text-xs text-stone-600">{pickText(CATEGORY_TEMPLATES[alt.suggestedCategory].name, language)}</div>
                            {alt.suggestedProjectCost !== null && <div className="mt-1 text-xs font-semibold text-emerald-800">{formatInr(alt.suggestedProjectCost)}</div>}
                        </div>
                    ))}
                </div>
            </section>

            <div className="grid grid-cols-1 gap-2">
                <button type="button" onClick={onOpenTools} className="flex items-center justify-between rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-left text-sm font-bold text-emerald-950 shadow-sm hover:bg-emerald-100">
                    <span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4 text-emerald-700" />{strings.openToolsBtn}</span>
                    <ArrowRight className="h-4 w-4 text-emerald-700" />
                </button>
                <button type="button" onClick={onGoFeasibility} className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-4 py-3 text-left text-sm font-bold shadow-sm">
                    <span>{strings.feasibilityTitle}</span><ArrowRight className="h-4 w-4 text-emerald-700" />
                </button>
                <button type="button" onClick={onGoFinance} className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-4 py-3 text-left text-sm font-bold shadow-sm">
                    <span>{strings.financeTitle}</span><ArrowRight className="h-4 w-4 text-emerald-700" />
                </button>
                <button type="button" onClick={onGoExport} className="flex items-center justify-between rounded-2xl bg-emerald-700 px-4 py-3.5 text-left text-sm font-bold text-white shadow-sm hover:bg-emerald-800">
                    <span>{strings.exportTitle}</span><ArrowRight className="h-4 w-4" />
                </button>
            </div>
                </div>
            </div>
        </div>
    );
}

