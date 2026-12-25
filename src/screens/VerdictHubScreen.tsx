import {
  AlertTriangleIcon,
  ArrowRightIcon,
  BusinessFeasibilityIcon,
  BusinessPlanningIcon,
  CheckCircleIcon,
  EditIcon,
  LoanCalculatorIcon,
  ShieldAlertIcon,
} from '../components/icons/index.ts';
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
          stripe: 'border-l-[#14532D]',
          text: 'text-[#14532D]',
          icon: <CheckCircleIcon size={24} color="#174C3C" animation="draw" />,
        }
      : verdict.verdict === 'MODIFY'
        ? {
            label: strings.verdictModify,
            stripe: 'border-l-[#B45309]',
            text: 'text-[#9A3412]',
            icon: <AlertTriangleIcon size={24} color="#9A6316" animation="draw" />,
          }
        : {
            label: strings.verdictReconsider,
            stripe: 'border-l-[#991B1B]',
            text: 'text-[#991B1B]',
            icon: <ShieldAlertIcon size={24} color="#992B2B" animation="draw" />,
          };

  const monthlyIn = Math.round(economics.estimatedMonthlyRevenue);
  const monthlyOut = Math.round(economics.monthlyTotalOpex);
  const monthlyEmi = Math.round(activeLoan.quarterlyInstalment / 3);
  const monthlyLeft = monthlyIn - monthlyOut - monthlyEmi;
  const isOverLimit = activeLoan.status === 'NEITHER_SCHEME_APPLIES';
  const headlineSentence = oneLineVerdict(language, verdict.verdict, monthlyLeft, isOverLimit);

  const labels =
    language === 'gu'
      ? { in: 'માસિક આવક', out: 'માસિક ખર્ચ', emi: 'હપ્તો / માસ', left: 'પરિવાર માટે બચત', passbook: 'દર મહિનાનો સાદો હિસાબ', editNumbers: 'સાચા ભાવ નાખો', nextLabel: 'વિસ્તૃત વિભાગો' }
      : language === 'hi'
        ? { in: 'मासिक आमदनी', out: 'मासिक खर्च', emi: 'किश्त / माह', left: 'परिवार हेतु बचत', passbook: 'हर महीने का सीधा हिसाब', editNumbers: 'असली भाव डालें', nextLabel: 'विस्तृत रिपोर्ट' }
        : { in: 'Money in', out: 'Money out', emi: 'Loan / month', left: 'Money left', passbook: 'Monthly Cash Summary', editNumbers: 'Enter my prices', nextLabel: 'Detailed Sections' };

  const audioText = `${verdictMeta.label}. ${headlineSentence} ${labels.in} ${formatInr(monthlyIn)}, ${labels.out} ${formatInr(monthlyOut)}, ${labels.emi} ${formatInr(monthlyEmi)}, ${labels.left} ${formatInr(monthlyLeft)}.`;

  return (
    <div className="mx-auto max-w-lg px-4 py-6 pb-24 lg:max-w-6xl lg:px-8 lg:py-10 lg:pb-16">
      {/* Executive Verdict Header (single border-l accent, open white sheet) */}
      <section className={`border border-[#E4E1D9] border-l-4 ${verdictMeta.stripe} bg-white p-5 sm:p-6`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="gs-section-eyebrow">{villageName}</div>
            <div className={`mt-1 flex items-center gap-2 text-2xl font-bold sm:text-3xl ${verdictMeta.text}`}>
              {verdictMeta.icon}
              <span>{verdictMeta.label}</span>
            </div>
            <p className="mt-2 max-w-2xl text-sm font-medium leading-relaxed text-stone-800 sm:text-base">
              {headlineSentence}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ReadAloudButton
              text={audioText}
              language={language}
              labelListen={strings.listenBtn}
              labelStop={strings.stopListenBtn}
            />
            <button
              type="button"
              onClick={onOpenVerify}
              className="gs-btn-secondary min-h-[38px] px-3 py-1.5 text-xs"
            >
              <EditIcon size={14} animation="hover" />
              <span>{strings.editBtn}</span>
            </button>
          </div>
        </div>

        {/* Clean Horizontal Monthly Ledger */}
        {!isOverLimit && (
          <div className="mt-6 border-t border-stone-200 pt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="gs-section-eyebrow">{labels.passbook}</span>
              <button
                type="button"
                onClick={onGoFinance}
                className="text-xs font-semibold text-[#14532D] underline underline-offset-4 hover:text-[#0F3F22]"
              >
                {dataSource === 'user_numbers'
                  ? REAL_NUMBERS_TERMS[language].badgeUser
                  : `${REAL_NUMBERS_TERMS[language].badgeEstimate} — ${labels.editNumbers}`}
              </button>
            </div>
            <div className="grid grid-cols-2 divide-y divide-stone-200 border border-stone-200 tabular-nums sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              <div className="p-3.5 sm:p-4">
                <div className="text-[11px] font-medium text-stone-500">{labels.in}</div>
                <div className="mt-1 text-xl font-bold text-stone-900">{formatInr(monthlyIn)}</div>
              </div>
              <div className="p-3.5 sm:p-4">
                <div className="text-[11px] font-medium text-stone-500">{labels.out}</div>
                <div className="mt-1 text-xl font-bold text-stone-900">−{formatInr(monthlyOut)}</div>
              </div>
              <div className="p-3.5 sm:p-4">
                <div className="text-[11px] font-medium text-stone-500">{labels.emi}</div>
                <div className="mt-1 text-xl font-bold text-[#9A3412]">−{formatInr(monthlyEmi)}</div>
              </div>
              <div className={`p-3.5 sm:p-4 ${monthlyLeft >= 0 ? 'bg-[#F2F6F3]' : 'bg-[#FEF2F2]'}`}>
                <div className={`text-[11px] font-semibold ${monthlyLeft >= 0 ? 'text-[#14532D]' : 'text-[#991B1B]'}`}>
                  {labels.left}
                </div>
                <div className={`mt-1 text-xl font-bold ${monthlyLeft >= 0 ? 'text-[#14532D]' : 'text-[#991B1B]'}`}>
                  {monthlyLeft >= 0 ? '+' : '−'}
                  {formatInr(Math.abs(monthlyLeft))}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Main 2-Column Body (open paper sections, zero redundant box clutter) */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-8 lg:col-span-7">
          {/* Loan Sizing Comparison */}
          {maxLoan.status === 'ELIGIBLE' && (
            <section>
              <div className="mb-3 flex items-baseline justify-between border-b border-stone-300 pb-2">
                <h2 className="text-base font-bold text-stone-900">{strings.recommendedSizeLabel}</h2>
                <span className="text-xs text-stone-500">{activeLoan.scheme?.name}</span>
              </div>
              <div className="grid grid-cols-2 divide-x divide-stone-200 overflow-hidden rounded-md border border-stone-300 bg-white">
                <button
                  type="button"
                  onClick={() => onToggleSize(true)}
                  className={`p-4 text-left transition-colors ${
                    useRecommendedSize ? 'bg-[#F2F6F3]' : 'hover:bg-stone-50'
                  }`}
                >
                  <div className="text-xs font-medium text-stone-600">{strings.useRecommended}</div>
                  <div className="mt-1 text-xl font-bold tabular-nums text-stone-900">
                    {formatInr(rightSized.recommendedProjectCost)}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleSize(false)}
                  className={`p-4 text-left transition-colors ${
                    !useRecommendedSize ? 'bg-[#F2F6F3]' : 'hover:bg-stone-50'
                  }`}
                >
                  <div className="text-xs font-medium text-stone-600">{strings.useMaxEligible}</div>
                  <div className="mt-1 text-xl font-bold tabular-nums text-stone-900">
                    {formatInr(maxLoan.maxProjectCostFromMargin)}
                  </div>
                </button>
              </div>
              <dl className="mt-3 grid grid-cols-3 divide-x divide-stone-200 border-b border-stone-200 pb-3 text-sm tabular-nums">
                <div className="pr-3">
                  <dt className="text-[11px] text-stone-500">{strings.loanAmountLabel}</dt>
                  <dd className="mt-0.5 font-bold text-stone-900">{formatInr(activeLoan.loanAmount)}</dd>
                </div>
                <div className="px-3">
                  <dt className="text-[11px] text-stone-500">{strings.contributionLabel}</dt>
                  <dd className="mt-0.5 font-bold text-stone-900">{formatInr(activeLoan.requiredUserContribution)}</dd>
                </div>
                <div className="pl-3">
                  <dt className="text-[11px] text-stone-500">{strings.quarterlyInstalmentLabel}</dt>
                  <dd className="mt-0.5 font-bold text-[#14532D]">{formatInr(Math.round(activeLoan.quarterlyInstalment))}</dd>
                </div>
              </dl>
            </section>
          )}

          {/* Reasons List (hairline ledger rows) */}
          <section>
            <h2 className="border-b border-stone-300 pb-2 text-base font-bold text-stone-900">
              {strings.reasonsTitle}
            </h2>
            <ul className="divide-y divide-stone-200">
              {verdict.reasons.map((r) => (
                <li key={r.code} className="flex items-start gap-3 py-3 text-sm text-stone-800">
                  <span
                    className={`mt-2 h-2 w-2 shrink-0 rounded-full ${
                      r.severity === 'ok'
                        ? 'bg-[#14532D]'
                        : r.severity === 'warn'
                          ? 'bg-[#B45309]'
                          : 'bg-[#991B1B]'
                    }`}
                  />
                  <span className="leading-relaxed">{strings.reasonLabels[r.code] || r.code}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-stone-500">{narrative.viabilityExplanation}</p>
          </section>
        </div>

        <div className="space-y-8 lg:col-span-5">
          {/* Alternatives Table */}
          <section>
            <h2 className="border-b border-stone-300 pb-2 text-base font-bold text-stone-900">
              {strings.alternativesTitle}
            </h2>
            <div className="divide-y divide-stone-200">
              {verdict.alternatives.map((alt) => (
                <div key={alt.id} className="flex items-baseline justify-between gap-4 py-3">
                  <div>
                    <div className="text-sm font-semibold text-stone-900">
                      {alt.kind === 'smaller_scale'
                        ? strings.altSmallerTitle
                        : alt.kind === 'niche_pivot'
                          ? strings.altNicheTitle
                          : strings.altAdjacentTitle}
                    </div>
                    <div className="text-xs text-stone-500">
                      {pickText(CATEGORY_TEMPLATES[alt.suggestedCategory].name, language)}
                    </div>
                  </div>
                  {alt.suggestedProjectCost !== null && (
                    <div className="shrink-0 text-sm font-bold tabular-nums text-stone-900">
                      {formatInr(alt.suggestedProjectCost)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Clean Index Menu */}
          <section>
            <h2 className="border-b border-stone-300 pb-2 text-base font-bold text-stone-900">
              {labels.nextLabel}
            </h2>
            <nav className="divide-y divide-stone-200">
              <button
                type="button"
                onClick={onOpenTools}
                className="flex w-full items-center justify-between py-3.5 text-left text-sm font-semibold text-stone-900 transition-colors hover:text-[#14532D]"
              >
                <span className="inline-flex items-center gap-2">
                  <BusinessPlanningIcon size={18} animation="hover" />
                  {strings.openToolsBtn}
                </span>
                <ArrowRightIcon size={16} className="text-stone-400" />
              </button>
              <button
                type="button"
                onClick={onGoFeasibility}
                className="flex w-full items-center justify-between py-3.5 text-left text-sm font-semibold text-stone-900 transition-colors hover:text-[#14532D]"
              >
                <span className="inline-flex items-center gap-2">
                  <BusinessFeasibilityIcon size={18} animation="hover" />
                  {strings.feasibilityTitle}
                </span>
                <ArrowRightIcon size={16} className="text-stone-400" />
              </button>
              <button
                type="button"
                onClick={onGoFinance}
                className="flex w-full items-center justify-between py-3.5 text-left text-sm font-semibold text-stone-900 transition-colors hover:text-[#14532D]"
              >
                <span className="inline-flex items-center gap-2">
                  <LoanCalculatorIcon size={18} animation="hover" />
                  {strings.financeTitle}
                </span>
                <ArrowRightIcon size={16} className="text-stone-400" />
              </button>
            </nav>
            <button type="button" onClick={onGoExport} className="gs-btn-primary mt-4 w-full">
              <span>{strings.exportTitle}</span>
              <ArrowRightIcon size={16} animation="hover" />
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
