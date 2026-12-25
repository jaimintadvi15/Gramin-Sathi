import { ArrowLeftIcon, ArrowRightIcon, MapPinIcon } from '../components/icons/index.ts';
import type { Language, LocalVerificationInput } from '../data/types.ts';
import type { UiStrings } from '../i18n/index.ts';
import { MicInputButton, ReadAloudButton } from '../components/VoiceButton.tsx';

const COMPETITOR_BUCKETS = [
  { label: '0', value: 0 },
  { label: '1–2', value: 2 },
  { label: '3–5', value: 4 },
  { label: '6+', value: 7 },
];

export function VerifyScreen({
  language,
  villageName,
  verification,
  strings,
  onChange,
  onBack,
  onSkip,
  onConfirm,
}: {
  language: Language;
  villageName: string;
  verification: LocalVerificationInput;
  strings: UiStrings;
  onChange: (patch: Partial<LocalVerificationInput>) => void;
  onBack: () => void;
  onSkip: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6 pb-28 sm:px-6 lg:py-10 lg:pb-16">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-600 hover:text-stone-900"
        >
          <ArrowLeftIcon size={16} animation="hover" />
          <span>{strings.backBtn}</span>
        </button>
        <ReadAloudButton
          text={`${strings.verifyTitle}. ${strings.verifyCompetitorsQ} ${strings.verifySupplierQ} ${strings.verifyBuyerQ}`}
          language={language}
          labelListen={strings.listenBtn}
          labelStop={strings.stopListenBtn}
        />
      </div>

      <div className="mt-5 border-b border-[#E4E1D9] pb-5">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174C3C]">
          <MapPinIcon size={15} color="#174C3C" animation="draw" />
          <span>{villageName}</span>
        </div>
        <h1 className="mt-1 text-2xl font-bold text-stone-900 sm:text-3xl">{strings.verifyTitle}</h1>
        <p className="mt-1 text-sm text-stone-600">{strings.verifySubtitle}</p>
      </div>

      <div className="divide-y divide-[#E4E1D9]">
        <section className="py-6">
          <div className="text-sm font-bold text-stone-900">{strings.verifyCompetitorsQ}</div>
          <div className="mt-3 grid max-w-md grid-cols-4 divide-x divide-stone-200 overflow-hidden rounded-md border border-stone-300">
            {COMPETITOR_BUCKETS.map((b) => (
              <button
                key={b.label}
                type="button"
                onClick={() => onChange({ nearbyCompetitors: b.value, skipped: false })}
                className={`min-h-[46px] text-sm font-bold tabular-nums transition-colors ${
                  verification.nearbyCompetitors === b.value
                    ? 'bg-[#14532D] text-white'
                    : 'bg-white text-stone-800 hover:bg-stone-50'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </section>

        {[
          {
            q: strings.verifySupplierQ,
            val: verification.hasRegularSupplier,
            set: (v: boolean | null) => onChange({ hasRegularSupplier: v, skipped: false }),
          },
          {
            q: strings.verifyBuyerQ,
            val: verification.hasConfirmedBuyer,
            set: (v: boolean | null) => onChange({ hasConfirmedBuyer: v, skipped: false }),
          },
        ].map((block) => (
          <section key={block.q} className="py-6">
            <div className="text-sm font-bold text-stone-900">{block.q}</div>
            <div className="mt-3 grid max-w-md grid-cols-3 divide-x divide-stone-200 overflow-hidden rounded-md border border-stone-300">
              {[
                { label: strings.yes, val: true },
                { label: strings.no, val: false },
                { label: strings.unsure, val: null },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => block.set(opt.val)}
                  className={`min-h-[44px] text-xs font-semibold transition-colors ${
                    block.val === opt.val
                      ? 'bg-[#14532D] text-white'
                      : 'bg-white text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </section>
        ))}

        <section className="py-6">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label className="text-sm font-bold text-stone-900" htmlFor="verify-notes">
              {strings.verifyNotesLabel}
            </label>
            <MicInputButton
              language={language}
              labelSpeak={strings.speakBtn}
              unsupportedMessage={strings.voiceUnsupported}
              onTranscript={(t) =>
                onChange({
                  notes: verification.notes ? `${verification.notes} ${t}` : t,
                  skipped: false,
                })
              }
            />
          </div>
          <input
            id="verify-notes"
            type="text"
            value={verification.notes}
            onChange={(e) => onChange({ notes: e.target.value, skipped: false })}
            placeholder={strings.verifyNotesPlaceholder}
            className="gs-input max-w-xl"
          />
        </section>
      </div>

      <div className="fixed inset-x-0 bottom-0 flex gap-2.5 border-t border-[#E4E1D9] bg-white p-3 lg:static lg:mt-4 lg:justify-end lg:border-t lg:bg-transparent lg:px-0 lg:pt-6">
        <button type="button" onClick={onSkip} className="gs-btn-secondary">
          {strings.skipBtn}
        </button>
        <button type="button" onClick={onConfirm} className="gs-btn-primary flex-1 lg:flex-none lg:min-w-[180px]">
          <span>{strings.nextBtn}</span>
          <ArrowRightIcon size={16} animation="hover" />
        </button>
      </div>
    </div>
  );
}
