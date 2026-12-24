import { ArrowRight, CheckCircle2, Sparkles, Sprout } from 'lucide-react';
import type { Language } from '../data/types.ts';
import type { UiStrings } from '../i18n/index.ts';
import { ReadAloudButton } from '../components/VoiceButton.tsx';

const LANG_OPTIONS: Array<{ id: Language; native: string; sub: string }> = [
  { id: 'gu', native: 'ગુજરાતી', sub: 'Gujarati' },
  { id: 'hi', native: 'हिन्दी', sub: 'Hindi' },
  { id: 'en', native: 'English', sub: 'English' },
];

export function WelcomeScreen({
  language,
  strings,
  hasSavedPlan,
  onSelectLanguage,
  onStart,
  onResume,
  onOpenTools,
}: {
  language: Language;
  strings: UiStrings;
  hasSavedPlan: boolean;
  onSelectLanguage: (lang: Language) => void;
  onStart: () => void;
  onResume: () => void;
  onOpenTools: () => void;
}) {
  const readText = `${strings.appName}. ${strings.tagline} ${strings.q1} ${strings.q2} ${strings.q3}`;

  return (
    <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-lg flex-col justify-between px-4 py-6">
      <div>
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-semibold text-emerald-800 shadow-sm">
            <Sprout className="h-4 w-4 text-emerald-600" />
            <span>{strings.appName}</span>
          </div>
          <ReadAloudButton text={readText} language={language} labelListen={strings.listenBtn} labelStop={strings.stopListenBtn} />
        </div>

        <div className="mt-5 inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
          {strings.pilotBadge}
        </div>

        <h1 className="mt-3 text-2xl font-extrabold leading-snug text-stone-900 sm:text-3xl">
          {strings.tagline}
        </h1>

        <div className="mt-5 space-y-2.5">
          {[strings.q1, strings.q2, strings.q3].map((q) => (
            <div key={q} className="flex items-start gap-2.5 rounded-2xl border border-stone-200 bg-white p-3.5 shadow-sm">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <span className="text-sm font-medium text-stone-800">{q}</span>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-stone-500">Language / ભાષા / भाषा</div>
          <div className="grid grid-cols-3 gap-2.5">
            {LANG_OPTIONS.map((opt) => {
              const active = language === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectLanguage(opt.id)}
                  className={`rounded-2xl border px-3 py-3.5 text-center transition ${
                    active ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm' : 'border-stone-200 bg-white text-stone-800 hover:border-emerald-300'
                  }`}
                >
                  <div className="text-base font-bold">{opt.native}</div>
                  <div className={`text-[11px] ${active ? 'text-emerald-100' : 'text-stone-500'}`}>{opt.sub}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-8 space-y-2.5">
        <button
          type="button"
          onClick={onStart}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-5 py-4 text-base font-bold text-white shadow-sm transition hover:bg-emerald-800"
        >
          <span>{strings.startBtn}</span>
          <ArrowRight className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={onOpenTools}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-5 py-3 text-sm font-bold text-emerald-900 transition hover:bg-emerald-100"
        >
          <Sparkles className="h-4 w-4 text-emerald-700" />
          <span>{strings.openToolsBtn}</span>
        </button>

        {hasSavedPlan && (
          <button
            type="button"
            onClick={onResume}
            className="w-full rounded-2xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-800 hover:bg-stone-50"
          >
            {strings.resumeBtn}
          </button>
        )}
      </div>
    </div>
  );
}
