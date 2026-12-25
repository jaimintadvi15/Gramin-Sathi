import { DataVerificationIcon, EditIcon } from '../components/icons/index.ts';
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

  const districtContextHeading =
    language === 'gu'
      ? `${district.districtName} જિલ્લાની પૃષ્ઠભૂમિ (ગામની નહીં)`
      : language === 'hi'
        ? `${district.districtName} जिले की पृष्ठभूमि (गांव स्तर नहीं)`
        : `${district.districtName} District Context (Not Village-Specific)`;

  return (
    <div className="mx-auto max-w-lg space-y-8 px-4 py-6 pb-24 lg:max-w-6xl lg:px-8 lg:py-10 lg:pb-16">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#E4E1D9] pb-4">
        <div>
          <div className="gs-section-eyebrow">
            {vName} · {village?.catchmentRadiusKm ?? 8} km radius
          </div>
          <h1 className="mt-1 text-2xl font-bold text-stone-900 sm:text-3xl">
            {strings.feasibilityTitle}
          </h1>
        </div>
        <ReadAloudButton
          text={`${strings.feasibilityTitle}. ${pickText(template.suggestedPriceRange, language)}`}
          language={language}
          labelListen={strings.listenBtn}
          labelStop={strings.stopListenBtn}
        />
      </div>

      {/* Honest Data Separation: Village-Level vs District Context */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-5">
          {/* Village-Specific Facts */}
          <section>
            <div className="flex items-center gap-2 border-b border-stone-300 pb-2">
              <DataVerificationIcon size={18} animation="draw" />
              <h2 className="text-base font-bold text-stone-900">{vName} — {strings.catchmentTitle}</h2>
            </div>
            <dl className="divide-y divide-stone-200 border-b border-stone-200">
              <div className="py-3.5">
                <div className="flex items-baseline justify-between gap-2 text-sm">
                  <dt className="text-stone-600">{strings.populationLabel}</dt>
                  <dd className="font-bold tabular-nums text-stone-900">
                    {village?.population.value?.toLocaleString('en-IN') ?? strings.dataNotAvailable}
                  </dd>
                </div>
                <div className="mt-1">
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

              <div className="py-3.5">
                <div className="flex items-baseline justify-between gap-2 text-sm">
                  <dt className="text-stone-600">{strings.competitorsLabel}</dt>
                  <dd className="font-bold tabular-nums text-stone-900">
                    {competitors.count !== null
                      ? `${competitors.count} (${competitors.density})`
                      : strings.dataNotAvailable}
                  </dd>
                </div>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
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
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] underline underline-offset-2"
                  >
                    <EditIcon size={13} animation="hover" />
                    <span>{strings.editBtn}</span>
                  </button>
                </div>
              </div>
            </dl>
          </section>

          {/* Clearly Labelled District Background */}
          <section>
            <h2 className="border-b border-stone-300 pb-2 text-sm font-bold text-stone-700">
              {districtContextHeading}
            </h2>
            <dl className="divide-y divide-stone-200 border-b border-stone-200">
              <div className="py-3">
                <div className="flex items-baseline justify-between text-sm">
                  <dt className="text-stone-600">{strings.householdsLabel}</dt>
                  <dd className="font-bold tabular-nums text-stone-900">
                    {district.ruralHouseholds.value?.toLocaleString('en-IN') ?? strings.dataNotAvailable}
                  </dd>
                </div>
                <div className="mt-1">
                  <SourceBadge meta={district.ruralHouseholds.meta} strings={strings} />
                </div>
              </div>
              <div className="py-3">
                <div className="flex items-baseline justify-between text-sm">
                  <dt className="text-stone-600">{strings.literacyLabel}</dt>
                  <dd className="font-bold tabular-nums text-stone-900">
                    {district.ruralLiteracyPct.value !== null
                      ? `${district.ruralLiteracyPct.value}%`
                      : strings.dataNotAvailable}
                  </dd>
                </div>
                <div className="mt-1">
                  <SourceBadge meta={district.ruralLiteracyPct.meta} strings={strings} />
                </div>
              </div>
            </dl>
          </section>
        </div>

        {/* Right Column: Channels, Niches, SWOT, Risks */}
        <div className="space-y-8 lg:col-span-7">
          <section className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h2 className="border-b border-stone-300 pb-2 text-base font-bold text-stone-900">
                {strings.channelsTitle}
              </h2>
              <ul className="mt-2.5 divide-y divide-stone-200 text-sm text-stone-700">
                {template.salesChannels.map((c, i) => (
                  <li key={i} className="py-2">{pickText(c, language)}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="border-b border-stone-300 pb-2 text-base font-bold text-stone-900">
                {strings.nichesTitle}
              </h2>
              <ul className="mt-2.5 divide-y divide-stone-200 text-sm text-stone-800">
                {template.underservedNiches.map((n, i) => (
                  <li key={i} className="py-2">{pickText(n, language)}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Clean 2x2 Hairline SWOT Matrix (no pastel boxes) */}
          <section>
            <h2 className="border-b border-stone-300 pb-2 text-base font-bold text-stone-900">
              {strings.swotTitle}
            </h2>
            <div className="mt-3 grid grid-cols-1 border border-stone-300 bg-white sm:grid-cols-2">
              <div className="border-b border-stone-200 p-4 sm:border-r">
                <div className="gs-section-eyebrow text-[#14532D]">{strings.swotS}</div>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-800">
                  {pickText(template.swotHints.strengths[0], language)}
                </p>
              </div>
              <div className="border-b border-stone-200 p-4">
                <div className="gs-section-eyebrow text-[#9A3412]">{strings.swotW}</div>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-800">
                  {pickText(template.swotHints.weaknesses[0], language)}
                </p>
              </div>
              <div className="border-b border-stone-200 p-4 sm:border-b-0 sm:border-r">
                <div className="gs-section-eyebrow text-stone-600">{strings.swotO}</div>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-800">
                  {pickText(template.swotHints.opportunities[0], language)}
                </p>
              </div>
              <div className="p-4">
                <div className="gs-section-eyebrow text-[#991B1B]">{strings.swotT}</div>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-800">
                  {pickText(template.swotHints.threats[0], language)}
                </p>
              </div>
            </div>
          </section>

          {/* Local Risks & Pricing */}
          <section>
            <h2 className="border-b border-stone-300 pb-2 text-base font-bold text-stone-900">
              {strings.risksTitle}
            </h2>
            <dl className="divide-y divide-stone-200 border-b border-stone-200 text-sm">
              <div className="py-3">
                <dt className="font-semibold text-stone-900">{strings.riskSupply}</dt>
                <dd className="mt-0.5 text-stone-600">{pickText(template.localRisks.supply, language)}</dd>
              </div>
              <div className="py-3">
                <dt className="font-semibold text-stone-900">{strings.riskSeasonality}</dt>
                <dd className="mt-0.5 text-stone-600">{pickText(template.localRisks.seasonality, language)}</dd>
              </div>
              <div className="py-3">
                <dt className="font-semibold text-stone-900">{strings.riskSingleBuyer}</dt>
                <dd className="mt-0.5 text-stone-600">{pickText(template.localRisks.singleBuyer, language)}</dd>
              </div>
              <div className="py-3">
                <dt className="font-semibold text-stone-900">{strings.pricingTitle}</dt>
                <dd className="mt-0.5 text-stone-600">{pickText(template.suggestedPriceRange, language)}</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>

      {/* Real Data Coverage Table */}
      <section>
        <h2 className="border-b border-stone-300 pb-2 text-base font-bold text-stone-900">
          {strings.sourceCoverageTitle}
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-stone-300 text-[11px] uppercase tracking-wider text-stone-500">
                <th className="py-2.5 pr-4 font-semibold">Source</th>
                <th className="py-2.5 pr-4 font-semibold">Status</th>
                <th className="py-2.5 pr-4 font-semibold">Year</th>
                <th className="py-2.5 pr-4 font-semibold">Coverage</th>
                <th className="py-2.5 font-semibold">Known Gap</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 bg-white">
              {district.sourceCoverage.map((src) => (
                <tr key={src.id}>
                  <td className="px-2 py-3 font-semibold text-stone-900">{src.name}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`text-[11px] font-bold uppercase ${
                        src.coverageStatus === 'available'
                          ? 'text-[#14532D]'
                          : src.coverageStatus === 'partial'
                            ? 'text-[#9A3412]'
                            : 'text-stone-500'
                      }`}
                    >
                      {src.coverageStatus}
                    </span>
                  </td>
                  <td className="py-3 pr-4 tabular-nums text-stone-600">{src.year}</td>
                  <td className="py-3 pr-4 text-stone-700">{src.granularity}</td>
                  <td className="px-2 py-3 text-stone-600">{src.gaps}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
