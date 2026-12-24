import type { SourceMeta } from '../data/types.ts';
import type { UiStrings } from '../i18n/index.ts';

interface SourceBadgeProps {
    meta: SourceMeta;
    strings: UiStrings;
    updatedByUser?: boolean;
}

export function SourceBadge({ meta, strings, updatedByUser }: SourceBadgeProps) {
    const confStyle =
        meta.confidence === 'high'
            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
            : meta.confidence === 'medium'
                ? 'bg-amber-50 text-amber-800 border-amber-200'
                : 'bg-stone-100 text-stone-700 border-stone-300';

    const confLabel =
        meta.confidence === 'high'
            ? strings.confidenceHigh
            : meta.confidence === 'medium'
                ? strings.confidenceMedium
                : strings.confidenceLow;

    return (
        <span
            className={`inline-flex flex-wrap items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium leading-tight ${confStyle}`}
            title={meta.note || undefined}
        >
            {updatedByUser && (
                <span className="rounded bg-emerald-700 px-1 text-[10px] font-semibold text-white">
                    {strings.updatedByYou}
                </span>
            )}
            <span>{meta.source}</span>
            {meta.year !== null && <span>• {meta.year}</span>}
            <span>• {confLabel}</span>
        </span>
    );
}

