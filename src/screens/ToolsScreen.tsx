import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Lightbulb,
  ShieldAlert,
  ClipboardList,
} from 'lucide-react';
import { CATEGORY_LIST, CATEGORY_TEMPLATES } from '../data/categoryTemplates/index.ts';
import type {
  BusinessCategoryId,
  LocalVerificationInput,
  UserInputs,
  VillageRecord,
} from '../data/types.ts';
import type { LoanCalculationResult } from '../domain/financialEngine.ts';
import {
  VILLAGE_RESOURCES,
  generateBusinessIdeas,
  type VillageResourceId,
} from '../domain/ideaGenerator.ts';
import { checkBusinessFeasibility } from '../domain/feasibilityChecker.ts';
import {
  calculateStartupCapital,
  type PremisesType,
  type StartupScale,
} from '../domain/startupCalculator.ts';
import { assessBusinessRisks } from '../domain/riskAssessment.ts';
import type { StressTestReport } from '../domain/stressTest.ts';
import { pickText, type UiStrings } from '../i18n/index.ts';
import { ReadAloudButton } from '../components/VoiceButton.tsx';
import { fetchToolAdvisory } from '../services/toolsAdvisoryClient.ts';
import { buildToolsFallback, type ToolAdvisoryResponse } from '../../server/toolsPrompt.ts';
import { formatInr, formatInrExact } from '../utils/format.ts';

type ToolTab = 'ideas' | 'feasibility' | 'capital' | 'risk';

export function ToolsScreen({
  inputs,
  village,
  verification,
  activeLoan,
  stress,
  strings,
  onSelectCategory,
  onApplyToLoanPlan,
}: {
  inputs: UserInputs;
  village: VillageRecord | undefined;
  verification: LocalVerificationInput;
  activeLoan: LoanCalculationResult;
  stress: StressTestReport;
  strings: UiStrings;
  onSelectCategory: (cat: BusinessCategoryId) => void;
  onApplyToLoanPlan: (cat: BusinessCategoryId, targetCost: number) => void;
}) {
  const [tab, setTab] = useState<ToolTab>('ideas');

  // 1. Idea Generator state
  const [resources, setResources] = useState<VillageResourceId[]>(['reliable_water_power', 'smartphone_whatsapp']);

  // 2. Feasibility Checker state
  const [ideaName, setIdeaName] = useState<string>('');
  const [demandLevel, setDemandLevel] = useState<'low' | 'medium' | 'high'>('medium');
  const [fixedExpenseOverride, setFixedExpenseOverride] = useState<string>('');

  // 3. Startup Capital Calculator state
  const [calcCategory, setCalcCategory] = useState<BusinessCategoryId>(inputs.category);
  const [calcScale, setCalcScale] = useState<StartupScale>('starter');
  const [calcPremises, setCalcPremises] = useState<PremisesType>('own_home');
  const [wcMonths, setWcMonths] = useState<number>(2);
  const [contingencyPct, setContingencyPct] = useState<number>(10);
  const [itemOverrides, setItemOverrides] = useState<Record<string, number>>({});

  useEffect(() => {
    setCalcCategory(inputs.category);
  }, [inputs.category]);

  const template = CATEGORY_TEMPLATES[inputs.category];

  // Deterministic Tool Computations
  const ideaResults = useMemo(
    () =>
      generateBusinessIdeas({
        marginMoney: inputs.marginMoney,
        skillsText: inputs.skills,
        experience: inputs.experience,
        resources,
        village,
      }),
    [inputs.marginMoney, inputs.skills, inputs.experience, resources, village],
  );

  const feasibilityResult = useMemo(
    () =>
      checkBusinessFeasibility({
        ideaName: ideaName.trim() || pickText(template.name, inputs.language),
        targetProjectCost: activeLoan.projectCost || Math.max(80_000, inputs.marginMoney * 10),
        marginMoney: inputs.marginMoney,
        template,
        village,
        experience: inputs.experience,
        verification,
        expectedDemandLevel: demandLevel,
        monthlyFixedExpenseOverride: fixedExpenseOverride === '' ? null : Math.max(0, Number(fixedExpenseOverride) || 0),
      }),
    [ideaName, template, inputs.language, activeLoan.projectCost, inputs.marginMoney, village, inputs.experience, verification, demandLevel, fixedExpenseOverride],
  );

  const startupResult = useMemo(
    () =>
      calculateStartupCapital({
        category: calcCategory,
        scale: calcScale,
        premises: calcPremises,
        workingCapitalMonths: wcMonths,
        contingencyPct,
        availableMargin: inputs.marginMoney,
        customOverrides: itemOverrides,
      }),
    [calcCategory, calcScale, calcPremises, wcMonths, contingencyPct, inputs.marginMoney, itemOverrides],
  );

  const riskReport = useMemo(
    () =>
      assessBusinessRisks({
        template,
        loan: activeLoan,
        stress,
        experience: inputs.experience,
        verification,
        village,
      }),
    [template, activeLoan, stress, inputs.experience, verification, village],
  );

  // Grounded Narrative (instant offline fallback + optional Gemini API)
  const toolKind = tab === 'capital' ? null : tab;
  const [aiNote, setAiNote] = useState<ToolAdvisoryResponse | null>(null);

  useEffect(() => {
    if (!toolKind) {
      setAiNote(null);
      return;
    }
    const req = {
      tool: toolKind,
      language: inputs.language,
      context:
        toolKind === 'ideas'
          ? { topIdeas: ideaResults.slice(0, 3).map((r) => ({ title: r.idea.title.en, score: r.matchScore, fit: r.capitalFit })) }
          : toolKind === 'feasibility'
            ? { score: feasibilityResult.overallScore, verdict: feasibilityResult.verdict, dscr: feasibilityResult.baselineDscr }
            : { overallRisk: riskReport.overallLevel, score: riskReport.overallRiskScore, topRisks: riskReport.risks.slice(0, 3).map((r) => r.title.en) },
    };
    setAiNote(buildToolsFallback(req));
    let active = true;
    void fetchToolAdvisory(req).then((res) => {
      if (active && res.source === 'gemini') setAiNote(res);
    });
    return () => { active = false; };
  }, [toolKind, inputs.language, ideaResults, feasibilityResult.overallScore, feasibilityResult.verdict, feasibilityResult.baselineDscr, riskReport.overallLevel, riskReport.overallRiskScore, riskReport.risks]);

  const toggleResource = (id: VillageResourceId) => {
    setResources((prev) => (prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]));
  };

  return (
    <div className="mx-auto max-w-lg space-y-4 px-4 py-4 pb-24 lg:max-w-6xl lg:px-6 lg:py-6 lg:pb-12">
      <div>
        <div className="flex items-center gap-1.5 text-lg font-extrabold text-stone-900">
          <ClipboardList className="h-5 w-5 text-emerald-800" />
          <span>{strings.toolsTitle}</span>
        </div>
        <p className="mt-0.5 text-xs text-stone-600">{strings.toolsSubtitle}</p>
      </div>

      {/* 4 Tool Tabs */}
      <div className="grid grid-cols-4 gap-1 rounded-2xl bg-stone-200/70 p-1">
        {(
          [
            { id: 'ideas', label: strings.toolIdeasTab, icon: Lightbulb },
            { id: 'feasibility', label: strings.toolFeasibilityTab, icon: CheckCircle2 },
            { id: 'capital', label: strings.toolCapitalTab, icon: Calculator },
            { id: 'risk', label: strings.toolRiskTab, icon: ShieldAlert },
          ] as const
        ).map(({ id, label, icon: Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`relative flex flex-col items-center gap-0.5 rounded-xl px-1 py-2 text-[10px] font-bold transition-colors ${
                active ? 'text-emerald-800' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="tools-active-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-0 rounded-xl bg-white shadow-sm"
                />
              )}
              <Icon className="relative z-10 h-4 w-4" />
              <span className="relative z-10 truncate">{label}</span>
            </button>
          );
        })}
      </div>

      {/* Grounded Narrative Banner */}
      {aiNote && (
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs text-emerald-950">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-bold">{aiNote.headline}</div>
              <p className="mt-1 leading-relaxed">{aiNote.explanation}</p>
            </div>
            <ReadAloudButton
              text={`${aiNote.headline}. ${aiNote.explanation} ${aiNote.tips.join(' ')}`}
              language={inputs.language}
              labelListen={strings.listenBtn}
              labelStop={strings.stopListenBtn}
            />
          </div>
          <ul className="mt-2 list-inside list-disc space-y-0.5 text-[11px] text-emerald-900">
            {aiNote.tips.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </section>
      )}

      {/* TOOL 1: AI Business Idea Generator */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-3"
        >
      {tab === 'ideas' && (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm md:col-span-2 lg:col-span-3">
            <h3 className="text-sm font-bold text-stone-900">{strings.ideasTitle}</h3>
            <p className="mt-1 text-xs text-stone-500">{strings.ideasResourcesLabel}</p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {VILLAGE_RESOURCES.map((res) => {
                const active = resources.includes(res.id);
                return (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() => toggleResource(res.id)}
                    className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${
                      active ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-stone-200 bg-stone-50 text-stone-700'
                    }`}
                  >
                    {pickText(res.label, inputs.language)}
                  </button>
                );
              })}
            </div>
          </section>

          {ideaResults.map((rec) => {
            const fitStyle =
              rec.capitalFit === 'fits_now'
                ? 'bg-emerald-100 text-emerald-900'
                : rec.capitalFit === 'tight_fit'
                  ? 'bg-amber-100 text-amber-900'
                  : 'bg-stone-200 text-stone-700';
            const fitLabel =
              rec.capitalFit === 'fits_now'
                ? strings.ideasFitNow
                : rec.capitalFit === 'tight_fit'
                  ? strings.ideasTightFit
                  : strings.ideasAboveBudget;
            return (
              <article key={rec.idea.id} className="space-y-2 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-extrabold text-stone-900">{pickText(rec.idea.title, inputs.language)}</div>
                    <div className="mt-0.5 text-[11px] text-stone-500">
                      {pickText(CATEGORY_TEMPLATES[rec.idea.category].name, inputs.language)} • {formatInr(rec.idea.minProjectCost)}–{formatInr(rec.idea.maxStarterProjectCost)}
                    </div>
                  </div>
                  <div className="rounded-xl bg-emerald-50 px-2.5 py-1 text-center">
                    <div className="text-sm font-extrabold text-emerald-800">{rec.matchScore}%</div>
                  </div>
                </div>
                <p className="text-xs text-stone-700">{pickText(rec.idea.summary, inputs.language)}</p>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${fitStyle}`}>{fitLabel}</span>
                  <span className="text-[11px] text-stone-500">{pickText(rec.idea.demandNote, inputs.language)}</span>
                </div>
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(rec.idea.category);
                      setIdeaName(pickText(rec.idea.title, inputs.language));
                      setCalcCategory(rec.idea.category);
                      setTab('feasibility');
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-3 py-2 text-xs font-bold text-white"
                  >
                    <span>{strings.ideasCheckThis}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* TOOL 2: AI Business Feasibility Checker */}
      {tab === 'feasibility' && (
        <div className="space-y-3">
          <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-bold text-stone-900">{strings.feasCheckTitle}</h3>
            <div>
              <label className="block text-xs font-semibold text-stone-700">{strings.feasIdeaLabel}</label>
              <input
                type="text"
                value={ideaName}
                onChange={(e) => setIdeaName(e.target.value)}
                placeholder={pickText(template.name, inputs.language)}
                className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </div>
            <div>
              <div className="mb-1.5 text-xs font-semibold text-stone-700">{strings.feasDemandLabel}</div>
              <div className="grid grid-cols-3 gap-2">
                {(['low', 'medium', 'high'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setDemandLevel(lvl)}
                    className={`rounded-xl border py-2 text-xs font-semibold uppercase ${demandLevel === lvl ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-stone-200 text-stone-700'}`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-700">{strings.feasExpenseOverride}</label>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={fixedExpenseOverride}
                onChange={(e) => setFixedExpenseOverride(e.target.value)}
                placeholder="Auto"
                className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </section>

          <section
            className={`rounded-2xl border p-4 shadow-sm ${
              feasibilityResult.verdict === 'PRACTICAL'
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : feasibilityResult.verdict === 'CAUTION'
                  ? 'border-amber-300 bg-amber-50 text-amber-950'
                  : 'border-red-300 bg-red-50 text-red-950'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold uppercase opacity-75">{strings.toolFeasibilityTab}</div>
                <div className="text-xl font-extrabold">
                  {feasibilityResult.verdict === 'PRACTICAL'
                    ? strings.feasPractical
                    : feasibilityResult.verdict === 'CAUTION'
                      ? strings.feasCaution
                      : strings.feasNotPractical}
                </div>
              </div>
              <div className="rounded-2xl bg-white/80 px-4 py-2 text-center">
                <div className="text-2xl font-extrabold">{feasibilityResult.overallScore}</div>
                <div className="text-[10px] font-semibold opacity-70">/ 100</div>
              </div>
            </div>
          </section>

          <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            {feasibilityResult.pillars.map((p) => (
              <div key={p.id} className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>{pickText(p.label, inputs.language)}</span>
                  <span>{p.score}/100</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-stone-200">
                  <div
                    className={`h-full rounded-full ${p.status === 'strong' ? 'bg-emerald-600' : p.status === 'moderate' ? 'bg-amber-500' : 'bg-red-500'}`}
                    style={{ width: `${p.score}%` }}
                  />
                </div>
                <p className="text-[11px] text-stone-600">{pickText(p.detail, inputs.language)}</p>
              </div>
            ))}
          </section>

          {feasibilityResult.missingDataFlags.length > 0 && (
            <section className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
              <div className="font-bold">{strings.feasMissingNote}</div>
              <ul className="mt-1 list-inside list-disc space-y-0.5 text-[11px]">
                {feasibilityResult.missingDataFlags.map((m, i) => <li key={i}>{pickText(m, inputs.language)}</li>)}
              </ul>
            </section>
          )}
        </div>
      )}

      {/* TOOL 3: Startup Capital Calculator */}
      {tab === 'capital' && (
        <div className="space-y-3">
          <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-bold text-stone-900">{strings.capitalTitle}</h3>
            <div className="grid grid-cols-3 gap-1.5">
              {CATEGORY_LIST.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => { setCalcCategory(cat.id); setItemOverrides({}); }}
                  className={`rounded-xl border px-2 py-2 text-[11px] font-bold ${calcCategory === cat.id ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-stone-200 text-stone-700'}`}
                >
                  {pickText(cat.name, inputs.language).split(' ')[0]}
                </button>
              ))}
            </div>
            <div>
              <div className="mb-1 text-xs font-semibold text-stone-700">{strings.capitalScaleLabel}</div>
              <div className="grid grid-cols-3 gap-2">
                {([{ id: 'mini', label: strings.scaleMini }, { id: 'starter', label: strings.scaleStarter }, { id: 'growth', label: strings.scaleGrowth }] as const).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => { setCalcScale(s.id); setItemOverrides({}); }}
                    className={`rounded-xl border py-2 text-xs font-semibold ${calcScale === s.id ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : 'border-stone-200 text-stone-600'}`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-1 text-xs font-semibold text-stone-700">{strings.premisesLabel}</div>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => setCalcPremises('own_home')} className={`rounded-xl border py-2 text-xs font-semibold ${calcPremises === 'own_home' ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : 'border-stone-200 text-stone-600'}`}>{strings.premisesOwn}</button>
                <button type="button" onClick={() => setCalcPremises('rented')} className={`rounded-xl border py-2 text-xs font-semibold ${calcPremises === 'rented' ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : 'border-stone-200 text-stone-600'}`}>{strings.premisesRented}</button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <div className="flex justify-between"><span>{strings.wcMonthsLabel}</span><strong>{wcMonths}</strong></div>
                <input type="range" min={1} max={3} step={1} value={wcMonths} onChange={(e) => setWcMonths(Number(e.target.value))} className="mt-1 w-full accent-emerald-700" />
              </div>
              <div>
                <div className="flex justify-between"><span>{strings.contingencyPctLabel}</span><strong>{contingencyPct}%</strong></div>
                <input type="range" min={0} max={20} step={5} value={contingencyPct} onChange={(e) => setContingencyPct(Number(e.target.value))} className="mt-1 w-full accent-emerald-700" />
              </div>
            </div>
          </section>

          <section className="space-y-2 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm text-xs">
            {startupResult.items.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-2 border-b border-stone-100 pb-2">
                <span className="text-stone-700">{pickText(item.label, inputs.language)}</span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={500}
                  value={item.amount}
                  onChange={(e) => setItemOverrides((prev) => ({ ...prev, [item.id]: Math.max(0, Number(e.target.value) || 0) }))}
                  className="w-28 rounded-lg border border-stone-300 px-2 py-1 text-right font-bold"
                />
              </div>
            ))}
            <div className="flex justify-between pt-1 text-stone-600"><span>{strings.workingCapital} ({wcMonths} mo)</span><strong>{formatInr(startupResult.workingCapitalReserve)}</strong></div>
            <div className="flex justify-between text-stone-600"><span>{strings.contingency} ({contingencyPct}%)</span><strong>{formatInr(startupResult.contingencyAmount)}</strong></div>
            <div className="flex justify-between border-t border-stone-200 pt-2 text-base font-extrabold text-emerald-900">
              <span>{strings.capitalTotalLabel}</span>
              <span>{formatInr(startupResult.totalStartupRequired)}</span>
            </div>
          </section>

          <section className="space-y-2 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-emerald-50 p-2.5"><div className="text-[11px] text-emerald-800">{strings.loanAmountLabel}</div><strong className="text-sm text-emerald-900">{formatInr(startupResult.loanFit.loanAmount)}</strong></div>
              <div className="rounded-xl bg-stone-50 p-2.5"><div className="text-[11px] text-stone-500">{strings.contributionLabel}</div><strong className="text-sm">{formatInr(startupResult.loanFit.requiredUserContribution)}</strong></div>
            </div>
            <div className="flex justify-between text-stone-700"><span>{strings.quarterlyInstalmentLabel}</span><strong>{formatInrExact(startupResult.loanFit.quarterlyInstalment)}</strong></div>
            {startupResult.cashGapVsAvailable > 0 && (
              <div className="flex items-start gap-1.5 rounded-xl bg-amber-50 p-2.5 font-semibold text-amber-900">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{strings.capitalCashGap}: {formatInr(startupResult.cashGapVsAvailable)}</span>
              </div>
            )}
            <button
              type="button"
              onClick={() => onApplyToLoanPlan(calcCategory, startupResult.totalStartupRequired)}
              className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3 text-xs font-bold text-white"
            >
              <span>{strings.capitalApplyPlan}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </section>
        </div>
      )}

      {/* TOOL 4: AI Business Risk Assessment */}
      {tab === 'risk' && (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <section
            className={`rounded-2xl border p-4 shadow-sm md:col-span-2 ${
              riskReport.overallLevel === 'low'
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : riskReport.overallLevel === 'medium'
                  ? 'border-amber-300 bg-amber-50 text-amber-950'
                  : 'border-red-300 bg-red-50 text-red-950'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold uppercase opacity-75">{strings.riskOverall}</div>
                <div className="text-xl font-extrabold">
                  {riskReport.overallLevel === 'low'
                    ? strings.riskLow
                    : riskReport.overallLevel === 'medium'
                      ? strings.riskMedium
                      : strings.riskHigh}
                </div>
              </div>
              <div className="rounded-2xl bg-white/80 px-4 py-2 text-center">
                <div className="text-2xl font-extrabold">{riskReport.overallRiskScore}</div>
                <div className="text-[10px] font-semibold opacity-70">/ 100</div>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-xl bg-white/70 p-2"><strong>{strings.riskFinancial}: </strong>{riskReport.financialScore}/100</div>
              <div className="rounded-xl bg-white/70 p-2"><strong>{strings.riskOperational}: </strong>{riskReport.operationalScore}/100</div>
            </div>
          </section>

          {riskReport.risks.map((risk) => {
            const badge =
              risk.severity === 'high'
                ? 'bg-red-100 text-red-800'
                : risk.severity === 'medium'
                  ? 'bg-amber-100 text-amber-900'
                  : 'bg-emerald-100 text-emerald-800';
            return (
              <article key={risk.id} className="space-y-1.5 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm text-xs">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-extrabold text-stone-900">{pickText(risk.title, inputs.language)}</div>
                    <div className="text-[10px] uppercase tracking-wide text-stone-500">
                      {risk.domain === 'financial' ? strings.riskFinancial : strings.riskOperational}
                    </div>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${badge}`}>
                    {risk.severity === 'high' ? strings.riskHigh : risk.severity === 'medium' ? strings.riskMedium : strings.riskLow}
                  </span>
                </div>
                <p className="text-stone-700">{pickText(risk.trigger, inputs.language)}</p>
                <div className="rounded-xl bg-stone-50 p-2.5 text-stone-800">
                  <strong>{strings.riskMitigationLabel} </strong>
                  {pickText(risk.mitigation, inputs.language)}
                </div>
              </article>
            );
          })}
        </div>
      )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
