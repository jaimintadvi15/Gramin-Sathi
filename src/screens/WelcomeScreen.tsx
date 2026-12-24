import {
    AlertTriangle,
    ArrowRight,
    CheckCircle2,
    FileDown,
    Milk,
    Scissors,
    Sparkles,
    Sprout,
    Store,
    Calculator,
    MapPin,
} from 'lucide-react';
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

const CATEGORY_ICONS: Record<BusinessCategoryId, typeof Milk> = {
    dairy: Milk,
    retail: Store,
    textiles: Scissors,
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
        <div className="min-h-screen bg-amber-50/40 text-stone-900">
            {/* FULL-BLEED HERO SECTION */}
            <section className="relative flex min-h-[92vh] w-full flex-col overflow-hidden">
                {/* Background artwork framed so solar shop, dairy & cows shine on the right */}
                <img
                    src={heroBg}
                    alt="Rural Indian solar-powered kirana shop and dairy farm with business analytics"
                    fetchPriority="high"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[78%_center] select-none"
                />

                {/* Editorial gradient scrim: crisp readability left, bright warm scene right */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-stone-950/75 via-stone-950/55 to-stone-950/70 lg:bg-gradient-to-r lg:from-stone-950/85 lg:via-stone-950/55 lg:to-stone-950/10"
                />

                {/* Top Bar */}
                <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-4 sm:px-6">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-stone-950/45 px-3.5 py-1.5 text-sm font-extrabold text-white backdrop-blur-md">
                        <Sprout className="h-4 w-4 text-emerald-400" />
                        <span>{strings.appName}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="inline-flex items-center rounded-full border border-white/25 bg-stone-950/45 p-0.5 backdrop-blur-md">
                            {LANG_OPTIONS.map((opt) => {
                                const active = inputs.language === opt.id;
                                return (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        onClick={() => onChangeInputs({ language: opt.id })}
                                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${active ? 'bg-emerald-500 text-stone-950 shadow-sm' : 'text-white/85 hover:text-white'
                                            }`}
                                    >
                                        {opt.native}
                                    </button>
                                );
                            })}
                        </div>
                        <ReadAloudButton
                            text={readText}
                            language={inputs.language}
                            labelListen={strings.listenBtn}
                            labelStop={strings.stopListenBtn}
                            className="hidden border-white/25 bg-stone-950/45 text-white hover:bg-stone-900/70 sm:inline-flex"
                        />
                    </div>
                </header>

                {/* Hero Main Content */}
                <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-6 px-4 pb-8 pt-2 sm:px-6 lg:grid-cols-12 lg:pb-12">
                    {/* Left: Headline + Frosted Quick-Fill Card */}
                    <div className="space-y-4 lg:col-span-6 xl:col-span-5">
                        <div>
                            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-200 backdrop-blur-sm">
                                <MapPin className="h-3.5 w-3.5" />
                                <span>{strings.pilotBadge}</span>
                            </div>
                            <h1 className="mt-2.5 text-2xl font-extrabold leading-tight text-white drop-shadow sm:text-4xl">
                                {strings.tagline}
                            </h1>
                            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-emerald-100">
                                <span className="inline-flex items-center gap-1">
                                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                                    {strings.q1}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                                    {strings.q3}
                                </span>
                            </div>
                        </div>

                        {/* Frosted Quick-Fill Form Card matched to the hero */}
                        <div className="rounded-3xl border border-white/40 bg-white/95 p-4 shadow-2xl backdrop-blur-md sm:p-5">
                            {/* Row 1: Block & Village */}
                            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                <div>
                                    <label className="block text-[11px] font-bold text-stone-600" htmlFor="hero-block">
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
                                        className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-2.5 py-2 text-xs font-semibold text-stone-900 focus:border-emerald-600 focus:outline-none"
                                    >
                                        {district.blocks.map((b) => (
                                            <option key={b.id} value={b.id}>
                                                {b.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[11px] font-bold text-stone-600" htmlFor="hero-village">
                                        {strings.villageLabel}
                                    </label>
                                    <select
                                        id="hero-village"
                                        value={inputs.villageId}
                                        onChange={(e) => onChangeInputs({ villageId: e.target.value, customVillageName: '' })}
                                        className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-2.5 py-2 text-xs font-semibold text-stone-900 focus:border-emerald-600 focus:outline-none"
                                    >
                                        <option value="">— {strings.customVillageLabel} —</option>
                                        {blockVillages.map((v) => (
                                            <option key={v.id} value={v.id}>
                                                {v.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Optional custom village name with voice mic */}
                            {!inputs.villageId && (
                                <div className="mt-2.5 flex items-center gap-2">
                                    <input
                                        type="text"
                                        value={inputs.customVillageName}
                                        onChange={(e) => onChangeInputs({ customVillageName: e.target.value })}
                                        placeholder={strings.customVillagePlaceholder}
                                        className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs focus:border-emerald-600 focus:outline-none"
                                    />
                                    <MicInputButton
                                        language={inputs.language}
                                        labelSpeak={strings.speakBtn}
                                        unsupportedMessage={strings.voiceUnsupported}
                                        onTranscript={(txt) => onChangeInputs({ customVillageName: txt })}
                                    />
                                </div>
                            )}

                            {/* Row 2: Business Category (mirrors Dairy & Kirana scene!) */}
                            <div className="mt-3">
                                <div className="mb-1.5 text-[11px] font-bold text-stone-600">{strings.categoryLabel}</div>
                                <div className="grid grid-cols-3 gap-1.5">
                                    {CATEGORY_LIST.map((cat) => {
                                        const Icon = CATEGORY_ICONS[cat.id];
                                        const active = inputs.category === cat.id;
                                        return (
                                            <button
                                                key={cat.id}
                                                type="button"
                                                onClick={() => onChangeInputs({ category: cat.id })}
                                                className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-2 text-center transition ${active
                                                        ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                                                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-emerald-300'
                                                    }`}
                                            >
                                                <Icon className="h-4 w-4" />
                                                <span className="truncate text-[11px] font-bold">
                                                    {pickText(cat.name, inputs.language).split(' ')[0]}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Row 3: Own Money (Margin ₹) + Instant EMI Preview */}
                            <div className="mt-3">
                                <div className="flex items-baseline justify-between gap-2">
                                    <label className="text-[11px] font-bold text-stone-600" htmlFor="hero-margin">
                                        {t.ownMoney} (₹)
                                    </label>
                                    <div className="flex gap-1">
                                        {QUICK_MARGINS.map((amt) => (
                                            <button
                                                key={amt}
                                                type="button"
                                                onClick={() => onChangeInputs({ marginMoney: amt })}
                                                className={`rounded-full px-2 py-0.5 text-[10px] font-bold transition ${inputs.marginMoney === amt
                                                        ? 'bg-amber-500 text-white'
                                                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                                                    }`}
                                            >
                                                {amt >= 100_000 ? '₹1L' : `₹${amt / 1000}k`}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="mt-1 flex items-center rounded-xl border border-stone-300 bg-white px-3 focus-within:border-emerald-600">
                                    <span className="text-base font-bold text-stone-500">₹</span>
                                    <input
                                        id="hero-margin"
                                        type="number"
                                        inputMode="numeric"
                                        min={0}
                                        step={1000}
                                        value={inputs.marginMoney || ''}
                                        onChange={(e) => onChangeInputs({ marginMoney: Math.max(0, Number(e.target.value) || 0) })}
                                        placeholder="10000"
                                        className="w-full bg-transparent px-2 py-2 text-base font-extrabold text-stone-900 focus:outline-none"
                                    />
                                </div>

                                {/* Live Plain-Language EMI Strip */}
                                {inputs.marginMoney > 0 && (
                                    <div className="mt-2.5 rounded-xl bg-stone-50 p-2.5 text-xs">
                                        {preview.status === 'NEITHER_SCHEME_APPLIES' ? (
                                            <div className="flex items-start gap-1.5 font-semibold text-red-700">
                                                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                                                <span>{t.bsOver50L}</span>
                                            </div>
                                        ) : (
                                            <>
                                                <div className="grid grid-cols-3 gap-1.5 text-center">
                                                    <div>
                                                        <div className="text-[10px] text-stone-500">{t.bankLoan}</div>
                                                        <strong className="text-xs text-emerald-800">{formatInr(preview.loanAmount)}</strong>
                                                    </div>
                                                    <div className="border-x border-stone-200 px-1">
                                                        <div className="text-[10px] text-stone-500">EMI / 3 mo</div>
                                                        <strong className="text-xs text-stone-900">{formatInr(Math.round(preview.quarterlyInstalment))}</strong>
                                                    </div>
                                                    <div>
                                                        <div className="text-[10px] text-stone-500">~Save / mo</div>
                                                        <strong className="text-xs text-amber-800">{formatInr(monthlySave)}</strong>
                                                    </div>
                                                </div>
                                                {preview.isLoanCapped && (
                                                    <div className="mt-1.5 flex items-start gap-1 rounded-lg bg-amber-100/80 px-2 py-1 text-[10px] font-semibold text-amber-950">
                                                        <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-amber-700" />
                                                        <span>
                                                            {t.bsCapGapShort} {formatInr(preview.requiredUserContribution)}
                                                        </span>
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Primary CTA */}
                            <button
                                type="button"
                                disabled={!canSubmit}
                                onClick={onStartQuick}
                                className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-4 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-emerald-800 disabled:bg-stone-300"
                            >
                                <span>{strings.startBtn}</span>
                                <ArrowRight className="h-4 w-4" />
                            </button>

                            {/* Secondary links */}
                            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold">
                                <button
                                    type="button"
                                    onClick={onOpenTools}
                                    className="inline-flex items-center gap-1 text-emerald-800 hover:underline"
                                >
                                    <Sparkles className="h-3.5 w-3.5" />
                                    <span>{strings.openToolsBtn}</span>
                                </button>
                                <div className="flex items-center gap-3">
                                    <button type="button" onClick={onOpenFullIntake} className="text-stone-600 hover:underline">
                                        {strings.skillsLabel.split(' ')[0]} +
                                    </button>
                                    {hasSavedPlan && (
                                        <button type="button" onClick={onResume} className="text-amber-800 hover:underline">
                                            {strings.resumeBtn}
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right side kept open on desktop so the solar shop & dairy scene shine! */}
                    <div className="hidden lg:col-span-6 lg:flex lg:h-full lg:items-end lg:justify-end xl:col-span-7">
                        <div className="inline-flex items-center gap-4 rounded-2xl border border-white/25 bg-stone-950/55 px-4 py-3 text-xs text-white backdrop-blur-md">
                            <div className="flex items-center gap-1.5">
                                <MapPin className="h-4 w-4 text-amber-300" />
                                <span className="font-semibold">Village Feasibility</span>
                            </div>
                            <span className="h-4 w-px bg-white/25" />
                            <div className="flex items-center gap-1.5">
                                <Calculator className="h-4 w-4 text-emerald-300" />
                                <span className="font-semibold">Simple EMI</span>
                            </div>
                            <span className="h-4 w-px bg-white/25" />
                            <div className="flex items-center gap-1.5">
                                <FileDown className="h-4 w-4 text-sky-300" />
                                <span className="font-semibold">PDF Balance Sheet</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Clean 3-Step Plain-Language Band Below Hero */}
            <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {[
                        { icon: MapPin, title: strings.q1, desc: 'Census 2011 & local verification — no invented numbers.' },
                        { icon: Calculator, title: strings.q3, desc: 'Exact 3-month EMI + easy monthly saving target.' },
                        { icon: FileDown, title: t.bsTitle, desc: 'Ready Day-1 & Year-1 Balance Sheet in Gujarati, Hindi, or English.' },
                    ].map(({ icon: Icon, title, desc }) => (
                        <div
                            key={title}
                            className="flex items-start gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm"
                        >
                            <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700">
                                <Icon className="h-5 w-5" />
                            </div>
                            <div>
                                <h2 className="text-sm font-extrabold text-stone-900">{title}</h2>
                                <p className="mt-0.5 text-xs text-stone-600">{desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

