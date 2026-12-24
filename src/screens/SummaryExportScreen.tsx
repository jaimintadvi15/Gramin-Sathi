import { CheckSquare, Download, Printer, Square } from 'lucide-react';
import type { CategoryTemplate, Language } from '../data/types.ts';
import type { LoanCalculationResult } from '../domain/financialEngine.ts';
import type { StressTestReport } from '../domain/stressTest.ts';
import type { VerdictResult } from '../domain/verdictEngine.ts';
import { pickText, type UiStrings } from '../i18n/index.ts';
import { ReadAloudButton } from '../components/VoiceButton.tsx';
import { downloadCsv, formatInr, formatInrExact } from '../utils/format.ts';

export function SummaryExportScreen({
  language,
  strings,
  villageName,
  blockName,
  districtName,
  applicantName,
  onChangeApplicantName,
  template,
  loan,
  stress,
  verdict,
  checkedDocIds,
  onToggleDoc,
}: {
  language: Language;
  strings: UiStrings;
  villageName: string;
  blockName: string;
  districtName: string;
  applicantName: string;
  onChangeApplicantName: (name: string) => void;
  template: CategoryTemplate;
  loan: LoanCalculationResult;
  stress: StressTestReport;
  verdict: VerdictResult;
  checkedDocIds: string[];
  onToggleDoc: (docId: string) => void;
}) {
  const handleCsvDownload = () => {
    const header = ['Quarter', 'Months', 'Phase', 'OpeningBalance', 'Interest', 'Principal', 'Payment', 'ClosingBalance'];
    const rows = loan.schedule.map((r) => [`Q${r.quarter}`, r.monthRange, r.phase, r.openingBalance, r.interest, r.principal, r.payment, r.closingBalance]);
    downloadCsv(`graminsathi-${template.id}-schedule.csv`, [header, ...rows]);
  };

  return (
    <div className="mx-auto max-w-lg space-y-4 px-4 py-4 pb-24">
      <div className="no-print flex items-center justify-between gap-2">
        <h2 className="text-lg font-extrabold text-stone-900">{strings.exportTitle}</h2>
        <ReadAloudButton text={template.documents.map((d) => pickText(d.title, language)).join('. ')} language={language} labelListen={strings.listenBtn} labelStop={strings.stopListenBtn} />
      </div>

      <div className="no-print space-y-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <div>
          <label className="block text-xs font-semibold text-stone-700" htmlFor="applicant-name">{strings.applicantNameLabel}</label>
          <input id="applicant-name" type="text" value={applicantName} onChange={(e) => onChangeApplicantName(e.target.value)} placeholder={strings.applicantNamePlaceholder} className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none" />
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button type="button" onClick={() => window.print()} className="flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white"><Printer className="h-4 w-4" /><span>{strings.printPdfBtn}</span></button>
          <button type="button" disabled={loan.schedule.length === 0} onClick={handleCsvDownload} className="flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm font-semibold disabled:opacity-40"><Download className="h-4 w-4" /><span>{strings.downloadCsvBtn}</span></button>
        </div>
      </div>

      <article className="print-sheet space-y-4 rounded-2xl border border-stone-300 bg-white p-5 shadow-sm">
        <header className="border-b border-stone-200 pb-3">
          <div className="text-lg font-extrabold text-emerald-900">GraminSaathi — Application Summary</div>
          <div className="text-xs text-stone-600">{applicantName ? `${applicantName} • ` : ''}{villageName}, {blockName}, {districtName}</div>
          <div className="mt-1 text-xs font-semibold">{pickText(template.name, language)} • Verdict: {verdict.verdict}</div>
        </header>
        <section className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-lg bg-stone-50 p-2.5"><div className="text-stone-500">{strings.schemeLabel}</div><strong>{loan.scheme?.name ?? strings.neitherSchemeShort}</strong></div>
          <div className="rounded-lg bg-stone-50 p-2.5"><div className="text-stone-500">{strings.projectCostLabel}</div><strong>{formatInr(loan.projectCost)}</strong></div>
          <div className="rounded-lg bg-stone-50 p-2.5"><div className="text-stone-500">{strings.loanAmountLabel}</div><strong>{formatInr(loan.loanAmount)}</strong></div>
          <div className="rounded-lg bg-stone-50 p-2.5"><div className="text-stone-500">{strings.contributionLabel}</div><strong>{formatInr(loan.requiredUserContribution)}</strong></div>
          <div className="rounded-lg bg-stone-50 p-2.5"><div className="text-stone-500">{strings.quarterlyInstalmentLabel}</div><strong>{formatInrExact(loan.quarterlyInstalment)}</strong></div>
          <div className="rounded-lg bg-stone-50 p-2.5"><div className="text-stone-500">{strings.reserveLabel}</div><strong>{formatInr(stress.recommendedCashReserve)}</strong></div>
        </section>
        <section>
          <h3 className="text-sm font-bold">{strings.checklistTitle}</h3>
          <div className="mt-2 space-y-2">
            {template.documents.map((doc) => {
              const checked = checkedDocIds.includes(doc.id);
              return (
                <button key={doc.id} type="button" onClick={() => onToggleDoc(doc.id)} className="flex w-full items-start gap-2.5 rounded-xl border border-stone-200 p-2.5 text-left">
                  {checked ? <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" /> : <Square className="mt-0.5 h-4 w-4 shrink-0 text-stone-400" />}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                      <span className={checked ? 'line-through text-stone-500' : ''}>{pickText(doc.title, language)}</span>
                      <span className={`rounded px-1.5 py-0.5 text-[10px] ${doc.required ? 'bg-amber-100 text-amber-900' : 'bg-stone-100 text-stone-600'}`}>{doc.required ? strings.requiredBadge : strings.optionalBadge}</span>
                    </div>
                    <p className="text-[11px] text-stone-600">{pickText(doc.description, language)}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
        <footer className="border-t border-stone-200 pt-2 text-[11px] text-stone-500">{strings.disclaimerNote}</footer>
      </article>
    </div>
  );
}
