import { useState, type ComponentType } from 'react';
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
import heroBg from '../assets/hero-gujarat-morning.jpg';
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
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [heroFailed, setHeroFailed] = useState(false);
  const blockVillages = district.villages.filter((v) => v.blockId === inputs.blockId);
  const preview = calculateLoan(inputs.marginMoney);
  const monthlySave = Math.round(preview.quarterlyInstalment / 3);
  const canSubmit =
    inputs.marginMoney > 0 &&
    (Boolean(inputs.villageId) || inputs.customVillageName.trim().length > 0);

  const readText = `${strings.appName}. ${strings.tagline} ${strings.q1} ${strings.q2} ${strings.q3}`;

  return (
    <div className="min-h-screen bg-[#F8F7F1] text-[#26332D]">
      {/* Top Masthead */}
      <header className="sticky top-0 z-20 border-b border-[#E0DCD0] bg-[#F8F7F1]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <GraminSaathiMark size={30} animation="draw" />
            <div>
              <div className="text-sm font-extrabold leading-none tracking-tight text-[#26332D]">
                {strings.appName}
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-[#66756E]">{strings.pilotBadge}</div>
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
            <div className="inline-flex divide-x divide-[#D5D0C3] overflow-hidden rounded-lg border border-[#D5D0C3] bg-white">
              {LANG_OPTIONS.map((opt) => {
                const active = inputs.language === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeInputs({ language: opt.id })}
                    className={`px-3 py-1.5 text-xs font-semibold transition-colors ${active
                      ? 'bg-[#174C3C] text-white'
                      : 'bg-white text-[#26332D] hover:bg-[#EEE9DC]/60'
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

      {/* Luminous Fintech & Rural Gujarat Hero */}
      <section className="gs-hero-backdrop relative overflow-hidden border-b border-[#E0DCD0]">
        {/* Clean early-morning rural Gujarat landscape with graceful fallback */}
        {!heroFailed && (
          <img
            src={heroBg}
            alt="Sunlit agricultural fields and quiet village skyline in rural Anand District, Gujarat at morning golden hour"
            fetchPriority="high"
            decoding="async"
            onLoad={() => setHeroLoaded(true)}
            onError={() => setHeroFailed(true)}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-[58%_54%] transition-opacity duration-500 motion-reduce:transition-none sm:object-[60%_50%] ${
              heroLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Layer 1: Forest-green atmospheric gradient (mobile stack vs desktop split) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(23, 76, 60, 0.80) 0%, rgba(23, 76, 60, 0.60) 44%, rgba(29, 101, 72, 0.28) 72%, rgba(248, 247, 241, 0.24) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            background:
              'linear-gradient(100deg, rgba(23, 76, 60, 0.86) 0%, rgba(23, 76, 60, 0.68) 38%, rgba(29, 101, 72, 0.30) 64%, rgba(220, 233, 223, 0.12) 86%, rgba(248, 247, 241, 0.08) 100%)',
          }}
        />

        {/* Layer 2: Soft horizon light & seamless ivory transition */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 52% 48% at 84% 16%, rgba(238, 233, 220, 0.24) 0%, rgba(197, 164, 109, 0.08) 45%, transparent 72%), linear-gradient(180deg, rgba(23, 76, 60, 0.14) 0%, rgba(23, 76, 60, 0) 24%, rgba(23, 76, 60, 0) 78%, rgba(248, 247, 241, 0.34) 100%)',
          }}
        />

        {/* Subtle organic horizon curve for quiet architectural separation */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 44"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-5 w-full sm:h-7 lg:h-9"
        >
          <path d="M0 44V20C320 2 760 36 1120 16C1260 8 1360 10 1440 16V44H0Z" fill="#F8F7F1" />
        </svg>

        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-12 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8 lg:pb-20 lg:pt-16">
          {/* Left: Clear Statement */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE9DF]/30 bg-[#174C3C]/45 px-3 py-1 backdrop-blur-[2px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C5A46D]" aria-hidden="true" />
              <p className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#F1E2C4]">
                {strings.pilotBadge}
              </p>
            </div>
            <h1 className="mt-4 text-[30px] font-extrabold leading-[1.12] tracking-[-0.026em] text-white [text-shadow:0_2px_18px_rgba(14,43,34,0.28)] sm:text-4xl lg:text-[44px]">
              {strings.tagline}
            </h1>
            <p className="mt-4 max-w-lg text-[15px] font-medium leading-relaxed text-[#EEF4EF] [text-shadow:0_1px_10px_rgba(14,43,34,0.22)] sm:text-base">
              {strings.q1} {strings.q2} {strings.q3}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenTools}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/40 bg-[#174C3C]/55 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-[3px] transition-colors hover:border-white/65 hover:bg-[#174C3C]/75"
              >
                <BusinessPlanningIcon size={16} inheritColor animation="hover" />
                <span>{strings.openToolsBtn}</span>
              </button>
              {hasSavedPlan && (
                <button
                  type="button"
                  onClick={onResume}
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-xs font-semibold text-[#F4E6CC] underline decoration-[#C5A46D] underline-offset-4 transition-colors hover:text-white"
                >
                  {strings.resumeBtn}
                </button>
              )}
            </div>
          </div>

          {/* Right: Crisp Bright Assessment Sheet */}
          <div className="w-full rounded-2xl border border-[#E0DCD0]/90 bg-white/[0.98] p-5 shadow-[0_22px_50px_-18px_rgba(23,76,60,0.28),0_4px_14px_-4px_rgba(23,76,60,0.10)] sm:p-6 lg:col-span-6 xl:col-span-5 xl:col-start-8">
            <div className="border-b border-[#EAE6DA] pb-3.5">
              <div className="gs-section-eyebrow text-[#174C3C]">{strings.intakeTitle}</div>
              <p className="mt-0.5 text-xs text-[#66756E]">{strings.intakeSubtitle}</p>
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
                          ? 'bg-[#174C3C] text-white'
                          : 'bg-white text-[#26332D] hover:bg-[#F8F7F1]'
                          }`}
                      >
                        <Icon size={16} inheritColor={active} animation="hover" />
                        <span className="truncate">
                          {pickText(cat.name, inputs.language).split(' ')[0].replace(/[,&]+$/g, '')}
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
                          ? 'border-[#174C3C] bg-[#DCE9DF]/60 text-[#174C3C]'
                          : 'border-[#E0DCD0] bg-white text-[#4B5A53] hover:border-[#8BAE9A]'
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
        <div className="grid grid-cols-1 divide-y divide-[#E0DCD0] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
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
                <h2 className="mt-2.5 text-base font-bold text-[#26332D]">{step.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5A53]">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
