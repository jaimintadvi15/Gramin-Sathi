import { Edit3 } from 'lucide-react';
import type { CategoryTemplate, DistrictDataSnapshot, Language, VillageRecord } from '../data/types.ts';
import type { EffectiveCompetitorProfile } from '../domain/unitEconomics.ts';
import { pickText, type UiStrings } from '../i18n/index.ts';
import { SourceBadge } from '../components/SourceBadge.tsx';
import { ReadAloudButton } from '../components/VoiceButton.tsx';

export function FeasibilityScreen({
  language,
  strings,
  district,
  village,
  customVillageName,
  template,
  competitors,
  onOpenVerify,
}: {
  language: Language;
  strings: UiStrings;
  district: DistrictDataSnapshot;
  village: VillageRecord | undefined;
  customVillageName: string;
  template: CategoryTemplate;
  competitors: EffectiveCompetitorProfile;
  onOpenVerify: () => void;
}) {
  const vName = village?.name ?? (customVillageName.trim() || district.districtName);

  return (
    <div className="mx-auto max-w-lg space-y-4 px-4 py-4 pb-24 lg:max-w-6xl lg:px-6 lg:py-6 lg:pb-12">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-extrabold text-stone-900">{strings.feasibilityTitle}</h2>
        <ReadAloudButton
          text={`${strings.feasibilityTitle}. ${pickText(template.suggestedPriceRange, language)}`}
          language={language}
          labelListen={strings.listenBtn}
          labelStop={strings.stopListenBtn}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
        <div className="space-y-4 lg:col-span-5">
          <section className="space-y-2.5 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-stone-900">{strings.catchmentTitle}</h3>
              <span className="text-xs text-stone-500">
                {vName} ({village?.catchmentRadiusKm ?? 8} km)
              </span>
            </div>

            <div className="rounded-xl bg-stone-50 p-3">
              <div className="flex justify-between text-xs">
                <span className="text-stone-600">{strings.populationLabel}</span>
                <strong>{village?.population.value?.toLocaleString('en-IN') ?? strings.dataNotAvailable}</strong>
              </div>
              <div className="mt-1.5">
                <SourceBadge
                  meta={
                    village?.population.meta ?? {
                      source: 'Not in Census offline list',
                      year: null,
                      confidence: 'low',
                    }
                  }
                  strings={strings}
                />
              </div>
            </div>

            <div className="rounded-xl bg-stone-50 p-3">
              <div className="flex justify-between text-xs">
                <span className="text-stone-600">{strings.householdsLabel}</span>
                <strong>{district.ruralHouseholds.value?.toLocaleString('en-IN') ?? strings.dataNotAvailable}</strong>
              </div>
              <div className="mt-1.5">
                <SourceBadge meta={district.ruralHouseholds.meta} strings={strings} />
              </div>
            </div>

            <div className="rounded-xl bg-stone-50 p-3">
              <div className="flex justify-between text-xs">
                <span className="text-stone-600">{strings.literacyLabel}</span>
                <strong>
                  {district.ruralLiteracyPct.value !== null
                    ? `${district.ruralLiteracyPct.value}%`
                    : strings.dataNotAvailable}
                </strong>
              </div>
              <div className="mt-1.5">
                <SourceBadge meta={district.ruralLiteracyPct.meta} strings={strings} />
              </div>
            </div>

            <div className="rounded-xl bg-stone-50 p-3">
              <div className="flex justify-between text-xs">
                <span className="text-stone-600">{strings.competitorsLabel}</span>
                <strong>
                  {competitors.count !== null
                    ? `${competitors.count} (${competitors.density})`
                    : strings.dataNotAvailable}
                </strong>
              </div>
              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                <SourceBadge
                  meta={{
                    source: competitors.sourceLabel,
                    year: competitors.updatedByUser ? 2026 : null,
                    confidence: competitors.updatedByUser ? 'high' : 'low',
                  }}
                  updatedByUser={competitors.updatedByUser}
                  strings={strings}
                />
                <button
                  type="button"
                  onClick={onOpenVerify}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
                >
                  <Edit3 className="h-3 w-3" />
                  <span>{strings.editBtn}</span>
                </button>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <div>
              <h3 className="text-sm font-bold text-stone-900">{strings.channelsTitle}</h3>
              <ul className="mt-2 list-inside list-disc space-y-1 text-xs text-stone-700">
                {template.salesChannels.map((c, i) => (
                  <li key={i}>{pickText(c, language)}</li>
                ))}
              </ul>
            </div>
            <div className="border-t border-stone-100 pt-3">
              <h3 className="text-sm font-bold text-stone-900">{strings.nichesTitle}</h3>
              <ul className="mt-2 space-y-1.5">
                {template.underservedNiches.map((n, i) => (
                  <li key={i} className="rounded-xl bg-emerald-50 px-3 py-2 text-xs text-emerald-950">
                    {pickText(n, language)}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-bold text-stone-900">{strings.swotTitle}</h3>
            <div className="mt-2.5 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
              <div className="rounded-xl bg-emerald-50 p-3">
                <strong>{strings.swotS}</strong>
                <p className="mt-1 text-emerald-900">{pickText(template.swotHints.strengths[0], language)}</p>
              </div>
              <div className="rounded-xl bg-amber-50 p-3">
                <strong>{strings.swotW}</strong>
                <p className="mt-1 text-amber-900">{pickText(template.swotHints.weaknesses[0], language)}</p>
              </div>
              <div className="rounded-xl bg-sky-50 p-3">
                <strong>{strings.swotO}</strong>
                <p className="mt-1 text-sky-900">{pickText(template.swotHints.opportunities[0], language)}</p>
              </div>
              <div className="rounded-xl bg-rose-50 p-3">
                <strong>{strings.swotT}</strong>
                <p className="mt-1 text-rose-900">{pickText(template.swotHints.threats[0], language)}</p>
              </div>
            </div>
          </section>

          <section className="space-y-2 rounded-2xl border border-stone-200 bg-white p-4 text-xs text-stone-700 shadow-sm">
            <h3 className="text-sm font-bold text-stone-900">{strings.risksTitle}</h3>
            <p>
              <strong className="text-stone-900">{strings.riskSupply}: </strong>
              {pickText(template.localRisks.supply, language)}
            </p>
            <p>
              <strong className="text-stone-900">{strings.riskSeasonality}: </strong>
              {pickText(template.localRisks.seasonality, language)}
            </p>
            <p>
              <strong className="text-stone-900">{strings.riskSingleBuyer}: </strong>
              {pickText(template.localRisks.singleBuyer, language)}
            </p>
            <div className="border-t border-stone-100 pt-2">
              <h3 className="text-sm font-bold text-stone-900">{strings.pricingTitle}</h3>
              <p className="mt-1">{pickText(template.suggestedPriceRange, language)}</p>
            </div>
          </section>
        </div>
      </div>

      <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <h3 className="text-sm font-bold text-stone-900">{strings.sourceCoverageTitle}</h3>
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {district.sourceCoverage.map((src) => (
            <div key={src.id} className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold">{src.name}</span>
                <span className="rounded-full bg-stone-200 px-2 py-0.5 text-[10px] font-bold uppercase">
                  {src.coverageStatus}
                </span>
              </div>
              <div className="mt-0.5 text-[11px] text-stone-500">
                {src.year} • {src.granularity}
              </div>
              <p className="mt-1 text-stone-700">{src.summary}</p>
              <p className="mt-1 text-[11px] text-amber-800">Gap: {src.gaps}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
