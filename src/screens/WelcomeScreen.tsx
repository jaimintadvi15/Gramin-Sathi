import type { ComponentType } from 'react';
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  BalanceSheetIcon,
  BusinessFeasibilityIcon,
  BusinessPlanningIcon,
  DairyBusinessIcon,
  GraminSaathiMark,
  LoanCalculatorIcon,
  LocalMarketplaceIcon,
  ScissorsIcon,
  type IconProps,
} from '../components/icons/index.ts';
import heroBg from '../assets/hero-rural-enterprise.jpg';
import { CATEGORY_LIST } from '../data/categoryTemplates/index.ts';
import type {
  BusinessCategoryId,
  DistrictDataSnapshot,
  Language,
  UserInputs,
} from '../data/types.ts';
import { calculateLoan } from '../domain/financialEngine.ts';
import { pickText, type UiStrings } from '../i18n/index.ts';
import { SIMPLE_FINANCE_TERMS } from '../i18n/simpleTerms.ts';
import { MicInputButton, ReadAloudButton } from '../components/VoiceButton.tsx';
import { formatInr } from '../utils/format.ts';

const LANG_OPTIONS: Array<{ id: Language; native: string }> = [
  { id: 'gu', native: 'ગુજરાતી' },
  { id: 'hi', native: 'हिन्दी' },
  { id: 'en', native: 'English' },
];

const QUICK_MARGINS = [10_000, 14_000, 50_000, 100_000];

const CATEGORY_ICONS: Record<BusinessCategoryId, ComponentType<IconProps>> = {
  dairy: DairyBusinessIcon,
  retail: LocalMarketplaceIcon,
  textiles: ScissorsIcon,
};

export function WelcomeScreen({
  inputs,
  district,
  strings,
  hasSavedPlan,
  onChangeInputs,
  onStartQuick,
  onOpenFullIntake,
  onResume,
  onOpenTools,
}: {
  inputs: UserInputs;
  district: DistrictDataSnapshot;
  strings: UiStrings;
  hasSavedPlan: boolean;
  onChangeInputs: (patch: Partial<UserInputs>) => void;
  onStartQuick: () => void;
  onOpenFullIntake: () => void;
  onResume: () => void;
  onOpenTools: () => void;
}) {
  const t = SIMPLE_FINANCE_TERMS[inputs.language];
  const blockVillages = district.villages.filter((v) => v.blockId === inputs.blockId);
  const preview = calculateLoan(inputs.marginMoney);
  const monthlySave = Math.round(preview.quarterlyInstalment / 3);
  const canSubmit =
    inputs.marginMoney > 0 &&
    (Boolean(inputs.villageId) || inputs.customVillageName.trim().length > 0);

  const readText = `${strings.appName}. ${strings.tagline} ${strings.q1} ${strings.q2} ${strings.q3}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900">
      {/* Top Masthead */}
      <header className="border-b border-[#E4E1D9] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <GraminSaathiMark size={30} animation="draw" />
            <div>
              <div className="text-sm font-bold leading-none tracking-tight text-stone-900">
                {strings.appName}
              </div>
              <div className="mt-0.5 text-[11px] text-stone-500">{strings.pilotBadge}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ReadAloudButton
              text={readText}
              language={inputs.language}
              labelListen={strings.listenBtn}
              labelStop={strings.stopListenBtn}
              className="hidden sm:inline-flex"
            />
            <div className="inline-flex divide-x divide-stone-200 overflow-hidden rounded-md border border-stone-300">
              {LANG_OPTIONS.map((opt) => {
                const active = inputs.language === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeInputs({ language: opt.id })}
                    className={`px-3 py-1.5 text-xs font-semibold transition-colors ${active
                      ? 'bg-[#14532D] text-white'
                      : 'bg-white text-stone-700 hover:bg-stone-50'
                      }`}
                  >
                    {opt.native}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Editorial Hero with Rural Enterprise Photograph */}
      <section className="relative overflow-hidden border-b border-[#E4E1D9]">
        <img
          src={heroBg}
          alt="Rural enterprise scene in Gujarat showing village shop and dairy unit"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[78%_center]"
        />
        {/* Grounded charcoal neutral scrim — zero glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-stone-950/65 lg:bg-gradient-to-r lg:from-stone-950/88 lg:via-stone-950/58 lg:to-stone-950/20"
        />

        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:py-16">
          {/* Left: Clear Statement */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-amber-300">
              {strings.pilotBadge}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px]">
              {strings.tagline}
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-stone-200 sm:text-base">
              {strings.q1} {strings.q2} {strings.q3}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenTools}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-white/35 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                <BusinessPlanningIcon size={16} inheritColor animation="hover" />
                <span>{strings.openToolsBtn}</span>
              </button>
              {hasSavedPlan && (
                <button
                  type="button"
                  onClick={onResume}
                  className="inline-flex min-h-[42px] items-center gap-1.5 px-2 text-xs font-semibold text-amber-200 underline underline-offset-4 hover:text-white"
                >
                  {strings.resumeBtn}
                </button>
              )}
            </div>
          </div>

          {/* Right: Crisp Application Start Sheet */}
          <div className="w-full rounded-lg border border-stone-200 bg-white p-5 shadow-md sm:p-6 lg:col-span-6 xl:col-span-5 xl:col-start-8">
            <div className="border-b border-stone-200 pb-3">
              <div className="gs-section-eyebrow">{strings.intakeTitle}</div>
              <p className="mt-0.5 text-xs text-stone-500">{strings.intakeSubtitle}</p>
            </div>

            <div className="mt-4 space-y-4">
              {/* Block & Village */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="gs-label" htmlFor="hero-block">
                    {strings.blockLabel}
                  </label>
                  <select
                    id="hero-block"
                    value={inputs.blockId}
                    onChange={(e) => {
                      const newBlockId = e.target.value;
                      const firstVillage = district.villages.find((v) => v.blockId === newBlockId);
                      onChangeInputs({ blockId: newBlockId, villageId: firstVillage?.id ?? '' });
                    }}
                    className="gs-input text-sm font-medium"
                  >
                    {district.blocks.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="gs-label" htmlFor="hero-village">
                    {strings.villageLabel}
                  </label>
                  <select
                    id="hero-village"
                    value={inputs.villageId}
                    onChange={(e) =>
                      onChangeInputs({ villageId: e.target.value, customVillageName: '' })
                    }
                    className="gs-input text-sm font-medium"
                  >
                    <option value="">{strings.customVillageLabel}</option>
                    {blockVillages.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {!inputs.villageId && (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={inputs.customVillageName}
                    onChange={(e) => onChangeInputs({ customVillageName: e.target.value })}
                    placeholder={strings.customVillagePlaceholder}
                    className="gs-input text-sm"
                  />
                  <MicInputButton
                    language={inputs.language}
                    labelSpeak={strings.speakBtn}
                    unsupportedMessage={strings.voiceUnsupported}
                    onTranscript={(txt) => onChangeInputs({ customVillageName: txt })}
                  />
                </div>
              )}

              {/* Category segmented row */}
              <div>
                <div className="gs-label">{strings.categoryLabel}</div>
                <div className="grid grid-cols-3 divide-x divide-stone-200 overflow-hidden rounded-md border border-stone-300">
                  {CATEGORY_LIST.map((cat) => {
                    const Icon = CATEGORY_ICONS[cat.id];
                    const active = inputs.category === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => onChangeInputs({ category: cat.id })}
                        className={`flex min-h-[44px] items-center justify-center gap-1.5 px-2 py-2 text-xs font-semibold transition-colors ${active
                          ? 'bg-[#14532D] text-white'
                          : 'bg-white text-stone-700 hover:bg-stone-50'
                          }`}
                      >
                        <Icon size={16} inheritColor={active} animation="hover" />
                        <span className="truncate">
                          {pickText(cat.name, inputs.language).split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Margin Money */}
              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label className="text-xs font-semibold text-stone-600" htmlFor="hero-margin">
                    {t.ownMoney} (₹)
                  </label>
                  <div className="flex gap-1">
                    {QUICK_MARGINS.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => onChangeInputs({ marginMoney: amt })}
                        className={`rounded border px-2 py-0.5 text-[11px] font-semibold tabular-nums transition-colors ${inputs.marginMoney === amt
                          ? 'border-[#14532D] bg-[#F2F6F3] text-[#14532D]'
                          : 'border-stone-200 bg-white text-stone-600 hover:border-stone-400'
                          }`}
                      >
                        {amt >= 100_000 ? '₹1L' : `₹${amt / 1000}k`}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-[#174C3C]"
                  >
                    ₹
                  </span>
                  <input
                    id="hero-margin"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={1000}
                    value={inputs.marginMoney || ''}
                    onChange={(e) =>
                      onChangeInputs({ marginMoney: Math.max(0, Number(e.target.value) || 0) })
                    }
                    placeholder="10000"
                    className="gs-input pl-9 font-bold tabular-nums"
                  />
                </div>
              </div>

              {/* Hairline Preview Ledger */}
              {inputs.marginMoney > 0 && (
                <div className="border-t border-b border-stone-200 py-3">
                  {preview.status === 'NEITHER_SCHEME_APPLIES' ? (
                    <div className="flex items-start gap-2 text-xs font-semibold text-[#991B1B]">
                      <AlertTriangleIcon size={16} className="mt-0.5 shrink-0" />
                      <span>{t.bsOver50L}</span>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-3 divide-x divide-stone-200 text-center tabular-nums">
                        <div className="px-1">
                          <div className="text-[10px] font-medium uppercase tracking-wide text-stone-500">
                            {t.bankLoan}
                          </div>
                          <div className="mt-0.5 text-sm font-bold text-[#14532D]">
                            {formatInr(preview.loanAmount)}
                          </div>
                        </div>
                        <div className="px-1">
                          <div className="text-[10px] font-medium uppercase tracking-wide text-stone-500">
                            EMI / 3 mo
                          </div>
                          <div className="mt-0.5 text-sm font-bold text-stone-900">
                            {formatInr(Math.round(preview.quarterlyInstalment))}
                          </div>
                        </div>
                        <div className="px-1">
                          <div className="text-[10px] font-medium uppercase tracking-wide text-stone-500">
                            Save / mo
                          </div>
                          <div className="mt-0.5 text-sm font-bold text-stone-900">
                            {formatInr(monthlySave)}
                          </div>
                        </div>
                      </div>
                      {preview.isLoanCapped && (
                        <p className="mt-2 flex items-start gap-1.5 text-[11px] font-medium text-[#9A3412]">
                          <AlertTriangleIcon size={14} className="mt-0.5 shrink-0" />
                          <span>
                            {t.bsCapGapShort} {formatInr(preview.requiredUserContribution)}
                          </span>
                        </p>
                      )}
                    </>
                  )}
                </div>
              )}

              <button
                type="button"
                disabled={!canSubmit}
                onClick={onStartQuick}
                className="gs-btn-primary w-full"
              >
                <span>{strings.startBtn}</span>
                <ArrowRightIcon size={16} animation="hover" />
              </button>

              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={onOpenFullIntake}
                  className="font-medium text-stone-600 underline underline-offset-2 hover:text-stone-900"
                >
                  Add skills &amp; experience
                </button>
                <span className="text-[11px] text-stone-400">Free · Offline ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Editorial 3-Step Strip (no boxed card clutter) */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 divide-y divide-[#E4E1D9] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            {
              num: '01',
              icon: BusinessFeasibilityIcon,
              title: strings.q1,
              desc: 'Public Census 2011 figures combined with your own village check. Missing data is never guessed.',
            },
            {
              num: '02',
              icon: LoanCalculatorIcon,
              title: strings.q3,
              desc: 'Exact Micro Finance (6.5%) and Term Loan (8%) math converted into monthly money left for your family.',
            },
            {
              num: '03',
              icon: BalanceSheetIcon,
              title: t.bsTitle,
              desc: 'Day-1 and Year-1 Balance Sheet plus document checklist formatted for a clean A4 bank printout.',
            },
          ].map((step) => {
            const StepIcon = step.icon;
            return (
              <div key={step.num} className="py-5 sm:px-6 sm:py-2 sm:first:pl-0 sm:last:pr-0">
                <div className="flex items-center gap-2.5">
                  <StepIcon size={24} animation="scroll" />
                  <span className="text-xs font-bold tabular-nums text-[#174C3C]">{step.num}</span>
                </div>
                <h2 className="mt-2.5 text-base font-bold text-stone-900">{step.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
