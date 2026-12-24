import { AlertTriangle, ArrowLeft, ArrowRight, Milk, Scissors, Store } from 'lucide-react';
import { CATEGORY_LIST } from '../data/categoryTemplates/index.ts';
import type { BusinessCategoryId, DistrictDataSnapshot, ExperienceLevel, UserInputs } from '../data/types.ts';
import { calculateLoan } from '../domain/financialEngine.ts';
import { pickText, type UiStrings } from '../i18n/index.ts';
import { MicInputButton, ReadAloudButton } from '../components/VoiceButton.tsx';
import { formatInr } from '../utils/format.ts';

const QUICK_MARGINS = [10_000, 14_000, 50_000, 100_000];
const CATEGORY_ICONS: Record<BusinessCategoryId, typeof Milk> = { dairy: Milk, retail: Store, textiles: Scissors };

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
    const canContinue = inputs.marginMoney > 0 && (Boolean(inputs.villageId) || inputs.customVillageName.trim().length > 0);

  return (
    <div className="mx-auto max-w-lg px-4 py-5 pb-24 lg:max-w-5xl lg:px-6 lg:pb-12">
      <div className="flex items-center justify-between">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-sm font-semibold text-stone-600 hover:bg-stone-100">
          <ArrowLeft className="h-4 w-4" />
          <span>{strings.backBtn}</span>
        </button>
        <ReadAloudButton text={`${strings.intakeTitle}. ${strings.intakeSubtitle}`} language={inputs.language} labelListen={strings.listenBtn} labelStop={strings.stopListenBtn} />
      </div>

            <h2 className="mt-3 text-xl font-extrabold text-stone-900">{strings.intakeTitle}</h2>
            <p className="mt-1 text-sm text-stone-600">{strings.intakeSubtitle}</p>

      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-start">
        <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
          <div>
            <label className="block text-xs font-semibold text-stone-500">{strings.districtLabel}</label>
            <div className="mt-1 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm font-semibold text-stone-800">
              {district.districtName}, {district.stateName}
            </div>
          </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                            <label className="block text-xs font-semibold text-stone-700" htmlFor="block-select">{strings.blockLabel}</label>
                            <select
                                id="block-select"
                                value={inputs.blockId}
                                onChange={(e) => {
                                    const newBlockId = e.target.value;
                                    const firstVillage = district.villages.find((v) => v.blockId === newBlockId);
                                    onChange({ blockId: newBlockId, villageId: firstVillage?.id ?? '' });
                                }}
                                className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm font-medium focus:border-emerald-600 focus:outline-none"
                            >
                                {district.blocks.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-stone-700" htmlFor="village-select">{strings.villageLabel}</label>
                            <select
                                id="village-select"
                                value={inputs.villageId}
                                onChange={(e) => onChange({ villageId: e.target.value, customVillageName: '' })}
                                className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm font-medium focus:border-emerald-600 focus:outline-none"
                            >
                                <option value="">— {strings.customVillageLabel} —</option>
                                {blockVillages.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
                            </select>
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-between gap-2">
                            <label className="text-xs font-semibold text-stone-700" htmlFor="custom-village">{strings.customVillageLabel}</label>
                            <MicInputButton language={inputs.language} labelSpeak={strings.speakBtn} unsupportedMessage={strings.voiceUnsupported} onTranscript={(text) => onChange({ villageId: '', customVillageName: text })} />
                        </div>
                        <input
                            id="custom-village"
                            type="text"
                            value={inputs.customVillageName}
                            onChange={(e) => onChange({ customVillageName: e.target.value, villageId: e.target.value ? '' : inputs.villageId })}
                            placeholder={strings.customVillagePlaceholder}
                            className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                        />
                    </div>
                </section>

                <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
                    <label className="block text-sm font-bold text-stone-900" htmlFor="margin-input">{strings.marginLabel}</label>
                    <p className="mt-0.5 text-xs text-stone-500">{strings.marginHint}</p>
                    <div className="mt-2.5 flex items-center rounded-xl border border-stone-300 px-3 focus-within:border-emerald-600">
                        <span className="text-lg font-bold text-stone-500">₹</span>
                        <input
                            id="margin-input"
                            type="number"
                            inputMode="numeric"
                            min={0}
                            step={1000}
                            value={inputs.marginMoney || ''}
                            onChange={(e) => onChange({ marginMoney: Math.max(0, Number(e.target.value) || 0) })}
                            className="w-full bg-transparent px-2 py-3 text-lg font-bold focus:outline-none"
                            placeholder="10000"
                        />
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {QUICK_MARGINS.map((amt) => (
                            <button
                                key={amt}
                                type="button"
                                onClick={() => onChange({ marginMoney: amt })}
                                className={`rounded-full border px-3 py-1 text-xs font-semibold ${inputs.marginMoney === amt ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-stone-200 bg-stone-50 text-stone-700'}`}
                            >
                                {formatInr(amt)}
                            </button>
                        ))}
                    </div>
                    {inputs.marginMoney > 0 && (
                        <div className="mt-3 rounded-xl bg-stone-50 p-3 text-xs">
                            <div className="flex justify-between"><span>{strings.maxProjectPreview}</span><strong>{formatInr(preview.maxProjectCostFromMargin)}</strong></div>
                            {preview.status === 'NEITHER_SCHEME_APPLIES' ? (
                                <div className="mt-2 flex items-start gap-1.5 rounded-lg bg-red-50 p-2 font-semibold text-red-800"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /><span>{strings.neitherSchemeShort}</span></div>
                            ) : (
                                <>
                                    <div className="mt-1 flex justify-between text-stone-600"><span>{preview.scheme?.name}</span><span className="font-semibold text-emerald-800">{strings.loanAmountLabel}: {formatInr(preview.loanAmount)}</span></div>
                                    {preview.isLoanCapped && (
                                        <div className="mt-2 flex items-start gap-1.5 rounded-lg bg-amber-50 p-2 font-semibold text-amber-900">
                                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                                            <span>{strings.capGapWarning} {formatInr(preview.requiredUserContribution)}</span>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    )}
                </section>

                <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
                    <div className="mb-2.5 text-sm font-bold text-stone-900">{strings.categoryLabel}</div>
                    <div className="grid grid-cols-1 gap-2.5">
                        {CATEGORY_LIST.map((cat) => {
                            const Icon = CATEGORY_ICONS[cat.id];
                            const active = inputs.category === cat.id;
                            return (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => onChange({ category: cat.id })}
                                    className={`flex items-start gap-3 rounded-xl border p-3 text-left transition ${active ? 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600' : 'border-stone-200 bg-white hover:border-emerald-300'}`}
                                >
                                    <div className={`rounded-xl p-2 ${active ? 'bg-emerald-600 text-white' : 'bg-stone-100 text-stone-700'}`}><Icon className="h-5 w-5" /></div>
                                    <div>
                                        <div className="text-sm font-bold text-stone-900">{pickText(cat.name, inputs.language)}</div>
                                        <div className="text-xs text-stone-600">{pickText(cat.shortDesc, inputs.language)}</div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </section>

                <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
                    <div>
                        <div className="mb-2 text-sm font-bold text-stone-900">{strings.experienceLabel}</div>
                        <div className="grid grid-cols-3 gap-2">
                            {([{ id: 'beginner', label: strings.expBeginner }, { id: 'some', label: strings.expSome }, { id: 'experienced', label: strings.expExperienced }] as Array<{ id: ExperienceLevel; label: string }>).map((opt) => (
                                <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => onChange({ experience: opt.id })}
                                    className={`rounded-xl border px-2 py-2.5 text-xs font-semibold ${inputs.experience === opt.id ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-stone-200 text-stone-700'}`}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-between gap-2">
                            <label className="text-xs font-semibold text-stone-700" htmlFor="skills-input">{strings.skillsLabel}</label>
                            <MicInputButton language={inputs.language} labelSpeak={strings.speakBtn} unsupportedMessage={strings.voiceUnsupported} onTranscript={(t) => onChange({ skills: inputs.skills ? `${inputs.skills}, ${t}` : t })} />
                        </div>
                        <input
                            id="skills-input"
                            type="text"
                            value={inputs.skills}
                            onChange={(e) => onChange({ skills: e.target.value })}
                            placeholder={strings.skillsPlaceholder}
                            className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                        />
                    </div>
                </section>
            </div>

            <div className="fixed inset-x-0 bottom-0 border-t border-stone-200 bg-white/95 p-3 backdrop-blur lg:static lg:mt-6 lg:border-0 lg:bg-transparent lg:p-0">
                <div className="mx-auto max-w-lg lg:max-w-sm">
                    <button type="button" disabled={!canContinue} onClick={onNext} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white disabled:bg-stone-300">
                        <span>{strings.nextBtn}</span>
                        <ArrowRight className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}

