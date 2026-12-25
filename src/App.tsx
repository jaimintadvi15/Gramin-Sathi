import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  BusinessFeasibilityIcon,
  BusinessPlanningIcon,
  DocumentsIcon,
  GraminSaathiMark,
  LoanCalculatorIcon,
  NavigationIcon,
} from './components/icons/index.ts';
import { ANAND_DISTRICT_DATA } from './data/pilotDistrict/anand.ts';
import { CATEGORY_TEMPLATES } from './data/categoryTemplates/index.ts';
import type {
  AdvisoryNarrative,
  BusinessCategoryId,
  Language,
  LocalVerificationInput,
  MoratoriumInterestMode,
  RealNumbersInput,
  UserInputs,
} from './data/types.ts';
import { calculateLoan } from './domain/financialEngine.ts';
import {
  buildProjectCostBreakdown,
  estimateOperatingEconomics,
  estimateRightSizedProject,
  resolveCompetitorProfile,
} from './domain/unitEconomics.ts';
import {
  EMPTY_REAL_NUMBERS,
  applyRealNumbersToEconomics,
} from './domain/realNumbers.ts';
import { runStressTest } from './domain/stressTest.ts';
import { evaluateVerdict } from './domain/verdictEngine.ts';
import { generateBalanceSheet } from './domain/balanceSheet.ts';
import { fetchAdvisoryNarrative } from './services/advisoryClient.ts';
import { buildDeterministicNarrative } from '../server/advisoryPrompt.ts';
import { loadAppState, saveAppState } from './services/storageService.ts';
import { UI_STRINGS } from './i18n/index.ts';
import { WelcomeScreen } from './screens/WelcomeScreen.tsx';
import { IntakeScreen } from './screens/IntakeScreen.tsx';
import { VerifyScreen } from './screens/VerifyScreen.tsx';
import { VerdictHubScreen } from './screens/VerdictHubScreen.tsx';
import { ToolsScreen } from './screens/ToolsScreen.tsx';
import { FeasibilityScreen } from './screens/FeasibilityScreen.tsx';
import { FinancialScreen } from './screens/FinancialScreen.tsx';
import { SummaryExportScreen } from './screens/SummaryExportScreen.tsx';
import { AppBackdrop, type BackdropVariant } from './components/AppBackdrop.tsx';

type AppRoute = 'welcome' | 'intake' | 'verify' | 'hub' | 'tools' | 'feasibility' | 'finance' | 'export';

const DEFAULT_INPUTS: UserInputs = {
  language: 'en',
  blockId: 'anand',
  villageId: 'samarkha',
  customVillageName: '',
  marginMoney: 10_000,
  category: 'dairy',
  skills: '',
  experience: 'beginner',
};

const DEFAULT_VERIFICATION: LocalVerificationInput = {
  skipped: true,
  nearbyCompetitors: null,
  hasRegularSupplier: null,
  hasConfirmedBuyer: null,
  leanMonthsCount: null,
  notes: '',
  verifiedAt: null,
};

export default function App() {
  const saved = useMemo(() => loadAppState(), []);
  const [route, setRoute] = useState<AppRoute>('welcome');
  const [inputs, setInputs] = useState<UserInputs>(saved?.inputs ?? DEFAULT_INPUTS);
  const [verification, setVerification] = useState<LocalVerificationInput>(saved?.verification ?? DEFAULT_VERIFICATION);
  const [moratoriumMode, setMoratoriumMode] = useState<MoratoriumInterestMode>(saved?.moratoriumMode ?? 'pay_as_due');
  const [useRecommendedSize, setUseRecommendedSize] = useState<boolean>(saved?.useRecommendedSize ?? true);
  const [customLeanSeasonPct, setCustomLeanSeasonPct] = useState<number | null>(saved?.customLeanSeasonPct ?? null);
  const [checkedDocIds, setCheckedDocIds] = useState<string[]>(saved?.checkedDocIds ?? []);
  const [applicantName, setApplicantName] = useState<string>(saved?.applicantName ?? '');
  const [startupTargetOverride, setStartupTargetOverride] = useState<number | null>(null);
  const [realNumbers, setRealNumbers] = useState<RealNumbersInput>(saved?.realNumbers ?? EMPTY_REAL_NUMBERS);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route]);

  const strings = UI_STRINGS[inputs.language];
  const district = ANAND_DISTRICT_DATA;
  const baseTemplate = CATEGORY_TEMPLATES[inputs.category];
  const customLabel = inputs.customBusinessName?.trim();
  const template = useMemo(
    () =>
      customLabel
        ? {
            ...baseTemplate,
            name: { en: customLabel, hi: customLabel, gu: customLabel },
          }
        : baseTemplate,
    [baseTemplate, customLabel],
  );
  const village = useMemo(() => district.villages.find((v) => v.id === inputs.villageId), [district.villages, inputs.villageId]);
  const block = useMemo(() => district.blocks.find((b) => b.id === inputs.blockId) ?? district.blocks[0], [district.blocks, inputs.blockId]);
  const displayVillageName = village?.name ?? (inputs.customVillageName.trim() || `${block.name} (Village)`);

  useEffect(() => {
    saveAppState({ inputs, verification, moratoriumMode, checkedDocIds, applicantName, useRecommendedSize, customLeanSeasonPct, realNumbers });
  }, [inputs, verification, moratoriumMode, checkedDocIds, applicantName, useRecommendedSize, customLeanSeasonPct, realNumbers]);

  const maxLoan = useMemo(() => calculateLoan(inputs.marginMoney, { moratoriumMode }), [inputs.marginMoney, moratoriumMode]);
  const competitors = useMemo(() => resolveCompetitorProfile(village, inputs.category, verification), [village, inputs.category, verification]);
  const rightSized = useMemo(
    () => estimateRightSizedProject(maxLoan.maxProjectCostFromMargin, template, village, inputs.experience, verification),
    [maxLoan.maxProjectCostFromMargin, template, village, inputs.experience, verification],
  );

  const effectiveTargetProjectCost =
    startupTargetOverride !== null
      ? startupTargetOverride
      : maxLoan.status === 'NEITHER_SCHEME_APPLIES'
        ? maxLoan.maxProjectCostFromMargin
        : useRecommendedSize
          ? rightSized.recommendedProjectCost
          : maxLoan.maxProjectCostFromMargin;

  const activeLoan = useMemo(
    () => calculateLoan(inputs.marginMoney, { moratoriumMode, targetProjectCost: effectiveTargetProjectCost }),
    [inputs.marginMoney, moratoriumMode, effectiveTargetProjectCost],
  );

  const breakdown = useMemo(() => buildProjectCostBreakdown(activeLoan.projectCost, template), [activeLoan.projectCost, template]);
  const baseEconomics = useMemo(
    () =>
      estimateOperatingEconomics(activeLoan.projectCost, template, {
        density: competitors.density,
        experience: inputs.experience,
        hasConfirmedBuyer: verification.hasConfirmedBuyer,
        hasRegularSupplier: verification.hasRegularSupplier,
      }),
    [activeLoan.projectCost, template, competitors.density, inputs.experience, verification.hasConfirmedBuyer, verification.hasRegularSupplier],
  );

  const effectiveEconomicsResult = useMemo(
    () => applyRealNumbersToEconomics(baseEconomics, realNumbers, template),
    [baseEconomics, realNumbers, template],
  );
  const economics = effectiveEconomicsResult.economics;

  const leanSeasonPct = customLeanSeasonPct ?? template.defaultLeanSeasonRevenuePct;
  const stress = useMemo(() => runStressTest(activeLoan, economics, leanSeasonPct), [activeLoan, economics, leanSeasonPct]);
  const balanceSheet = useMemo(
    () => generateBalanceSheet(activeLoan, breakdown, economics),
    [activeLoan, breakdown, economics],
  );
  const verdict = useMemo(
    () => evaluateVerdict({ category: inputs.category, loan: activeLoan, stress, rightSized, competitorDensity: competitors.density, verification }),
    [inputs.category, activeLoan, stress, rightSized, competitors.density, verification],
  );

  const instantNarrative = useMemo(
    () =>
      buildDeterministicNarrative({
        language: inputs.language,
        village,
        customVillageName: inputs.customVillageName,
        template,
        loan: activeLoan,
        stress,
        verdict,
        competitorCount: competitors.count,
        verification,
        maxEligibleProjectCost: maxLoan.maxProjectCostFromMargin,
      }),
    [inputs.language, village, inputs.customVillageName, template, activeLoan, stress, verdict, competitors.count, verification, maxLoan.maxProjectCostFromMargin],
  );

  const [remoteNarrative, setRemoteNarrative] = useState<AdvisoryNarrative | null>(null);
  useEffect(() => {
    if (route !== 'hub') return;
    let active = true;
    setRemoteNarrative(null);
    void fetchAdvisoryNarrative({
      language: inputs.language,
      village,
      customVillageName: inputs.customVillageName,
      blockName: block.name,
      districtName: district.districtName,
      template,
      skills: inputs.skills,
      experience: inputs.experience,
      loan: activeLoan,
      stress,
      verdict,
      competitorCount: competitors.count,
      verification,
      maxEligibleProjectCost: maxLoan.maxProjectCostFromMargin,
    }).then((res) => {
      if (active && res.source === 'gemini') setRemoteNarrative(res);
    });
    return () => { active = false; };
  }, [route, inputs.language, inputs.skills, inputs.experience, inputs.customVillageName, village, block.name, district.districtName, template, activeLoan, stress, verdict, competitors.count, verification, maxLoan.maxProjectCostFromMargin]);

  const narrative = remoteNarrative ?? instantNarrative;
  const isReportView = route === 'hub' || route === 'tools' || route === 'feasibility' || route === 'finance' || route === 'export';

  const backdropVariant: BackdropVariant =
    route === 'hub'
      ? 'verdict'
      : route === 'tools'
        ? 'planner'
        : route === 'feasibility'
          ? 'local'
          : route === 'finance'
            ? 'loan'
            : route === 'export'
              ? 'summary'
              : route === 'intake' || route === 'verify'
                ? 'form'
                : 'default';

  const updateInputs = (patch: Partial<UserInputs>) => {
    setInputs((prev) => {
      const next = { ...prev, ...patch };
      if (patch.category && patch.category !== prev.category) {
        setCustomLeanSeasonPct(null);
        setStartupTargetOverride(null);
      }
      if (patch.marginMoney !== undefined) {
        setStartupTargetOverride(null);
      }
      return next;
    });
  };

  const applyFromStartupCalc = (category: BusinessCategoryId, targetCost: number) => {
    setInputs((prev) => ({ ...prev, category }));
    setStartupTargetOverride(targetCost);
    setRoute('finance');
  };

  return (
    <MotionConfig reducedMotion="user">
      <AppBackdrop variant={backdropVariant} showContours={route !== 'welcome'}>
        {isReportView && (
          <header className="no-print gs-nav-shell sticky top-0 z-20 border-b">
            <div className="mx-auto flex max-w-lg items-center justify-between gap-4 px-4 lg:max-w-6xl lg:px-8">
              <button
                type="button"
                onClick={() => setRoute('welcome')}
                className="flex shrink-0 items-center gap-2 py-3.5 text-sm font-extrabold tracking-tight text-[#26332D]"
              >
                <GraminSaathiMark size={28} animation="draw" />
                <span>{strings.appName}</span>
              </button>

              {/* Desktop inline editorial tabs */}
              <nav className="hidden h-full items-stretch gap-6 lg:flex">
                {(
                  [
                    { id: 'hub', label: strings.navHub, icon: NavigationIcon },
                    { id: 'tools', label: strings.navTools, icon: BusinessPlanningIcon },
                    { id: 'feasibility', label: strings.navFeasibility, icon: BusinessFeasibilityIcon },
                    { id: 'finance', label: strings.navFinance, icon: LoanCalculatorIcon },
                    { id: 'export', label: strings.navExport, icon: DocumentsIcon },
                  ] as const
                ).map(({ id, label, icon: Icon }) => {
                  const active = route === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setRoute(id)}
                      className={`relative flex items-center gap-1.5 border-b-2 py-4 text-[13px] font-semibold transition-colors ${
                        active
                          ? 'border-[#174C3C] text-[#174C3C]'
                          : 'border-transparent text-[#777F79] hover:border-[#D4D4CA] hover:text-[#26332D]'
                      }`}
                    >
                      <Icon
                        size={18}
                        animation="nav"
                        active={active}
                        inheritColor={!active}
                      />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="flex shrink-0 items-center divide-x divide-[#E5E5DE] overflow-hidden rounded-lg border border-[#D4D4CA] bg-white">
                {(['gu', 'hi', 'en'] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => updateInputs({ language: lang })}
                    className={`px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      inputs.language === lang
                        ? 'bg-[#174C3C] text-white'
                        : 'bg-white text-[#505B55] hover:bg-[#F2F6F1]'
                    }`}
                  >
                    {lang === 'gu' ? 'ગુ' : lang === 'hi' ? 'हि' : 'EN'}
                  </button>
                ))}
              </div>
            </div>
          </header>
        )}

      <main>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={route}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
          >
            {route === 'welcome' && (
              <WelcomeScreen
                inputs={inputs}
                district={district}
                strings={strings}
                hasSavedPlan={Boolean(saved)}
                onChangeInputs={updateInputs}
                onStartQuick={() => setRoute('verify')}
                onOpenFullIntake={() => setRoute('intake')}
                onResume={() => setRoute('hub')}
                onOpenTools={() => setRoute('tools')}
              />
            )}
            {route === 'intake' && <IntakeScreen inputs={inputs} district={district} strings={strings} onChange={updateInputs} onBack={() => setRoute('welcome')} onNext={() => setRoute('verify')} />}
            {route === 'verify' && (
              <VerifyScreen
                language={inputs.language}
                villageName={displayVillageName}
                verification={verification}
                strings={strings}
                onChange={(patch) => setVerification((prev) => ({ ...prev, ...patch }))}
                onBack={() => setRoute('intake')}
                onSkip={() => { setVerification((prev) => ({ ...prev, skipped: true })); setRoute('hub'); }}
                onConfirm={() => { setVerification((prev) => ({ ...prev, skipped: false, verifiedAt: new Date().toISOString() })); setRoute('hub'); }}
              />
            )}
            {route === 'hub' && (
              <VerdictHubScreen
                language={inputs.language}
                villageName={displayVillageName}
                strings={strings}
                verdict={verdict}
                activeLoan={activeLoan}
                maxLoan={maxLoan}
                rightSized={rightSized}
                narrative={narrative}
                useRecommendedSize={useRecommendedSize}
                onToggleSize={(useRec) => { setStartupTargetOverride(null); setUseRecommendedSize(useRec); }}
                economics={economics}
                dataSource={effectiveEconomicsResult.activeSource}
                onOpenVerify={() => setRoute('verify')}
                onOpenTools={() => setRoute('tools')}
                onGoFeasibility={() => setRoute('feasibility')}
                onGoFinance={() => setRoute('finance')}
                onGoExport={() => setRoute('export')}
              />
            )}
            {route === 'tools' && (
              <ToolsScreen
                inputs={inputs}
                village={village}
                verification={verification}
                activeLoan={activeLoan}
                stress={stress}
                strings={strings}
                onSelectCategory={(category) => updateInputs({ category })}
                onApplyToLoanPlan={applyFromStartupCalc}
              />
            )}
            {route === 'feasibility' && (
              <FeasibilityScreen
                language={inputs.language}
                strings={strings}
                district={district}
                village={village}
                customVillageName={inputs.customVillageName}
                template={template}
                competitors={competitors}
                onOpenVerify={() => setRoute('verify')}
              />
            )}
            {route === 'finance' && (
              <FinancialScreen
                language={inputs.language}
                strings={strings}
                template={template}
                loan={activeLoan}
                maxLoan={maxLoan}
                useRecommendedSize={useRecommendedSize}
                onToggleSize={(useRec) => { setStartupTargetOverride(null); setUseRecommendedSize(useRec); }}
                moratoriumMode={moratoriumMode}
                onChangeMoratoriumMode={setMoratoriumMode}
                breakdown={breakdown}
                economics={economics}
                realNumbers={realNumbers}
                activeEconomicsSource={effectiveEconomicsResult.activeSource}
                onChangeRealNumbers={setRealNumbers}
                stress={stress}
                balanceSheet={balanceSheet}
                leanSeasonPct={leanSeasonPct}
                onChangeLeanSeasonPct={setCustomLeanSeasonPct}
                onOpenBalanceSheetPdf={() => setRoute('export')}
              />
            )}
            {route === 'export' && (
              <SummaryExportScreen
                language={inputs.language}
                strings={strings}
                villageName={displayVillageName}
                blockName={block.name}
                districtName={district.districtName}
                applicantName={applicantName}
                onChangeApplicantName={setApplicantName}
                template={template}
                loan={activeLoan}
                stress={stress}
                verdict={verdict}
                balanceSheet={balanceSheet}
                checkedDocIds={checkedDocIds}
                onToggleDoc={(docId) => setCheckedDocIds((prev) => (prev.includes(docId) ? prev.filter((id) => id !== docId) : [...prev, docId]))}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {isReportView && (
        <nav className="no-print gs-nav-shell fixed inset-x-0 bottom-0 z-20 border-t lg:hidden">
          <div className="mx-auto grid max-w-lg grid-cols-5">
            {(
              [
                { id: 'hub', label: strings.navHub, icon: NavigationIcon },
                { id: 'tools', label: strings.navTools, icon: BusinessPlanningIcon },
                { id: 'feasibility', label: strings.navFeasibility, icon: BusinessFeasibilityIcon },
                { id: 'finance', label: strings.navFinance, icon: LoanCalculatorIcon },
                { id: 'export', label: strings.navExport, icon: DocumentsIcon },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = route === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setRoute(id)}
                  className={`relative flex flex-col items-center gap-1 py-2.5 text-[10px] font-semibold transition-colors ${
                    active ? '-mt-px border-t-2 border-[#174C3C] bg-[#F2F6F1]/70 text-[#174C3C]' : 'text-[#777F79] hover:text-[#26332D]'
                  }`}
                >
                  <Icon
                    size={20}
                    animation="nav"
                    active={active}
                    inheritColor={!active}
                  />
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
      </AppBackdrop>
    </MotionConfig>
  );
}
