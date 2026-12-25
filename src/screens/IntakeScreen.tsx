import type { ComponentType } from 'react';
import {
  AlertTriangleIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  DairyBusinessIcon,
  LocalMarketplaceIcon,
  ScissorsIcon,
  type IconProps,
} from '../components/icons/index.ts';
import { CATEGORY_LIST } from '../data/categoryTemplates/index.ts';
import type { BusinessCategoryId, DistrictDataSnapshot, ExperienceLevel, UserInputs } from '../data/types.ts';
import { calculateLoan } from '../domain/financialEngine.ts';
import { pickText, type UiStrings } from '../i18n/index.ts';
import { MicInputButton, ReadAloudButton } from '../components/VoiceButton.tsx';
import { formatInr } from '../utils/format.ts';

const QUICK_MARGINS = [10_000, 14_000, 50_000, 100_000];
const CATEGORY_ICONS: Record<BusinessCategoryId, ComponentType<IconProps>> = {
  dairy: DairyBusinessIcon,
  retail: LocalMarketplaceIcon,
  textiles: ScissorsIcon,
};

export function IntakeScreen({
  inputs,
  district,
  strings,
  onChange,
  onBack,
  onNext,
}: {
  inputs: UserInputs;
  district: DistrictDataSnapshot;
  strings: UiStrings;
  onChange: (patch: Partial<UserInputs>) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  const blockVillages = district.villages.filter((v) => v.blockId === inputs.blockId);
  const preview = calculateLoan(inputs.marginMoney);
  const canContinue =
    inputs.marginMoney > 0 &&
    (Boolean(inputs.villageId) || inputs.customVillageName.trim().length > 0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 pb-24 sm:px-6 lg:py-10 lg:pb-16">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#505B55] hover:text-[#174C3C]"
        >
          <ArrowLeftIcon size={16} animation="hover" />
          <span>{strings.backBtn}</span>
        </button>
        <ReadAloudButton
          text={`${strings.intakeTitle}. ${strings.intakeSubtitle}`}
          language={inputs.language}
          labelListen={strings.listenBtn}
          labelStop={strings.stopListenBtn}
        />
      </div>

      <div className="gs-page-header mt-5 pb-5">
        <div className="gs-section-eyebrow">Step 1 of 2</div>
        <h1 className="mt-1 text-2xl font-extrabold text-[#26332D] sm:text-3xl">{strings.intakeTitle}</h1>
        <p className="mt-1 text-sm text-[#505B55]">{strings.intakeSubtitle}</p>
      </div>

      {/* Form Sections grouped on calm white surface */}
      <div className="gs-surface mt-6 divide-y divide-[#E5E5DE] px-5 sm:px-7">
        {/* Location */}
        <section className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-sm font-bold text-stone-900">{strings.villageLabel}</h2>
            <p className="mt-1 text-xs leading-relaxed text-stone-500">
              {district.districtName}, {district.stateName}
            </p>
          </div>
          <div className="space-y-4 lg:col-span-8">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="gs-label" htmlFor="block-select">
                  {strings.blockLabel}
                </label>
                <select
                  id="block-select"
                  value={inputs.blockId}
                  onChange={(e) => {
                    const newBlockId = e.target.value;
                    const firstVillage = district.villages.find((v) => v.blockId === newBlockId);
                    onChange({ blockId: newBlockId, villageId: firstVillage?.id ?? '' });
                  }}
                  className="gs-input font-medium"
                >
                  {district.blocks.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="gs-label" htmlFor="village-select">
                  {strings.villageLabel}
                </label>
                <select
                  id="village-select"
                  value={inputs.villageId}
                  onChange={(e) => onChange({ villageId: e.target.value, customVillageName: '' })}
                  className="gs-input font-medium"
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
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label className="text-xs font-semibold text-stone-600" htmlFor="custom-village">
                  {strings.customVillageLabel}
                </label>
                <MicInputButton
                  language={inputs.language}
                  labelSpeak={strings.speakBtn}
                  unsupportedMessage={strings.voiceUnsupported}
                  onTranscript={(text) => onChange({ villageId: '', customVillageName: text })}
                />
              </div>
              <input
                id="custom-village"
                type="text"
                value={inputs.customVillageName}
                onChange={(e) =>
                  onChange({
                    customVillageName: e.target.value,
                    villageId: e.target.value ? '' : inputs.villageId,
                  })
                }
                placeholder={strings.customVillagePlaceholder}
                className="gs-input"
              />
            </div>
          </div>
        </section>

        {/* Capital / Margin */}
        <section className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-sm font-bold text-stone-900">{strings.marginLabel}</h2>
            <p className="mt-1 text-xs leading-relaxed text-stone-500">{strings.marginHint}</p>
          </div>
          <div className="space-y-3 lg:col-span-8">
            <div className="relative max-w-sm">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base font-bold text-[#174C3C]"
              >
                ₹
              </span>
              <input
                id="margin-input"
                type="number"
                inputMode="numeric"
                min={0}
                step={1000}
                value={inputs.marginMoney || ''}
                onChange={(e) => onChange({ marginMoney: Math.max(0, Number(e.target.value) || 0) })}
                placeholder="10000"
                className="gs-input pl-9 text-lg font-bold tabular-nums"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_MARGINS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => onChange({ marginMoney: amt })}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                    inputs.marginMoney === amt
                      ? 'border-[#174C3C] bg-[#E8F0E9] text-[#174C3C]'
                      : 'border-[#D4D4CA] bg-white text-[#505B55] hover:bg-[#F2F6F1]'
                  }`}
                >
                  {formatInr(amt)}
                </button>
              ))}
            </div>

            {inputs.marginMoney > 0 && (
              <div className="gs-surface-sage max-w-md border-l-4 border-l-[#174C3C] px-4 py-3 text-xs">
                <div className="flex justify-between gap-4 py-0.5">
                  <span className="text-[#505B55]">{strings.maxProjectPreview}</span>
                  <strong className="tabular-nums text-[#26332D]">
                    {formatInr(preview.maxProjectCostFromMargin)}
                  </strong>
                </div>
                {preview.status === 'NEITHER_SCHEME_APPLIES' ? (
                  <p className="mt-2 flex items-start gap-1.5 font-semibold text-[#8E2A2A]">
                    <AlertTriangleIcon size={16} className="mt-0.5 shrink-0" />
                    <span>{strings.neitherSchemeShort}</span>
                  </p>
                ) : (
                  <>
                    <div className="flex justify-between gap-4 py-0.5 text-[#505B55]">
                      <span>{preview.scheme?.name}</span>
                      <span className="font-semibold tabular-nums text-[#174C3C]">
                        {strings.loanAmountLabel}: {formatInr(preview.loanAmount)}
                      </span>
                    </div>
                    {preview.isLoanCapped && (
                      <p className="mt-2 flex items-start gap-1.5 font-semibold text-[#8F5A12]">
                        <AlertTriangleIcon size={16} className="mt-0.5 shrink-0" />
                        <span>
                          {strings.capGapWarning} {formatInr(preview.requiredUserContribution)}
                        </span>
                      </p>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Category */}
        <section className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-sm font-bold text-stone-900">{strings.categoryLabel}</h2>
          </div>
          <div className="divide-y divide-stone-200 overflow-hidden rounded-md border border-stone-300 bg-white lg:col-span-8">
            {CATEGORY_LIST.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id];
              const active = inputs.category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onChange({ category: cat.id })}
                  className={`flex w-full items-start gap-3.5 p-4 text-left transition-colors ${
                    active ? 'bg-[#E8F0E9]/70' : 'hover:bg-[#FAF9F5]'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                      active
                        ? 'border-[#174C3C] bg-[#174C3C] text-white'
                        : 'border-[#E5E5DE] bg-[#F2F6F1] text-[#174C3C]'
                    }`}
                  >
                    <Icon size={18} inheritColor={active} animation="hover" />
                  </span>
                  <div className="flex-1">
                    <div className="text-sm font-bold text-stone-900">
                      {pickText(cat.name, inputs.language)}
                    </div>
                    <div className="mt-0.5 text-xs text-stone-600">
                      {pickText(cat.shortDesc, inputs.language)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Experience & Skills */}
        <section className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-sm font-bold text-stone-900">{strings.experienceLabel}</h2>
            <p className="mt-1 text-xs text-stone-500">{strings.skillsLabel}</p>
          </div>
          <div className="space-y-4 lg:col-span-8">
            <div className="grid grid-cols-3 divide-x divide-stone-200 overflow-hidden rounded-md border border-stone-300">
              {(
                [
                  { id: 'beginner', label: strings.expBeginner },
                  { id: 'some', label: strings.expSome },
                  { id: 'experienced', label: strings.expExperienced },
                ] as Array<{ id: ExperienceLevel; label: string }>
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChange({ experience: opt.id })}
                  className={`min-h-[44px] px-2 py-2 text-xs font-semibold transition-colors ${
                    inputs.experience === opt.id
                      ? 'bg-[#174C3C] text-white'
                      : 'bg-white text-[#505B55] hover:bg-[#F2F6F1]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label className="text-xs font-semibold text-stone-600" htmlFor="skills-input">
                  {strings.skillsLabel}
                </label>
                <MicInputButton
                  language={inputs.language}
                  labelSpeak={strings.speakBtn}
                  unsupportedMessage={strings.voiceUnsupported}
                  onTranscript={(t) =>
                    onChange({ skills: inputs.skills ? `${inputs.skills}, ${t}` : t })
                  }
                />
              </div>
              <input
                id="skills-input"
                type="text"
                value={inputs.skills}
                onChange={(e) => onChange({ skills: e.target.value })}
                placeholder={strings.skillsPlaceholder}
                className="gs-input"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Footer Submit Bar */}
      <div className="gs-nav-shell fixed inset-x-0 bottom-0 border-t p-3 lg:static lg:mt-6 lg:flex lg:justify-end lg:border-0 lg:bg-transparent lg:px-0 lg:shadow-none lg:backdrop-blur-none">
        <button
          type="button"
          disabled={!canContinue}
          onClick={onNext}
          className="gs-btn-primary w-full lg:w-auto lg:min-w-[200px]"
        >
          <span>{strings.nextBtn}</span>
          <ArrowRightIcon size={16} animation="hover" />
        </button>
      </div>
    </div>
  );
}
