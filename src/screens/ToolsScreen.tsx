import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  BusinessFeasibilityIcon,
  BusinessPlanningIcon,
  InvestmentIcon,
  RiskAnalysisIcon,
} from '../components/icons/index.ts';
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
  const [resources, setResources] = useState<VillageResourceId[]>([
    'reliable_water_power',
    'smartphone_whatsapp',
  ]);
  const [ideaName, setIdeaName] = useState<string>('');
  const [demandLevel, setDemandLevel] = useState<'low' | 'medium' | 'high'>('medium');
  const [fixedExpenseOverride, setFixedExpenseOverride] = useState<string>('');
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
        monthlyFixedExpenseOverride:
          fixedExpenseOverride === '' ? null : Math.max(0, Number(fixedExpenseOverride) || 0),
      }),
    [
      ideaName,
      template,
      inputs.language,
      activeLoan.projectCost,
      inputs.marginMoney,
      village,
      inputs.experience,
      verification,
      demandLevel,
      fixedExpenseOverride,
    ],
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
          ? {
              topIdeas: ideaResults.slice(0, 3).map((r) => ({
                title: r.idea.title.en,
                score: r.matchScore,
                fit: r.capitalFit,
              })),
            }
          : toolKind === 'feasibility'
            ? {
                score: feasibilityResult.overallScore,
                verdict: feasibilityResult.verdict,
                dscr: feasibilityResult.baselineDscr,
              }
            : {
                overallRisk: riskReport.overallLevel,
                score: riskReport.overallRiskScore,
                topRisks: riskReport.risks.slice(0, 3).map((r) => r.title.en),
              },
    };
    setAiNote(buildToolsFallback(req));
    let active = true;
    void fetchToolAdvisory(req).then((res) => {
      if (active && res.source === 'gemini') setAiNote(res);
    });
    return () => {
      active = false;
    };
  }, [
    toolKind,
    inputs.language,
    ideaResults,
    feasibilityResult.overallScore,
    feasibilityResult.verdict,
    feasibilityResult.baselineDscr,
    riskReport.overallLevel,
    riskReport.overallRiskScore,
    riskReport.risks,
  ]);

  const toggleResource = (id: VillageResourceId) => {
    setResources((prev) => (prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]));
  };

  return (
    <div className="mx-auto max-w-lg space-y-6 px-4 py-6 pb-24 lg:max-w-6xl lg:px-8 lg:py-10 lg:pb-16">
      <div className="border-b border-[#E4E1D9] pb-4">
        <div className="gs-section-eyebrow">Workbook</div>
        <h1 className="mt-1 text-2xl font-bold text-stone-900 sm:text-3xl">{strings.toolsTitle}</h1>
        <p className="mt-1 text-sm text-stone-600">{strings.toolsSubtitle}</p>
      </div>

      {/* Crisp Underline Tabs (no grey-box-in-box pill soup) */}
      <div className="flex overflow-x-auto border-b border-stone-300">
        {(
          [
            { id: 'ideas', label: strings.toolIdeasTab, icon: BusinessPlanningIcon },
            { id: 'feasibility', label: strings.toolFeasibilityTab, icon: BusinessFeasibilityIcon },
            { id: 'capital', label: strings.toolCapitalTab, icon: InvestmentIcon },
            { id: 'risk', label: strings.toolRiskTab, icon: RiskAnalysisIcon },
          ] as const
        ).map(({ id, label, icon: Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`-mb-px inline-flex items-center gap-1.5 whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5 ${
                active
                  ? 'border-[#174C3C] text-[#174C3C]'
                  : 'border-transparent text-stone-500 hover:border-stone-300 hover:text-stone-900'
              }`}
            >
              <Icon size={16} animation="nav" active={active} inheritColor={!active} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Brief Note Strip */}
      {aiNote && (
        <div className="flex flex-wrap items-start justify-between gap-3 border-l-2 border-[#14532D] bg-white px-4 py-3 text-sm">
          <div>
            <div className="font-bold text-stone-900">{aiNote.headline}</div>
            <p className="mt-0.5 text-xs text-stone-600">{aiNote.explanation}</p>
          </div>
          <ReadAloudButton
            text={`${aiNote.headline}. ${aiNote.explanation} ${aiNote.tips.join(' ')}`}
            language={inputs.language}
            labelListen={strings.listenBtn}
            labelStop={strings.stopListenBtn}
          />
        </div>
      )}

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={tab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
        >
          {/* TAB 1: Find a Suitable Business (Clean Table / Ledger List) */}
          {tab === 'ideas' && (
            <div className="space-y-6">
              <div>
                <div className="gs-label">{strings.ideasResourcesLabel}</div>
                <div className="flex flex-wrap gap-2">
                  {VILLAGE_RESOURCES.map((res) => {
                    const active = resources.includes(res.id);
                    return (
                      <button
                        key={res.id}
                        type="button"
                        onClick={() => toggleResource(res.id)}
                        className={`min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[#14532D] bg-[#14532D] text-white'
                            : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        {pickText(res.label, inputs.language)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="divide-y divide-stone-200 border-t border-b border-stone-300 bg-white">
                {ideaResults.map((rec) => {
                  const fitColor =
                    rec.capitalFit === 'fits_now'
                      ? 'text-[#14532D]'
                      : rec.capitalFit === 'tight_fit'
                        ? 'text-[#9A3412]'
                        : 'text-stone-500';
                  const fitLabel =
                    rec.capitalFit === 'fits_now'
                      ? strings.ideasFitNow
                      : rec.capitalFit === 'tight_fit'
                        ? strings.ideasTightFit
                        : strings.ideasAboveBudget;
                  return (
                    <div
                      key={rec.idea.id}
                      className="grid grid-cols-1 items-center gap-3 px-4 py-4 md:grid-cols-12"
                    >
                      <div className="md:col-span-6">
                        <div className="flex items-baseline gap-2">
                          <h3 className="text-sm font-bold text-stone-900">
                            {pickText(rec.idea.title, inputs.language)}
                          </h3>
                          <span className={`text-[11px] font-semibold ${fitColor}`}>
                            · {fitLabel}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-stone-600">
                          {pickText(rec.idea.summary, inputs.language)}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-xs tabular-nums md:col-span-3 md:justify-end">
                        <div>
                          <div className="text-[10px] uppercase tracking-wide text-stone-400">Range</div>
                          <div className="font-semibold text-stone-800">
                            {formatInr(rec.idea.minProjectCost)}–{formatInr(rec.idea.maxStarterProjectCost)}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[10px] uppercase tracking-wide text-stone-400">Match</div>
                          <div className="font-bold text-[#14532D]">{rec.matchScore}%</div>
                        </div>
                      </div>
                      <div className="md:col-span-3 md:text-right">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectCategory(rec.idea.category);
                            setIdeaName(pickText(rec.idea.title, inputs.language));
                            setCalcCategory(rec.idea.category);
                            setTab('feasibility');
                          }}
                          className="gs-btn-secondary min-h-[38px] w-full px-3 py-1.5 text-xs md:w-auto"
                        >
                          <span>{strings.ideasCheckThis}</span>
                          <ArrowRightIcon size={14} animation="hover" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: Will This Work Here? (2-column Controls | Score Ledger) */}
          {tab === 'feasibility' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <h2 className="border-b border-stone-300 pb-2 text-base font-bold text-stone-900">
                  {strings.feasCheckTitle}
                </h2>
                <div>
                  <label className="gs-label">{strings.feasIdeaLabel}</label>
                  <input
                    type="text"
                    value={ideaName}
                    onChange={(e) => setIdeaName(e.target.value)}
                    placeholder={pickText(template.name, inputs.language)}
                    className="gs-input"
                  />
                </div>
                <div>
                  <div className="gs-label">{strings.feasDemandLabel}</div>
                  <div className="grid grid-cols-3 divide-x divide-stone-200 overflow-hidden rounded-md border border-stone-300">
                    {(['low', 'medium', 'high'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setDemandLevel(lvl)}
                        className={`min-h-[42px] text-xs font-semibold uppercase ${
                          demandLevel === lvl
                            ? 'bg-[#14532D] text-white'
                            : 'bg-white text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="gs-label">{strings.feasExpenseOverride}</label>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    value={fixedExpenseOverride}
                    onChange={(e) => setFixedExpenseOverride(e.target.value)}
                    placeholder="Auto"
                    className="gs-input tabular-nums"
                  />
                </div>
              </div>

              <div className="space-y-5 lg:col-span-7">
                <div
                  className={`flex items-baseline justify-between border-l-4 bg-white p-5 border border-[#E4E1D9] ${
                    feasibilityResult.verdict === 'PRACTICAL'
                      ? 'border-l-[#14532D]'
                      : feasibilityResult.verdict === 'CAUTION'
                        ? 'border-l-[#B45309]'
                        : 'border-l-[#991B1B]'
                  }`}
                >
                  <div>
                    <div className="gs-section-eyebrow">Assessment</div>
                    <div className="mt-1 text-2xl font-bold text-stone-900">
                      {feasibilityResult.verdict === 'PRACTICAL'
                        ? strings.feasPractical
                        : feasibilityResult.verdict === 'CAUTION'
                          ? strings.feasCaution
                          : strings.feasNotPractical}
                    </div>
                  </div>
                  <div className="text-right tabular-nums">
                    <span className="text-3xl font-bold text-stone-900">
                      {feasibilityResult.overallScore}
                    </span>
                    <span className="text-sm text-stone-400"> / 100</span>
                  </div>
                </div>

                <div className="divide-y divide-stone-200 border-t border-b border-stone-200 bg-white px-4">
                  {feasibilityResult.pillars.map((p) => (
                    <div key={p.id} className="space-y-1.5 py-3.5">
                      <div className="flex justify-between text-sm font-semibold">
                        <span>{pickText(p.label, inputs.language)}</span>
                        <span className="tabular-nums">{p.score}/100</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden bg-stone-200">
                        <div
                          className={`h-full ${
                            p.status === 'strong'
                              ? 'bg-[#14532D]'
                              : p.status === 'moderate'
                                ? 'bg-[#B45309]'
                                : 'bg-[#991B1B]'
                          }`}
                          style={{ width: `${p.score}%` }}
                        />
                      </div>
                      <p className="text-xs text-stone-600">{pickText(p.detail, inputs.language)}</p>
                    </div>
                  ))}
                </div>

                {feasibilityResult.missingDataFlags.length > 0 && (
                  <div className="border-l-2 border-[#B45309] bg-[#FDF6EE] px-4 py-3 text-xs text-[#9A3412]">
                    <div className="font-bold">{strings.feasMissingNote}</div>
                    <ul className="mt-1 list-inside list-disc space-y-0.5">
                      {feasibilityResult.missingDataFlags.map((m, i) => (
                        <li key={i}>{pickText(m, inputs.language)}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: Starting Cost Sheet (2-column Controls | Editable Cost Table) */}
          {tab === 'capital' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <h2 className="border-b border-stone-300 pb-2 text-base font-bold text-stone-900">
                  {strings.capitalTitle}
                </h2>
                <div>
                  <div className="gs-label">{strings.categoryLabel}</div>
                  <div className="grid grid-cols-3 divide-x divide-stone-200 overflow-hidden rounded-md border border-stone-300">
                    {CATEGORY_LIST.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setCalcCategory(cat.id);
                          setItemOverrides({});
                        }}
                        className={`min-h-[42px] px-2 text-xs font-semibold ${
                          calcCategory === cat.id
                            ? 'bg-[#14532D] text-white'
                            : 'bg-white text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        {pickText(cat.name, inputs.language).split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="gs-label">{strings.capitalScaleLabel}</div>
                  <div className="grid grid-cols-3 divide-x divide-stone-200 overflow-hidden rounded-md border border-stone-300">
                    {(
                      [
                        { id: 'mini', label: strings.scaleMini },
                        { id: 'starter', label: strings.scaleStarter },
                        { id: 'growth', label: strings.scaleGrowth },
                      ] as const
                    ).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setCalcScale(s.id);
                          setItemOverrides({});
                        }}
                        className={`min-h-[42px] text-xs font-semibold ${
                          calcScale === s.id
                            ? 'bg-[#14532D] text-white'
                            : 'bg-white text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="gs-label">{strings.premisesLabel}</div>
                  <div className="grid grid-cols-2 divide-x divide-stone-200 overflow-hidden rounded-md border border-stone-300">
                    <button
                      type="button"
                      onClick={() => setCalcPremises('own_home')}
                      className={`min-h-[42px] text-xs font-semibold ${
                        calcPremises === 'own_home' ? 'bg-[#14532D] text-white' : 'bg-white text-stone-700'
                      }`}
                    >
                      {strings.premisesOwn}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalcPremises('rented')}
                      className={`min-h-[42px] text-xs font-semibold ${
                        calcPremises === 'rented' ? 'bg-[#14532D] text-white' : 'bg-white text-stone-700'
                      }`}
                    >
                      {strings.premisesRented}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="flex justify-between">
                      <span>{strings.wcMonthsLabel}</span>
                      <strong className="tabular-nums">{wcMonths}</strong>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={3}
                      step={1}
                      value={wcMonths}
                      onChange={(e) => setWcMonths(Number(e.target.value))}
                      className="mt-1.5 w-full accent-[#14532D]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between">
                      <span>{strings.contingencyPctLabel}</span>
                      <strong className="tabular-nums">{contingencyPct}%</strong>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={20}
                      step={5}
                      value={contingencyPct}
                      onChange={(e) => setContingencyPct(Number(e.target.value))}
                      className="mt-1.5 w-full accent-[#14532D]"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-7">
                <div className="divide-y divide-stone-200 border border-stone-300 bg-white px-4">
                  {startupResult.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-4 py-3 text-sm">
                      <span className="text-stone-700">{pickText(item.label, inputs.language)}</span>
                      <input
                        type="number"
                        inputMode="numeric"
                        min={0}
                        step={500}
                        value={item.amount}
                        onChange={(e) =>
                          setItemOverrides((prev) => ({
                            ...prev,
                            [item.id]: Math.max(0, Number(e.target.value) || 0),
                          }))
                        }
                        className="gs-input min-h-[38px] w-32 text-right font-bold tabular-nums"
                      />
                    </div>
                  ))}
                  <div className="flex justify-between py-2.5 text-xs text-stone-600 tabular-nums">
                    <span>{strings.workingCapital} ({wcMonths} mo)</span>
                    <strong className="text-stone-900">{formatInr(startupResult.workingCapitalReserve)}</strong>
                  </div>
                  <div className="flex justify-between py-2.5 text-xs text-stone-600 tabular-nums">
                    <span>{strings.contingency} ({contingencyPct}%)</span>
                    <strong className="text-stone-900">{formatInr(startupResult.contingencyAmount)}</strong>
                  </div>
                  <div className="flex justify-between bg-[#F2F6F3] -mx-4 px-4 py-3.5 text-base font-bold text-[#14532D] tabular-nums">
                    <span>{strings.capitalTotalLabel}</span>
                    <span>{formatInr(startupResult.totalStartupRequired)}</span>
                  </div>
                </div>

                <dl className="grid grid-cols-3 divide-x divide-stone-200 border border-stone-200 bg-white text-center text-xs tabular-nums">
                  <div className="p-3">
                    <dt className="text-stone-500">{strings.loanAmountLabel}</dt>
                    <dd className="mt-0.5 text-sm font-bold text-[#14532D]">
                      {formatInr(startupResult.loanFit.loanAmount)}
                    </dd>
                  </div>
                  <div className="p-3">
                    <dt className="text-stone-500">{strings.contributionLabel}</dt>
                    <dd className="mt-0.5 text-sm font-bold text-stone-900">
                      {formatInr(startupResult.loanFit.requiredUserContribution)}
                    </dd>
                  </div>
                  <div className="p-3">
                    <dt className="text-stone-500">EMI / 3 mo</dt>
                    <dd className="mt-0.5 text-sm font-bold text-stone-900">
                      {formatInrExact(startupResult.loanFit.quarterlyInstalment)}
                    </dd>
                  </div>
                </dl>

                {startupResult.cashGapVsAvailable > 0 && (
                  <p className="flex items-start gap-2 border-l-2 border-[#B45309] bg-[#FDF6EE] px-4 py-2.5 text-xs font-semibold text-[#9A3412]">
                    <AlertTriangleIcon size={16} className="mt-0.5 shrink-0" />
                    <span>
                      {strings.capitalCashGap}: {formatInr(startupResult.cashGapVsAvailable)}
                    </span>
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => onApplyToLoanPlan(calcCategory, startupResult.totalStartupRequired)}
                  className="gs-btn-primary w-full"
                >
                  <span>{strings.capitalApplyPlan}</span>
                  <ArrowRightIcon size={16} animation="hover" />
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: What Could Go Wrong? (Clean Risk Register Table) */}
          {tab === 'risk' && (
            <div className="space-y-6">
              <div
                className={`flex flex-wrap items-center justify-between gap-4 border border-[#E4E1D9] border-l-4 bg-white p-5 ${
                  riskReport.overallLevel === 'low'
                    ? 'border-l-[#14532D]'
                    : riskReport.overallLevel === 'medium'
                      ? 'border-l-[#B45309]'
                      : 'border-l-[#991B1B]'
                }`}
              >
                <div>
                  <div className="gs-section-eyebrow">{strings.riskOverall}</div>
                  <div className="mt-1 text-2xl font-bold text-stone-900">
                    {riskReport.overallLevel === 'low'
                      ? strings.riskLow
                      : riskReport.overallLevel === 'medium'
                        ? strings.riskMedium
                        : strings.riskHigh}
                  </div>
                </div>
                <div className="flex items-center gap-6 text-xs tabular-nums">
                  <div>
                    <div className="text-stone-500">{strings.riskFinancial}</div>
                    <div className="text-lg font-bold text-stone-900">{riskReport.financialScore}/100</div>
                  </div>
                  <div>
                    <div className="text-stone-500">{strings.riskOperational}</div>
                    <div className="text-lg font-bold text-stone-900">{riskReport.operationalScore}/100</div>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-stone-200 border-t border-b border-stone-300 bg-white">
                {riskReport.risks.map((risk) => {
                  const sevText =
                    risk.severity === 'high'
                      ? 'text-[#991B1B]'
                      : risk.severity === 'medium'
                        ? 'text-[#9A3412]'
                        : 'text-[#14532D]';
                  return (
                    <div
                      key={risk.id}
                      className="grid grid-cols-1 gap-2 px-4 py-4 md:grid-cols-12 md:items-start md:gap-4"
                    >
                      <div className="md:col-span-3">
                        <div className="text-sm font-bold text-stone-900">
                          {pickText(risk.title, inputs.language)}
                        </div>
                        <div className="mt-0.5 text-[11px] text-stone-500">
                          {risk.domain === 'financial' ? strings.riskFinancial : strings.riskOperational}{' '}
                          · <span className={`font-bold uppercase ${sevText}`}>{risk.severity}</span>
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed text-stone-600 md:col-span-4">
                        {pickText(risk.trigger, inputs.language)}
                      </p>
                      <p className="text-xs leading-relaxed text-stone-800 md:col-span-5">
                        <strong className="text-stone-900">{strings.riskMitigationLabel} </strong>
                        {pickText(risk.mitigation, inputs.language)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
