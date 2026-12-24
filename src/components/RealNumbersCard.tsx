import { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, SlidersHorizontal } from 'lucide-react';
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
    onChange({
      ...realNumbers,
      enabled: true,
      ...patch,
    });
  };

  const monthlyLeft = Math.round(
    effectiveEconomics.estimatedMonthlyRevenue - effectiveEconomics.monthlyTotalOpex,
  );

  return (
    <section className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex flex-1 items-center gap-2 text-left"
        >
          <div className="rounded-xl bg-emerald-100 p-2 text-emerald-800">
            <SlidersHorizontal className="h-4 w-4" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-extrabold text-stone-900">{t.cardTitle}</h3>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  activeSource === 'user_numbers'
                    ? 'bg-emerald-700 text-white'
                    : 'bg-stone-200 text-stone-700'
                }`}
              >
                {activeSource === 'user_numbers' ? t.badgeUser : t.badgeEstimate}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-stone-600">{t.cardSubtitle}</p>
          </div>
          {open ? (
            <ChevronUp className="ml-auto h-5 w-5 shrink-0 text-stone-500" />
          ) : (
            <ChevronDown className="ml-auto h-5 w-5 shrink-0 text-stone-500" />
          )}
        </button>
      </div>

      {open && (
        <div className="mt-4 space-y-3 border-t border-stone-100 pt-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-xs font-bold text-stone-800">
              <input
                type="checkbox"
                checked={realNumbers.enabled}
                onChange={(e) => onChange({ ...realNumbers, enabled: e.target.checked })}
                className="h-4 w-4 accent-emerald-700"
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
                className="inline-flex items-center gap-1 rounded-full border border-stone-300 px-3 py-1.5 text-[11px] font-semibold text-stone-700 hover:bg-stone-50"
              >
                <RotateCcw className="h-3 w-3" />
                <span>{t.resetBtn}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-[11px] font-bold text-stone-700" htmlFor="rn-price">
                {t.unitPriceLabel[category]}
              </label>
              <input
                id="rn-price"
                type="number"
                inputMode="decimal"
                min={0}
                value={realNumbers.unitPrice ?? ''}
                onChange={(e) =>
                  update({
                    unitPrice: parseOptionalNumber(e.target.value),
                    monthlySalesOverride: null,
                  })
                }
                placeholder={t.autoPlaceholder}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 px-3 py-2 text-sm font-bold text-stone-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700" htmlFor="rn-units">
                {t.dailyUnitsLabel[category]}
              </label>
              <input
                id="rn-units"
                type="number"
                inputMode="decimal"
                min={0}
                value={realNumbers.dailyUnits ?? ''}
                onChange={(e) =>
                  update({
                    dailyUnits: parseOptionalNumber(e.target.value),
                    monthlySalesOverride: null,
                  })
                }
                placeholder={t.autoPlaceholder}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 px-3 py-2 text-sm font-bold text-stone-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700" htmlFor="rn-days">
                {t.daysOpenLabel}
              </label>
              <input
                id="rn-days"
                type="number"
                inputMode="numeric"
                min={1}
                max={31}
                value={realNumbers.daysOpenPerMonth ?? DEFAULT_DAYS_OPEN[category]}
                onChange={(e) =>
                  update({
                    daysOpenPerMonth: parseOptionalNumber(e.target.value),
                  })
                }
                className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 px-3 py-2 text-sm font-bold text-stone-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-[11px] font-bold text-stone-700" htmlFor="rn-sales-direct">
                {t.orDirectSales}
              </label>
              <input
                id="rn-sales-direct"
                type="number"
                inputMode="numeric"
                min={0}
                value={realNumbers.monthlySalesOverride ?? ''}
                onChange={(e) =>
                  update({ monthlySalesOverride: parseOptionalNumber(e.target.value) })
                }
                placeholder={t.monthlySalesPlaceholder}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 px-3 py-2 text-sm font-bold text-stone-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700" htmlFor="rn-var-cost">
                {t.varCostLabel[category]}
              </label>
              <input
                id="rn-var-cost"
                type="number"
                inputMode="numeric"
                min={0}
                value={realNumbers.monthlyVariableCostOverride ?? ''}
                onChange={(e) =>
                  update({ monthlyVariableCostOverride: parseOptionalNumber(e.target.value) })
                }
                placeholder={t.autoPlaceholder}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 px-3 py-2 text-sm font-bold text-stone-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700" htmlFor="rn-fixed-cost">
                {t.fixedCostLabel[category]}
              </label>
              <input
                id="rn-fixed-cost"
                type="number"
                inputMode="numeric"
                min={0}
                value={realNumbers.monthlyFixedCostOverride ?? ''}
                onChange={(e) =>
                  update({ monthlyFixedCostOverride: parseOptionalNumber(e.target.value) })
                }
                placeholder={t.autoPlaceholder}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 px-3 py-2 text-sm font-bold text-stone-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 rounded-xl bg-stone-50 p-3 text-center text-xs">
            <div>
              <div className="text-[10px] font-semibold text-stone-500">{t.previewMonthlyIn}</div>
              <strong className="text-sm text-stone-900">
                {formatInr(Math.round(effectiveEconomics.estimatedMonthlyRevenue))}
              </strong>
            </div>
            <div>
              <div className="text-[10px] font-semibold text-stone-500">{t.previewMonthlyOut}</div>
              <strong className="text-sm text-stone-900">
                {formatInr(Math.round(effectiveEconomics.monthlyTotalOpex))}
              </strong>
            </div>
            <div>
              <div className="text-[10px] font-semibold text-stone-500">{t.previewMonthlyLeft}</div>
              <strong
                className={`text-sm ${monthlyLeft >= 0 ? 'text-emerald-800' : 'text-red-700'}`}
              >
                {formatInr(monthlyLeft)}
              </strong>
            </div>
          </div>

          {activeSource === 'user_numbers' && (
            <p className="text-[11px] font-semibold text-emerald-800">{t.updatedNotice}</p>
          )}
        </div>
      )}
    </section>
  );
}
