import { AlertTriangle, ArrowRight, CheckCircle2, ClipboardList, Compass, Edit3, ShieldAlert } from 'lucide-react';
import { CATEGORY_TEMPLATES } from '../data/categoryTemplates/index.ts';
import type { AdvisoryNarrative, Language } from '../data/types.ts';
import type { LoanCalculationResult } from '../domain/financialEngine.ts';
import type { OperatingEconomics, RightSizedEstimate } from '../domain/unitEconomics.ts';
import type { VerdictResult } from '../domain/verdictEngine.ts';
import { pickText, type UiStrings } from '../i18n/index.ts';
import { REAL_NUMBERS_TERMS } from '../i18n/realNumbersTerms.ts';
import { ReadAloudButton } from '../components/VoiceButton.tsx';
import { formatInr } from '../utils/format.ts';

function oneLineVerdict(
  language: Language,
  verdict: VerdictResult['verdict'],
  monthlyLeft: number,
  isOverLimit: boolean,
): string {
  const amt = formatInr(Math.abs(Math.round(monthlyLeft)));
  if (isOverLimit) {
    if (language === 'gu') return 'પ્રોજેક્ટ ખર્ચ ₹50 લાખથી વધુ હોવાથી આ બંને લોન યોજનાઓ લાગુ પડતી નથી.';
    if (language === 'hi') return 'प्रोजेक्ट लागत ₹50 लाख से अधिक है, इसलिए ये दोनों लोन योजनाएं लागू नहीं होतीं।';
    return 'Above ₹50 lakh, neither Micro Finance nor Term Loan applies — start smaller.';
  }
  if (verdict === 'PROCEED') {
    if (language === 'gu') return `શરૂ કરવા માટે સલામત — ખર્ચ અને હપ્તા પછી દર મહિને અંદાજે ${amt} પરિવાર માટે બચશે.`;
    if (language === 'hi') return `शुरू करने के लिए सुरक्षित — खर्च व किश्त के बाद हर महीने लगभग ${amt} परिवार के लिए बचेंगे।`;
    return `Safe to start — roughly ${amt} is left for your family every month after expenses and EMI.`;
  }
  if (verdict === 'MODIFY') {
    if (language === 'gu') return `પહેલા થોડો ફેરફાર કરો — ${monthlyLeft >= 0 ? `બચત માત્ર ${amt}/માસ રહે છે` : `દર મહિને ${amt} ઓછા પડશે`}. નાના કદથી શરૂ કરવું સારું.`;
    if (language === 'hi') return `पहले थोड़ा बदलाव करें — ${monthlyLeft >= 0 ? `केवल ${amt}/माह बच रहे हैं` : `हर महीने ${amt} कम पड़ रहे हैं`}। छोटे स्तर से शुरुआत बेहतर है।`;
    return `Adjust before applying — ${monthlyLeft >= 0 ? `only ${amt}/month is left over` : `you fall short by ${amt}/month`}. A smaller start is safer.`;
  }
  if (language === 'gu') return `અત્યારે લોન લેવી જોખમી છે — ${monthlyLeft >= 0 ? `બચત બહુ ઓછી (${amt}/માસ)` : `દર મહિને ${amt} ની ઘટ`}.`;
  if (language === 'hi') return `अभी लोन लेना जोखिम भरा है — ${monthlyLeft >= 0 ? `बचत बहुत कम (${amt}/माह)` : `हर महीने ${amt} की कमी`}।`;
  return `Hold off for now — ${monthlyLeft >= 0 ? `very little margin (${amt}/month)` : `you fall short by ${amt}/month`}.`;
}

export function VerdictHubScreen({
  language,
  villageName,
  strings,
  verdict,
  activeLoan,
  maxLoan,
  rightSized,
  economics,
  narrative,
  useRecommendedSize,
  onToggleSize,
  dataSource,
  onOpenVerify,
  onOpenTools,
  onGoFeasibility,
  onGoFinance,
  onGoExport,
}: {
  language: Language;
  villageName: string;
  strings: UiStrings;
  verdict: VerdictResult;
  activeLoan: LoanCalculationResult;
  maxLoan: LoanCalculationResult;
  rightSized: RightSizedEstimate;
  economics: OperatingEconomics;
  narrative: AdvisoryNarrative;
  useRecommendedSize: boolean;
  onToggleSize: (useRec: boolean) => void;
  dataSource: 'user_numbers' | 'model_estimate';
  onOpenVerify: () => void;
  onOpenTools: () => void;
  onGoFeasibility: () => void;
  onGoFinance: () => void;
  onGoExport: () => void;
}) {
  const verdictMeta =
    verdict.verdict === 'PROCEED'
      ? {
          label: strings.verdictProceed,
          box: 'border-emerald-700/30 bg-emerald-50 text-emerald-950',
          icon: <CheckCircle2 className="h-7 w-7 text-emerald-800" />,
        }
      : verdict.verdict === 'MODIFY'
        ? {
            label: strings.verdictModify,
            box: 'border-amber-700/30 bg-amber-50 text-amber-950',
            icon: <AlertTriangle className="h-7 w-7 text-amber-700" />,
          }
        : {
            label: strings.verdictReconsider,
            box: 'border-red-700/30 bg-red-50 text-red-950',
            icon: <ShieldAlert className="h-7 w-7 text-red-700" />,
          };

  const monthlyIn = Math.round(economics.estimatedMonthlyRevenue);
  const monthlyOut = Math.round(economics.monthlyTotalOpex);
  const monthlyEmi = Math.round(activeLoan.quarterlyInstalment / 3);
  const monthlyLeft = monthlyIn - monthlyOut - monthlyEmi;
  const isOverLimit = activeLoan.status === 'NEITHER_SCHEME_APPLIES';
  const headlineSentence = oneLineVerdict(language, verdict.verdict, monthlyLeft, isOverLimit);

  const labels =
    language === 'gu'
      ? { in: 'માસિક આવક', out: 'માસિક ખર્ચ', emi: 'હપ્તો / માસ', left: 'પરિવાર માટે બચત', passbook: 'દર મહિનાનો સાદો હિસાબ', editNumbers: 'સાચા ભાવ નાખો' }
      : language === 'hi'
        ? { in: 'मासिक आमदनी', out: 'मासिक खर्च', emi: 'किश्त / माह', left: 'परिवार हेतु बचत', passbook: 'हर महीने का सीधा हिसाब', editNumbers: 'असली भाव डालें' }
        : { in: 'Money in', out: 'Money out', emi: 'Loan / month', left: 'Money left', passbook: 'Every month, plain and simple', editNumbers: 'Enter my prices' };

  const audioText = `${verdictMeta.label}. ${headlineSentence} ${labels.in} ${formatInr(monthlyIn)}, ${labels.out} ${formatInr(monthlyOut)}, ${labels.emi} ${formatInr(monthlyEmi)}, ${labels.left} ${formatInr(monthlyLeft)}.`;

  return (
    <div className="mx-auto max-w-lg space-y-4 px-4 py-4 pb-24 lg:max-w-6xl lg:px-6 lg:py-6 lg:pb-12">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
        <div className="space-y-4 lg:col-span-7">
          {/* Plain-language Verdict Card */}
          <div className={`rounded-xl border-2 p-4 shadow-sm ${verdictMeta.box}`}>
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                {verdictMeta.icon}
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide opacity-75">{villageName}</div>
                  <div className="text-2xl font-extrabold">{verdictMeta.label}</div>
                </div>
              </div>
              <ReadAloudButton
                text={audioText}
                language={language}
                labelListen={strings.listenBtn}
                labelStop={strings.stopListenBtn}
              />
            </div>

            <p className="mt-2.5 text-sm font-bold leading-snug">{headlineSentence}</p>

            {/* Real-life Monthly Kitchen-Table Passbook Strip */}
            {!isOverLimit && (
              <div className="mt-3.5 rounded-lg border border-stone-300/80 bg-white p-3">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-stone-500">
                    {labels.passbook}
                  </span>
                  <button
                    type="button"
                    onClick={onGoFinance}
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      dataSource === 'user_numbers'
                        ? 'bg-emerald-800 text-white'
                        : 'bg-stone-200 text-stone-800 hover:bg-stone-300'
                    }`}
                  >
                    {dataSource === 'user_numbers'
                      ? REAL_NUMBERS_TERMS[language].badgeUser
                      : `${REAL_NUMBERS_TERMS[language].badgeEstimate} • ${labels.editNumbers}`}
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2 tabular-nums sm:grid-cols-4">
                  <div className="rounded-lg bg-stone-50 p-2.5">
                    <div className="text-[10px] font-semibold text-stone-500">{labels.in}</div>
                    <div className="text-base font-extrabold text-stone-900">{formatInr(monthlyIn)}</div>
                  </div>
                  <div className="rounded-lg bg-stone-50 p-2.5">
                    <div className="text-[10px] font-semibold text-stone-500">{labels.out}</div>
                    <div className="text-base font-extrabold text-stone-900">−{formatInr(monthlyOut)}</div>
                  </div>
                  <div className="rounded-lg bg-amber-50 p-2.5">
                    <div className="text-[10px] font-semibold text-amber-800">{labels.emi}</div>
                    <div className="text-base font-extrabold text-amber-950">−{formatInr(monthlyEmi)}</div>
                  </div>
                  <div className={`rounded-lg p-2.5 ${monthlyLeft >= 0 ? 'bg-emerald-50' : 'bg-red-50'}`}>
                    <div className={`text-[10px] font-semibold ${monthlyLeft >= 0 ? 'text-emerald-800' : 'text-red-800'}`}>
                      {labels.left}
                    </div>
                    <div className={`text-base font-extrabold ${monthlyLeft >= 0 ? 'text-emerald-900' : 'text-red-800'}`}>
                      {monthlyLeft >= 0 ? '+' : '−'}
                      {formatInr(Math.abs(monthlyLeft))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpenVerify}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-stone-400/50 bg-white px-3 py-1.5 text-xs font-bold text-stone-800 hover:bg-stone-50"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>{strings.editBtn}</span>
              </button>
              <span className="text-xs text-stone-700">{narrative.viabilityExplanation}</span>
            </div>
          </div>

          {/* Sizing Toggle */}
          {maxLoan.status === 'ELIGIBLE' && (
            <section className="rounded-xl border border-stone-300 bg-white p-4 shadow-sm">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onToggleSize(true)}
                  className={`rounded-lg border p-3 text-left ${
                    useRecommendedSize
                      ? 'border-emerald-700 bg-emerald-50 ring-1 ring-emerald-700'
                      : 'border-stone-200 bg-stone-50'
                  }`}
                >
                  <div className="text-[11px] font-semibold text-stone-600">{strings.recommendedSizeLabel}</div>
                  <div className="mt-0.5 text-lg font-extrabold tabular-nums text-stone-900">
                    {formatInr(rightSized.recommendedProjectCost)}
                  </div>
                  <div className="text-[11px] font-bold text-emerald-800">{strings.useRecommended}</div>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleSize(false)}
                  className={`rounded-lg border p-3 text-left ${
                    !useRecommendedSize
                      ? 'border-emerald-700 bg-emerald-50 ring-1 ring-emerald-700'
                      : 'border-stone-200 bg-stone-50'
                  }`}
                >
                  <div className="text-[11px] font-semibold text-stone-600">{strings.maxEligibleLabel}</div>
                  <div className="mt-0.5 text-lg font-extrabold tabular-nums text-stone-900">
                    {formatInr(maxLoan.maxProjectCostFromMargin)}
                  </div>
                  <div className="text-[11px] font-semibold text-stone-600">{strings.useMaxEligible}</div>
                </button>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg bg-stone-50 p-3 text-center tabular-nums">
                <div>
                  <div className="text-[10px] font-semibold text-stone-500">{strings.loanAmountLabel}</div>
                  <div className="text-sm font-extrabold">{formatInr(activeLoan.loanAmount)}</div>
                </div>
                <div>
                  <div className="text-[10px] font-semibold text-stone-500">{strings.contributionLabel}</div>
                  <div className="text-sm font-extrabold">{formatInr(activeLoan.requiredUserContribution)}</div>
                </div>
                <div>
                  <div className="text-[10px] font-semibold text-stone-500">{strings.quarterlyInstalmentLabel}</div>
                  <div className="text-sm font-extrabold text-emerald-800">
                    {formatInr(Math.round(activeLoan.quarterlyInstalment))}
                  </div>
                  <div className="text-[10px] text-stone-500">~{formatInr(monthlyEmi)}/mo</div>
                </div>
              </div>
            </section>
          )}

          {/* Reasons */}
          <section className="rounded-xl border border-stone-300 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-extrabold text-stone-900">{strings.reasonsTitle}</h3>
            <ul className="mt-2.5 space-y-2">
              {verdict.reasons.map((r) => (
                <li key={r.code} className="flex items-start gap-2 rounded-lg bg-stone-50 px-3 py-2 text-xs text-stone-800">
                  <span
                    className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                      r.severity === 'ok' ? 'bg-emerald-700' : r.severity === 'warn' ? 'bg-amber-600' : 'bg-red-700'
                    }`}
                  />
                  <span>{strings.reasonLabels[r.code] || r.code}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-4 lg:col-span-5">
          {/* Two Safer Alternatives */}
          <section className="rounded-xl border border-stone-300 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-1.5 text-sm font-extrabold text-stone-900">
              <Compass className="h-4 w-4 text-emerald-800" />
              <span>{strings.alternativesTitle}</span>
            </div>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {verdict.alternatives.map((alt) => (
                <div key={alt.id} className="rounded-lg border border-stone-200 bg-stone-50 p-3">
                  <div className="text-xs font-bold text-stone-900">
                    {alt.kind === 'smaller_scale'
                      ? strings.altSmallerTitle
                      : alt.kind === 'niche_pivot'
                        ? strings.altNicheTitle
                        : strings.altAdjacentTitle}
                  </div>
                  <div className="mt-1 text-xs text-stone-600">
                    {pickText(CATEGORY_TEMPLATES[alt.suggestedCategory].name, language)}
                  </div>
                  {alt.suggestedProjectCost !== null && (
                    <div className="mt-1 text-xs font-bold tabular-nums text-emerald-800">
                      {formatInr(alt.suggestedProjectCost)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Practical Next Steps / Navigation */}
          <div className="grid grid-cols-1 gap-2">
            <button
              type="button"
              onClick={onOpenTools}
              className="flex min-h-[48px] items-center justify-between rounded-xl border border-emerald-700/30 bg-emerald-50 px-4 py-3 text-left text-sm font-bold text-emerald-950 shadow-sm hover:bg-emerald-100"
            >
              <span className="inline-flex items-center gap-2">
                <ClipboardList className="h-4 w-4 text-emerald-800" />
                {strings.openToolsBtn}
              </span>
              <ArrowRight className="h-4 w-4 text-emerald-800" />
            </button>
            <button
              type="button"
              onClick={onGoFeasibility}
              className="flex min-h-[48px] items-center justify-between rounded-xl border border-stone-300 bg-white px-4 py-3 text-left text-sm font-bold shadow-sm hover:bg-stone-50"
            >
              <span>{strings.feasibilityTitle}</span>
              <ArrowRight className="h-4 w-4 text-emerald-800" />
            </button>
            <button
              type="button"
              onClick={onGoFinance}
              className="flex min-h-[48px] items-center justify-between rounded-xl border border-stone-300 bg-white px-4 py-3 text-left text-sm font-bold shadow-sm hover:bg-stone-50"
            >
              <span>{strings.financeTitle}</span>
              <ArrowRight className="h-4 w-4 text-emerald-800" />
            </button>
            <button
              type="button"
              onClick={onGoExport}
              className="flex min-h-[50px] items-center justify-between rounded-xl bg-emerald-800 px-4 py-3.5 text-left text-sm font-bold text-white shadow-sm hover:bg-emerald-900"
            >
              <span>{strings.exportTitle}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
