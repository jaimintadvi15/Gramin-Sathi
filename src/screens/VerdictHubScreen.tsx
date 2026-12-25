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
          stripe: 'border-l-[#174C3C]',
          tint: 'bg-gradient-to-r from-[#E8F0E9]/65 via-white to-white',
          text: 'text-[#174C3C]',
          icon: <CheckCircleIcon size={24} color="#174C3C" animation="draw" />,
        }
      : verdict.verdict === 'MODIFY'
        ? {
            label: strings.verdictModify,
            stripe: 'border-l-[#C5A46D]',
            tint: 'bg-gradient-to-r from-[#FAF3E6]/75 via-white to-white',
            text: 'text-[#8F5A12]',
            icon: <AlertTriangleIcon size={24} color="#8F5A12" animation="draw" />,
          }
        : {
            label: strings.verdictReconsider,
            stripe: 'border-l-[#8E2A2A]',
            tint: 'bg-gradient-to-r from-[#FBF0EE]/75 via-white to-white',
            text: 'text-[#8E2A2A]',
            icon: <ShieldAlertIcon size={24} color="#8E2A2A" animation="draw" />,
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
      {/* Executive Verdict Header (single border-l accent, clean white sheet) */}
      <section className={`gs-surface border-l-4 ${verdictMeta.stripe} ${verdictMeta.tint} p-5 sm:p-6`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="gs-section-eyebrow">{villageName}</div>
            <div className={`mt-1 flex items-center gap-2 text-2xl font-extrabold sm:text-3xl ${verdictMeta.text}`}>
              {verdictMeta.icon}
              <span>{verdictMeta.label}</span>
            </div>
            <p className="mt-2 max-w-2xl text-sm font-medium leading-relaxed text-[#26332D] sm:text-base">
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
          <div className="mt-6 border-t border-[#E5E5DE] pt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="gs-section-eyebrow">{labels.passbook}</span>
              <button
                type="button"
                onClick={onGoFinance}
                className="text-xs font-semibold text-[#174C3C] underline decoration-[#C5A46D] underline-offset-4 hover:text-[#1D6548]"
              >
                {dataSource === 'user_numbers'
                  ? REAL_NUMBERS_TERMS[language].badgeUser
                  : `${REAL_NUMBERS_TERMS[language].badgeEstimate} — ${labels.editNumbers}`}
              </button>
            </div>
            <div className="grid grid-cols-2 divide-y divide-[#E5E5DE] overflow-hidden rounded-xl border border-[#E5E5DE] bg-white tabular-nums sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              <div className="p-3.5 sm:p-4">
                <div className="text-[11px] font-medium text-[#777F79]">{labels.in}</div>
                <div className="mt-1 text-xl font-bold text-[#26332D]">{formatInr(monthlyIn)}</div>
              </div>
              <div className="p-3.5 sm:p-4">
                <div className="text-[11px] font-medium text-[#777F79]">{labels.out}</div>
                <div className="mt-1 text-xl font-bold text-[#26332D]">−{formatInr(monthlyOut)}</div>
              </div>
              <div className="bg-[#FAF3E6]/45 p-3.5 sm:p-4">
                <div className="text-[11px] font-medium text-[#8F5A12]">{labels.emi}</div>
                <div className="mt-1 text-xl font-bold text-[#8F5A12]">−{formatInr(monthlyEmi)}</div>
              </div>
              <div className={`p-3.5 sm:p-4 ${monthlyLeft >= 0 ? 'bg-[#E8F0E9]/80' : 'bg-[#FBF0EE]'}`}>
                <div className={`text-[11px] font-semibold ${monthlyLeft >= 0 ? 'text-[#174C3C]' : 'text-[#8E2A2A]'}`}>
                  {labels.left}
                </div>
                <div className={`mt-1 text-xl font-bold ${monthlyLeft >= 0 ? 'text-[#174C3C]' : 'text-[#8E2A2A]'}`}>
                  {monthlyLeft >= 0 ? '+' : '−'}
                  {formatInr(Math.abs(monthlyLeft))}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Main 2-Column Body (clean elevated cards on ivory canvas) */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-6 lg:col-span-7">
          {/* Loan Sizing Comparison */}
          {maxLoan.status === 'ELIGIBLE' && (
            <section className="gs-surface p-5 sm:p-6">
              <div className="mb-3.5 flex items-baseline justify-between border-b border-[#E5E5DE] pb-2.5">
                <h2 className="text-base font-bold text-[#26332D]">{strings.recommendedSizeLabel}</h2>
                <span className="text-xs font-medium text-[#777F79]">{activeLoan.scheme?.name}</span>
              </div>
              <div className="grid grid-cols-2 divide-x divide-[#E5E5DE] overflow-hidden rounded-lg border border-[#D4D4CA] bg-white">
                <button
                  type="button"
                  onClick={() => onToggleSize(true)}
                  className={`p-4 text-left transition-colors ${
                    useRecommendedSize ? 'bg-[#E8F0E9]/85' : 'hover:bg-[#FAF9F5]'
                  }`}
                >
                  <div className="text-xs font-medium text-[#505B55]">{strings.useRecommended}</div>
                  <div className="mt-1 text-xl font-bold tabular-nums text-[#174C3C]">
                    {formatInr(rightSized.recommendedProjectCost)}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleSize(false)}
                  className={`p-4 text-left transition-colors ${
                    !useRecommendedSize ? 'bg-[#E8F0E9]/85' : 'hover:bg-[#FAF9F5]'
                  }`}
                >
                  <div className="text-xs font-medium text-[#505B55]">{strings.useMaxEligible}</div>
                  <div className="mt-1 text-xl font-bold tabular-nums text-[#26332D]">
                    {formatInr(maxLoan.maxProjectCostFromMargin)}
                  </div>
                </button>
              </div>
              <dl className="mt-4 grid grid-cols-3 divide-x divide-[#E5E5DE] rounded-lg bg-[#F2F6F1] px-2 py-3 text-sm tabular-nums">
                <div className="px-2">
                  <dt className="text-[11px] text-[#777F79]">{strings.loanAmountLabel}</dt>
                  <dd className="mt-0.5 font-bold text-[#26332D]">{formatInr(activeLoan.loanAmount)}</dd>
                </div>
                <div className="px-3">
                  <dt className="text-[11px] text-[#777F79]">{strings.contributionLabel}</dt>
                  <dd className="mt-0.5 font-bold text-[#26332D]">{formatInr(activeLoan.requiredUserContribution)}</dd>
                </div>
                <div className="px-3">
                  <dt className="text-[11px] text-[#777F79]">{strings.quarterlyInstalmentLabel}</dt>
                  <dd className="mt-0.5 font-bold text-[#174C3C]">{formatInr(Math.round(activeLoan.quarterlyInstalment))}</dd>
                </div>
              </dl>
            </section>
          )}

          {/* Reasons List */}
          <section className="gs-surface p-5 sm:p-6">
            <h2 className="border-b border-[#E5E5DE] pb-2.5 text-base font-bold text-[#26332D]">
              {strings.reasonsTitle}
            </h2>
            <ul className="divide-y divide-[#E5E5DE]">
              {verdict.reasons.map((r) => (
                <li key={r.code} className="flex items-start gap-3 py-3 text-sm text-[#26332D]">
                  <span
                    className={`mt-2 h-2 w-2 shrink-0 rounded-full ${
                      r.severity === 'ok'
                        ? 'bg-[#174C3C]'
                        : r.severity === 'warn'
                          ? 'bg-[#C5A46D]'
                          : 'bg-[#8E2A2A]'
                    }`}
                  />
                  <span className="leading-relaxed">{strings.reasonLabels[r.code] || r.code}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 rounded-lg bg-[#F2EFE6]/70 px-3.5 py-2.5 text-xs leading-relaxed text-[#505B55]">
              {narrative.viabilityExplanation}
            </p>
          </section>
        </div>

        <div className="space-y-6 lg:col-span-5">
          {/* Alternatives Table */}
          <section className="gs-surface-beige p-5 sm:p-6">
            <h2 className="border-b border-[#DDD7C8] pb-2.5 text-base font-bold text-[#26332D]">
              {strings.alternativesTitle}
            </h2>
            <div className="divide-y divide-[#DDD7C8]">
              {verdict.alternatives.map((alt) => (
                <div key={alt.id} className="flex items-baseline justify-between gap-4 py-3">
                  <div>
                    <div className="text-sm font-semibold text-[#26332D]">
                      {alt.kind === 'smaller_scale'
                        ? strings.altSmallerTitle
                        : alt.kind === 'niche_pivot'
                          ? strings.altNicheTitle
                          : strings.altAdjacentTitle}
                    </div>
                    <div className="text-xs text-[#505B55]">
                      {pickText(CATEGORY_TEMPLATES[alt.suggestedCategory].name, language)}
                    </div>
                  </div>
                  {alt.suggestedProjectCost !== null && (
                    <div className="shrink-0 text-sm font-bold tabular-nums text-[#174C3C]">
                      {formatInr(alt.suggestedProjectCost)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Clean Index Menu */}
          <section className="gs-surface p-5 sm:p-6">
            <h2 className="border-b border-[#E5E5DE] pb-2.5 text-base font-bold text-[#26332D]">
              {labels.nextLabel}
            </h2>
            <nav className="divide-y divide-[#E5E5DE]">
              <button
                type="button"
                onClick={onOpenTools}
                className="flex w-full items-center justify-between py-3.5 text-left text-sm font-semibold text-[#26332D] transition-colors hover:text-[#174C3C]"
              >
                <span className="inline-flex items-center gap-2">
                  <BusinessPlanningIcon size={18} animation="hover" />
                  {strings.openToolsBtn}
                </span>
                <ArrowRightIcon size={16} className="text-[#777F79]" />
              </button>
              <button
                type="button"
                onClick={onGoFeasibility}
                className="flex w-full items-center justify-between py-3.5 text-left text-sm font-semibold text-[#26332D] transition-colors hover:text-[#174C3C]"
              >
                <span className="inline-flex items-center gap-2">
                  <BusinessFeasibilityIcon size={18} animation="hover" />
                  {strings.feasibilityTitle}
                </span>
                <ArrowRightIcon size={16} className="text-[#777F79]" />
              </button>
              <button
                type="button"
                onClick={onGoFinance}
                className="flex w-full items-center justify-between py-3.5 text-left text-sm font-semibold text-[#26332D] transition-colors hover:text-[#174C3C]"
              >
                <span className="inline-flex items-center gap-2">
                  <LoanCalculatorIcon size={18} animation="hover" />
                  {strings.financeTitle}
                </span>
                <ArrowRightIcon size={16} className="text-[#777F79]" />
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
