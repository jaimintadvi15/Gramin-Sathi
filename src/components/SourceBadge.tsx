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
      ? 'bg-[#14532D]'
      : meta.confidence === 'medium'
        ? 'bg-[#B45309]'
        : 'bg-stone-400';

  return (
    <span
      className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-stone-600"
      title={meta.note || undefined}
    >
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`} aria-hidden="true" />
      {updatedByUser && (
        <span className="font-semibold text-[#14532D]">{strings.updatedByYou} ·</span>
      )}
      <span>{meta.source}</span>
      {meta.year !== null && <span className="tabular-nums text-stone-500">({meta.year})</span>}
      <span className="text-stone-400">·</span>
      <span className="text-stone-500">{confLabel}</span>
    </span>
  );
}
