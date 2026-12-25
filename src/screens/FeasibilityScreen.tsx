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
      <div className="gs-page-header flex flex-wrap items-end justify-between gap-3 pb-4">
        <div>
          <div className="gs-section-eyebrow">
            {vName} · {village?.catchmentRadiusKm ?? 8} km radius
          </div>
          <h1 className="mt-1 text-2xl font-extrabold text-[#26332D] sm:text-3xl">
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
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          {/* Village-Specific Facts */}
          <section className="gs-surface p-5">
            <div className="flex items-center gap-2 border-b border-[#E5E5DE] pb-2.5">
              <DataVerificationIcon size={18} animation="draw" />
              <h2 className="text-base font-bold text-[#26332D]">{vName} — {strings.catchmentTitle}</h2>
            </div>
            <dl className="divide-y divide-[#E5E5DE]">
              <div className="py-3.5">
                <div className="flex items-baseline justify-between gap-2 text-sm">
                  <dt className="text-[#505B55]">{strings.populationLabel}</dt>
                  <dd className="font-bold tabular-nums text-[#26332D]">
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
                  <dt className="text-[#505B55]">{strings.competitorsLabel}</dt>
                  <dd className="font-bold tabular-nums text-[#26332D]">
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
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#174C3C] underline decoration-[#C5A46D] underline-offset-2 hover:text-[#1D6548]"
                  >
                    <EditIcon size={13} animation="hover" />
                    <span>{strings.editBtn}</span>
                  </button>
                </div>
              </div>
            </dl>
          </section>

          {/* Clearly Labelled District Background */}
          <section className="gs-surface-beige p-5">
            <h2 className="border-b border-[#DDD7C8] pb-2 text-sm font-bold text-[#26332D]">
              {districtContextHeading}
            </h2>
            <dl className="divide-y divide-[#DDD7C8]">
              <div className="py-3">
                <div className="flex items-baseline justify-between text-sm">
                  <dt className="text-[#505B55]">{strings.householdsLabel}</dt>
                  <dd className="font-bold tabular-nums text-[#26332D]">
                    {district.ruralHouseholds.value?.toLocaleString('en-IN') ?? strings.dataNotAvailable}
                  </dd>
                </div>
                <div className="mt-1">
                  <SourceBadge meta={district.ruralHouseholds.meta} strings={strings} />
                </div>
              </div>
              <div className="py-3">
                <div className="flex items-baseline justify-between text-sm">
                  <dt className="text-[#505B55]">{strings.literacyLabel}</dt>
                  <dd className="font-bold tabular-nums text-[#26332D]">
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
        <div className="space-y-6 lg:col-span-7">
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="gs-surface p-5">
              <h2 className="border-b border-[#E5E5DE] pb-2 text-base font-bold text-[#26332D]">
                {strings.channelsTitle}
              </h2>
              <ul className="mt-2 divide-y divide-[#E5E5DE] text-sm text-[#505B55]">
                {template.salesChannels.map((c, i) => (
                  <li key={i} className="py-2">{pickText(c, language)}</li>
                ))}
              </ul>
            </div>
            <div className="gs-surface-sage p-5">
              <h2 className="border-b border-[#D5E2D7] pb-2 text-base font-bold text-[#174C3C]">
                {strings.nichesTitle}
              </h2>
              <ul className="mt-2 divide-y divide-[#D5E2D7] text-sm text-[#26332D]">
                {template.underservedNiches.map((n, i) => (
                  <li key={i} className="py-2">{pickText(n, language)}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Clean 2x2 Semantic SWOT Matrix */}
          <section className="gs-surface p-5">
            <h2 className="border-b border-[#E5E5DE] pb-2 text-base font-bold text-[#26332D]">
              {strings.swotTitle}
            </h2>
            <div className="mt-3 grid grid-cols-1 overflow-hidden rounded-lg border border-[#E5E5DE] sm:grid-cols-2">
              <div className="border-b border-[#E5E5DE] bg-[#E8F0E9]/45 p-4 sm:border-r">
                <div className="gs-section-eyebrow text-[#174C3C]">{strings.swotS}</div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#26332D]">
                  {pickText(template.swotHints.strengths[0], language)}
                </p>
              </div>
              <div className="border-b border-[#E5E5DE] bg-[#FAF3E6]/55 p-4">
                <div className="gs-section-eyebrow text-[#8F5A12]">{strings.swotW}</div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#26332D]">
                  {pickText(template.swotHints.weaknesses[0], language)}
                </p>
              </div>
              <div className="border-b border-[#E5E5DE] bg-[#F2F6F1]/55 p-4 sm:border-b-0 sm:border-r">
                <div className="gs-section-eyebrow text-[#1D6548]">{strings.swotO}</div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#26332D]">
                  {pickText(template.swotHints.opportunities[0], language)}
                </p>
              </div>
              <div className="bg-[#FBF0EE]/55 p-4">
                <div className="gs-section-eyebrow text-[#8E2A2A]">{strings.swotT}</div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#26332D]">
                  {pickText(template.swotHints.threats[0], language)}
                </p>
              </div>
            </div>
          </section>

          {/* Local Risks & Pricing */}
          <section className="gs-surface p-5">
            <h2 className="border-b border-[#E5E5DE] pb-2 text-base font-bold text-[#26332D]">
              {strings.risksTitle}
            </h2>
            <dl className="divide-y divide-[#E5E5DE] text-sm">
              <div className="py-3">
                <dt className="font-semibold text-[#26332D]">{strings.riskSupply}</dt>
                <dd className="mt-0.5 text-[#505B55]">{pickText(template.localRisks.supply, language)}</dd>
              </div>
              <div className="py-3">
                <dt className="font-semibold text-[#26332D]">{strings.riskSeasonality}</dt>
                <dd className="mt-0.5 text-[#505B55]">{pickText(template.localRisks.seasonality, language)}</dd>
              </div>
              <div className="py-3">
                <dt className="font-semibold text-[#26332D]">{strings.riskSingleBuyer}</dt>
                <dd className="mt-0.5 text-[#505B55]">{pickText(template.localRisks.singleBuyer, language)}</dd>
              </div>
              <div className="py-3">
                <dt className="font-semibold text-[#26332D]">{strings.pricingTitle}</dt>
                <dd className="mt-0.5 text-[#505B55]">{pickText(template.suggestedPriceRange, language)}</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>

      {/* Real Data Coverage Table */}
      <section>
        <h2 className="mb-3 text-base font-bold text-[#26332D]">
          {strings.sourceCoverageTitle}
        </h2>
        <div className="gs-table-shell overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead className="gs-table-head">
              <tr className="text-[11px] uppercase tracking-wider text-[#505B55]">
                <th className="px-4 py-3 font-semibold">Source</th>
                <th className="py-3 pr-4 font-semibold">Status</th>
                <th className="py-3 pr-4 font-semibold">Year</th>
                <th className="py-3 pr-4 font-semibold">Coverage</th>
                <th className="px-4 py-3 font-semibold">Known Gap</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5DE] bg-white">
              {district.sourceCoverage.map((src) => (
                <tr key={src.id} className="transition-colors hover:bg-[#F2F6F1]/45">
                  <td className="px-4 py-3 font-semibold text-[#26332D]">{src.name}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                        src.coverageStatus === 'available'
                          ? 'bg-[#E8F0E9] text-[#174C3C]'
                          : src.coverageStatus === 'partial'
                            ? 'bg-[#FAF3E6] text-[#8F5A12]'
                            : 'bg-[#F2EFE6] text-[#505B55]'
                      }`}
                    >
                      {src.coverageStatus}
                    </span>
                  </td>
                  <td className="py-3 pr-4 tabular-nums text-[#505B55]">{src.year}</td>
                  <td className="py-3 pr-4 text-[#26332D]">{src.granularity}</td>
                  <td className="px-4 py-3 text-[#505B55]">{src.gaps}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
