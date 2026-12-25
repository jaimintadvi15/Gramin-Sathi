import type { ReactNode } from 'react';

export type BackdropVariant =
  | 'default'
  | 'verdict'
  | 'planner'
  | 'local'
  | 'loan'
  | 'summary'
  | 'form';

const VARIANT_GRADIENTS: Record<BackdropVariant, string> = {
  default:
    'radial-gradient(ellipse 68% 42% at 8% 0%, rgba(232, 240, 233, 0.72) 0%, transparent 62%), radial-gradient(ellipse 56% 36% at 92% 4%, rgba(242, 239, 230, 0.78) 0%, transparent 58%), linear-gradient(180deg, #FAF9F5 0%, #F7F7F2 100%)',
  verdict:
    'radial-gradient(ellipse 72% 44% at 12% 0%, rgba(232, 240, 233, 0.85) 0%, transparent 64%), radial-gradient(ellipse 48% 32% at 90% 8%, rgba(197, 164, 109, 0.08) 0%, transparent 60%), linear-gradient(180deg, #FAF9F5 0%, #F6F6F1 100%)',
  planner:
    'radial-gradient(ellipse 64% 40% at 85% 0%, rgba(232, 240, 233, 0.68) 0%, transparent 62%), radial-gradient(ellipse 52% 36% at 6% 12%, rgba(242, 239, 230, 0.8) 0%, transparent 60%), linear-gradient(180deg, #FAF9F5 0%, #F5F6F2 100%)',
  local:
    'radial-gradient(ellipse 76% 48% at 50% 0%, rgba(232, 240, 233, 0.78) 0%, transparent 65%), radial-gradient(ellipse 45% 32% at 88% 22%, rgba(242, 239, 230, 0.66) 0%, transparent 58%), linear-gradient(180deg, #FAF9F5 0%, #F4F6F1 100%)',
  loan:
    'radial-gradient(ellipse 64% 40% at 16% 0%, rgba(232, 240, 233, 0.62) 0%, transparent 60%), radial-gradient(ellipse 58% 38% at 88% 2%, rgba(197, 164, 109, 0.09) 0%, transparent 58%), linear-gradient(180deg, #FAF9F5 0%, #F6F5F0 100%)',
  summary:
    'linear-gradient(180deg, #F5F3EC 0%, #FAF9F5 26%, #F5F3EC 100%)',
  form:
    'radial-gradient(ellipse 65% 42% at 22% 0%, rgba(232, 240, 233, 0.72) 0%, transparent 62%), radial-gradient(ellipse 55% 36% at 86% 6%, rgba(242, 239, 230, 0.72) 0%, transparent 60%), linear-gradient(180deg, #FAF9F5 0%, #F6F6F0 100%)',
};

/**
 * Unified, lightweight background canvas applied across every GraminSaathi screen.
 * Combines warm ivory & restrained sage/beige depth with whisper-soft agricultural
 * contour lines behind content (never interferes with text, tables, or print).
 */
export function AppBackdrop({
  variant = 'default',
  showContours = true,
  className = '',
  children,
}: {
  variant?: BackdropVariant;
  showContours?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative min-h-screen overflow-x-clip bg-[#FAF9F5] text-[#26332D] print:bg-white ${className}`}
      style={{ backgroundImage: VARIANT_GRADIENTS[variant] }}
    >
      {showContours && (
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 760"
          preserveAspectRatio="xMidYMin slice"
          className="no-print pointer-events-none absolute inset-x-0 top-0 h-[520px] w-full select-none opacity-[0.55]"
        >
          {/* Subtle terraced-field contour curves — ultra-low contrast, zero distraction */}
          <path
            d="M-60 190C220 110 490 250 820 165C1080 98 1280 128 1500 84"
            fill="none"
            stroke="#174C3C"
            strokeOpacity="0.045"
            strokeWidth="1.25"
          />
          <path
            d="M-60 290C260 215 520 345 860 260C1110 196 1295 225 1500 185"
            fill="none"
            stroke="#1D6548"
            strokeOpacity="0.038"
            strokeWidth="1.1"
          />
          <path
            d="M-60 398C280 328 560 442 900 362C1140 306 1310 330 1500 292"
            fill="none"
            stroke="#C5A46D"
            strokeOpacity="0.075"
            strokeWidth="1"
          />
          {/* Quiet warm horizon sweep along upper-right corner */}
          <path
            d="M840 -10C1020 96 1210 132 1460 108V-10H840Z"
            fill="#E8F0E9"
            fillOpacity="0.32"
          />
        </svg>
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
