import { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon, RotateCcwIcon } from './icons/index.ts';
import type { BusinessCategoryId, Language, RealNumbersInput } from '../data/types.ts';
import type { OperatingEconomics } from '../domain/unitEconomics.ts';
import { DEFAULT_DAYS_OPEN, EMPTY_REAL_NUMBERS } from '../domain/realNumbers.ts';
import { REAL_NUMBERS_TERMS } from '../i18n/realNumbersTerms.ts';
import { formatInr } from '../utils/format.ts';
import { ReadAloudButton } from './VoiceButton.tsx';

function parseOptionalNumber(raw: string): number | null {
  if (raw.trim() === '') return null;
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export function RealNumbersCard({
  language,
  category,
  realNumbers,
  effectiveEconomics,
  activeSource,
  listenLabel,
  stopLabel,
  onChange,
}: {
  language: Language;
  category: BusinessCategoryId;
  realNumbers: RealNumbersInput;
  effectiveEconomics: OperatingEconomics;
  activeSource: 'user_numbers' | 'model_estimate';
  listenLabel: string;
  stopLabel: string;
  onChange: (next: RealNumbersInput) => void;
}) {
  const t = REAL_NUMBERS_TERMS[language];
  const [open, setOpen] = useState(realNumbers.enabled);

  const update = (patch: Partial<RealNumbersInput>) => {
    onChange({ ...realNumbers, enabled: true, ...patch });
  };

  const monthlyLeft = Math.round(
    effectiveEconomics.estimatedMonthlyRevenue - effectiveEconomics.monthlyTotalOpex,
  );

  return (
    <section className="border border-stone-300 bg-white">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-[56px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-stone-50"
      >
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-sm font-bold text-stone-900">{t.cardTitle}</h2>
            <span
              className={`text-[11px] font-semibold ${
                activeSource === 'user_numbers' ? 'text-[#14532D]' : 'text-stone-500'
              }`}
            >
              · {activeSource === 'user_numbers' ? t.badgeUser : t.badgeEstimate}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-stone-500">{t.cardSubtitle}</p>
        </div>
        {open ? (
          <ChevronUpIcon size={16} className="shrink-0 text-stone-500" />
        ) : (
          <ChevronDownIcon size={16} className="shrink-0 text-stone-500" />
        )}
      </button>

      {open && (
        <div className="space-y-4 border-t border-stone-200 px-4 py-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 text-xs font-semibold text-stone-800">
              <input
                type="checkbox"
                checked={realNumbers.enabled}
                onChange={(e) => onChange({ ...realNumbers, enabled: e.target.checked })}
                className="h-4 w-4 accent-[#14532D]"
              />
              <span>{t.toggleUseMine}</span>
            </label>
            <div className="flex items-center gap-2">
              <ReadAloudButton
                text={t.voicePrompt}
                language={language}
                labelListen={listenLabel}
                labelStop={stopLabel}
              />
              <button
                type="button"
                onClick={() => onChange(EMPTY_REAL_NUMBERS)}
                className="gs-btn-secondary min-h-[36px] px-3 py-1 text-xs"
              >
                <RotateCcwIcon size={14} animation="hover" />
                <span>{t.resetBtn}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="gs-label" htmlFor="rn-price">{t.unitPriceLabel[category]}</label>
              <input
                id="rn-price"
                type="number"
                inputMode="decimal"
                min={0}
                value={realNumbers.unitPrice ?? ''}
                onChange={(e) =>
                  update({ unitPrice: parseOptionalNumber(e.target.value), monthlySalesOverride: null })
                }
                placeholder={t.autoPlaceholder}
                className="gs-input font-semibold tabular-nums"
              />
            </div>
            <div>
              <label className="gs-label" htmlFor="rn-units">{t.dailyUnitsLabel[category]}</label>
              <input
                id="rn-units"
                type="number"
                inputMode="decimal"
                min={0}
                value={realNumbers.dailyUnits ?? ''}
                onChange={(e) =>
                  update({ dailyUnits: parseOptionalNumber(e.target.value), monthlySalesOverride: null })
                }
                placeholder={t.autoPlaceholder}
                className="gs-input font-semibold tabular-nums"
              />
            </div>
            <div>
              <label className="gs-label" htmlFor="rn-days">{t.daysOpenLabel}</label>
              <input
                id="rn-days"
                type="number"
                inputMode="numeric"
                min={1}
                max={31}
                value={realNumbers.daysOpenPerMonth ?? DEFAULT_DAYS_OPEN[category]}
                onChange={(e) => update({ daysOpenPerMonth: parseOptionalNumber(e.target.value) })}
                className="gs-input font-semibold tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="gs-label" htmlFor="rn-sales-direct">{t.orDirectSales}</label>
              <input
                id="rn-sales-direct"
                type="number"
                inputMode="numeric"
                min={0}
                value={realNumbers.monthlySalesOverride ?? ''}
                onChange={(e) => update({ monthlySalesOverride: parseOptionalNumber(e.target.value) })}
                placeholder={t.monthlySalesPlaceholder}
                className="gs-input font-semibold tabular-nums"
              />
            </div>
            <div>
              <label className="gs-label" htmlFor="rn-var-cost">{t.varCostLabel[category]}</label>
              <input
                id="rn-var-cost"
                type="number"
                inputMode="numeric"
                min={0}
                value={realNumbers.monthlyVariableCostOverride ?? ''}
                onChange={(e) => update({ monthlyVariableCostOverride: parseOptionalNumber(e.target.value) })}
                placeholder={t.autoPlaceholder}
                className="gs-input font-semibold tabular-nums"
              />
            </div>
            <div>
              <label className="gs-label" htmlFor="rn-fixed-cost">{t.fixedCostLabel[category]}</label>
              <input
                id="rn-fixed-cost"
                type="number"
                inputMode="numeric"
                min={0}
                value={realNumbers.monthlyFixedCostOverride ?? ''}
                onChange={(e) => update({ monthlyFixedCostOverride: parseOptionalNumber(e.target.value) })}
                placeholder={t.autoPlaceholder}
                className="gs-input font-semibold tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 divide-x divide-stone-200 border border-stone-200 bg-[#FAF9F6] text-center tabular-nums">
            <div className="p-2.5">
              <div className="text-[10px] font-medium text-stone-500">{t.previewMonthlyIn}</div>
              <div className="text-sm font-bold text-stone-900">
                {formatInr(Math.round(effectiveEconomics.estimatedMonthlyRevenue))}
              </div>
            </div>
            <div className="p-2.5">
              <div className="text-[10px] font-medium text-stone-500">{t.previewMonthlyOut}</div>
              <div className="text-sm font-bold text-stone-900">
                {formatInr(Math.round(effectiveEconomics.monthlyTotalOpex))}
              </div>
            </div>
            <div className="p-2.5">
              <div className="text-[10px] font-medium text-stone-500">{t.previewMonthlyLeft}</div>
              <div className={`text-sm font-bold ${monthlyLeft >= 0 ? 'text-[#14532D]' : 'text-[#991B1B]'}`}>
                {formatInr(monthlyLeft)}
              </div>
            </div>
          </div>

          {activeSource === 'user_numbers' && (
            <p className="text-xs font-medium text-[#14532D]">{t.updatedNotice}</p>
          )}
        </div>
      )}
    </section>
  );
}
