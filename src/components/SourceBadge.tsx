import type { SourceMeta } from '../data/types.ts';
import type { UiStrings } from '../i18n/index.ts';

export function SourceBadge({
  meta,
  strings,
  updatedByUser,
}: {
  meta: SourceMeta;
  strings: UiStrings;
  updatedByUser?: boolean;
}) {
  const confLabel =
    meta.confidence === 'high'
      ? strings.confidenceHigh
      : meta.confidence === 'medium'
        ? strings.confidenceMedium
        : strings.confidenceLow;

  const dotColor =
    meta.confidence === 'high'
      ? 'bg-[#174C3C]'
      : meta.confidence === 'medium'
        ? 'bg-[#C5A46D]'
        : 'bg-[#777F79]/60';

  return (
    <span
      className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#505B55]"
      title={meta.note || undefined}
    >
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`} aria-hidden="true" />
      {updatedByUser && (
        <span className="font-semibold text-[#174C3C]">{strings.updatedByYou} ·</span>
      )}
      <span>{meta.source}</span>
      {meta.year !== null && <span className="tabular-nums text-[#777F79]">({meta.year})</span>}
      <span className="text-[#D4D4CA]">·</span>
      <span className="text-[#777F79]">{confLabel}</span>
    </span>
  );
}
