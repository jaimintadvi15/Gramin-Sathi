import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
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
    <div className="mx-auto max-w-lg px-4 py-5 pb-28 lg:max-w-4xl lg:px-6 lg:pb-12">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-sm font-semibold text-stone-600 hover:bg-stone-100"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{strings.backBtn}</span>
        </button>
        <ReadAloudButton
          text={`${strings.verifyTitle}. ${strings.verifyCompetitorsQ} ${strings.verifySupplierQ} ${strings.verifyBuyerQ}`}
          language={language}
          labelListen={strings.listenBtn}
          labelStop={strings.stopListenBtn}
        />
      </div>

      <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
        <MapPin className="h-3.5 w-3.5" />
        <span>{villageName}</span>
      </div>
      <h2 className="mt-2 text-xl font-extrabold text-stone-900">{strings.verifyTitle}</h2>
      <p className="mt-1 text-sm text-stone-600">{strings.verifySubtitle}</p>

      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
          <div className="text-sm font-bold text-stone-900">{strings.verifyCompetitorsQ}</div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {COMPETITOR_BUCKETS.map((b) => (
              <button
                key={b.label}
                type="button"
                onClick={() => onChange({ nearbyCompetitors: b.value, skipped: false })}
                className={`rounded-xl border py-3 text-sm font-bold ${
                  verification.nearbyCompetitors === b.value
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-stone-200 bg-stone-50 text-stone-800'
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
          <section key={block.q} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <div className="text-sm font-bold text-stone-900">{block.q}</div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { label: strings.yes, val: true },
                { label: strings.no, val: false },
                { label: strings.unsure, val: null },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => block.set(opt.val)}
                  className={`rounded-xl border py-2.5 text-xs font-semibold ${
                    block.val === opt.val
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-stone-200 bg-stone-50 text-stone-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </section>
        ))}

        <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <label className="text-sm font-bold text-stone-900" htmlFor="verify-notes">
              {strings.verifyNotesLabel}
            </label>
            <MicInputButton
              language={language}
              labelSpeak={strings.speakBtn}
              unsupportedMessage={strings.voiceUnsupported}
              onTranscript={(t) =>
                onChange({ notes: verification.notes ? `${verification.notes} ${t}` : t, skipped: false })
              }
            />
          </div>
          <input
            id="verify-notes"
            type="text"
            value={verification.notes}
            onChange={(e) => onChange({ notes: e.target.value, skipped: false })}
            placeholder={strings.verifyNotesPlaceholder}
            className="mt-2 w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
          />
        </section>
      </div>

      <div className="fixed inset-x-0 bottom-0 border-t border-stone-200 bg-white/95 p-3 backdrop-blur lg:static lg:mt-6 lg:border-0 lg:bg-transparent lg:p-0">
        <div className="mx-auto flex max-w-lg gap-2.5 lg:max-w-md">
          <button
            type="button"
            onClick={onSkip}
            className="rounded-2xl border border-stone-300 bg-white px-4 py-3.5 text-sm font-semibold text-stone-700"
          >
            {strings.skipBtn}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white"
          >
            <span>{strings.nextBtn}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
