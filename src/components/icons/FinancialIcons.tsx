import { motion, useReducedMotion } from 'motion/react';
import { IconFrame, getStrokeVariants } from './IconFrame.tsx';
import { ICON_EASE_TACTILE, resolveIconColors, type IconProps } from './types.ts';

/** Loan Calculator — structured ledger calculator with sage display & gold equals mark. */
export function LoanCalculatorIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.08);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.16);
  const isContextual = !reduced && props.animation === 'contextual';

  return (
    <IconFrame {...props}>
      <motion.rect x="4.5" y="2.75" width="15" height="18.5" rx="2.5" stroke={c.primary} {...draw1} />
      <motion.rect
        x="7.5"
        y="5.75"
        width="9"
        height="3.5"
        rx="0.75"
        stroke={c.secondary}
        strokeOpacity={c.secondaryOpacity}
        {...draw2}
      />
      <motion.line x1="8" y1="12.5" x2="9.75" y2="12.5" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.line x1="12" y1="12.5" x2="12.01" y2="12.5" stroke={c.primary} {...draw2} />
      <motion.line x1="8" y1="16" x2="9.75" y2="16" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.line x1="12" y1="16" x2="12.01" y2="16" stroke={c.primary} {...draw2} />
      <motion.line
        x1="15.25"
        y1="12.5"
        x2="15.25"
        y2="16.5"
        stroke={c.accent}
        strokeOpacity={c.accentOpacity}
        variants={
          isContextual
            ? {
                rest: { pathLength: 1 },
                hover: { pathLength: [0.4, 1], transition: { duration: 0.35, ease: ICON_EASE_TACTILE } },
              }
            : undefined
        }
        {...draw3}
      />
    </IconFrame>
  );
}

/** Investment — foundation capital base rising into a gold value seed. */
export function InvestmentIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.1);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.18);
  const isContextual = !reduced && props.animation === 'contextual';

  return (
    <IconFrame {...props}>
      <motion.path d="M4 19.5h16" stroke={c.primary} {...draw1} />
      <motion.path d="M6.5 16h11" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw1} />
      <motion.path d="M12 16V9" stroke={c.primary} {...draw2} />
      <motion.path
        d="M12 12c-2.8 0-4.75-1.6-4.75-4.25 2.6 0 4.75 1.4 4.75 4.25Z"
        stroke={c.secondary}
        strokeOpacity={c.secondaryOpacity}
        {...draw2}
      />
      <motion.circle
        cx="15.5"
        cy="6.25"
        r="2.25"
        stroke={c.accent}
        strokeOpacity={c.accentOpacity}
        variants={
          isContextual
            ? {
                rest: { y: 0 },
                hover: { y: -1.25, transition: { duration: 0.25, ease: ICON_EASE_TACTILE } },
              }
            : undefined
        }
        {...draw3}
      />
    </IconFrame>
  );
}

/** Savings — clean vault vessel with coin entry and gold coin deposit cue. */
export function SavingsIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.1);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.18);
  const isContextual = !reduced && props.animation === 'contextual';

  return (
    <IconFrame {...props}>
      <motion.path
        d="M5 10.5c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2v7.25A2.25 2.25 0 0 1 16.75 20H7.25A2.25 2.25 0 0 1 5 17.75V10.5Z"
        stroke={c.primary}
        {...draw1}
      />
      <motion.path d="M9.5 13h5" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.path d="M9 16.5h6" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.circle
        cx="12"
        cy="4.75"
        r="2"
        stroke={c.accent}
        strokeOpacity={c.accentOpacity}
        variants={
          isContextual
            ? {
                rest: { y: 0 },
                hover: { y: 1.5, transition: { duration: 0.28, ease: ICON_EASE_TACTILE } },
              }
            : undefined
        }
        {...draw3}
      />
    </IconFrame>
  );
}

/** Repayment — balanced quarterly instalment arc with gold anchor node. */
export function RepaymentIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.1);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.18);
  const isContextual = !reduced && props.animation === 'contextual';

  return (
    <IconFrame {...props}>
      <motion.path
        d="M4.75 11.5A7.25 7.25 0 0 1 17.2 6.45"
        stroke={c.primary}
        {...draw1}
      />
      <motion.path
        d="M17.5 3.75V6.7h-2.95"
        stroke={c.primary}
        variants={
          isContextual
            ? {
                rest: { x: 0 },
                hover: { x: 0.6, transition: { duration: 0.2, ease: ICON_EASE_TACTILE } },
              }
            : undefined
        }
        {...draw2}
      />
      <motion.path
        d="M19.25 12.5A7.25 7.25 0 0 1 6.8 17.55"
        stroke={c.secondary}
        strokeOpacity={c.secondaryOpacity}
        {...draw1}
      />
      <motion.path
        d="M6.5 20.25V17.3h2.95"
        stroke={c.secondary}
        strokeOpacity={c.secondaryOpacity}
        {...draw2}
      />
      <motion.circle cx="12" cy="12" r="1.85" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw3} />
    </IconFrame>
  );
}

/** Financial Growth — baseline axis, stepped bars, and gold-tipped upward trajectory. */
export function FinancialGrowthIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.08);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.16);
  const isContextual = !reduced && props.animation === 'contextual';

  return (
    <IconFrame {...props}>
      <motion.path d="M3.5 19.75h17" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw1} />
      <motion.path d="M6.5 19.75v-4.25" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.path d="M11.5 19.75v-7" stroke={c.primary} {...draw2} />
      <motion.path d="M16.5 19.75v-9.5" stroke={c.primary} {...draw2} />
      <motion.path
        d="M5.5 11.75 10.5 8l3.25 2L19 4.75"
        stroke={c.accent}
        strokeOpacity={c.accentOpacity}
        variants={
          isContextual
            ? {
                rest: { pathLength: 1 },
                hover: { pathLength: [0.35, 1], transition: { duration: 0.4, ease: ICON_EASE_TACTILE } },
              }
            : undefined
        }
        {...draw3}
      />
      <motion.path d="M16.25 4.75H19V7.5" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw3} />
    </IconFrame>
  );
}

/** Risk Analysis — architectural shield with calibration indicator. */
export function RiskAnalysisIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.12);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.2);

  return (
    <IconFrame {...props}>
      <motion.path
        d="M12 2.75 4.75 5.65v5.55c0 4.65 3.1 8.5 7.25 10.05 4.15-1.55 7.25-5.4 7.25-10.05V5.65L12 2.75Z"
        stroke={c.primary}
        {...draw1}
      />
      <motion.line x1="12" y1="8.25" x2="12" y2="12.75" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw2} />
      <motion.circle cx="12" cy="15.85" r="0.65" fill={c.accent} stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw3} />
    </IconFrame>
  );
}

/** Balance Sheet — symmetrical two-column financial statement with gold equilibrium bar. */
export function BalanceSheetIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.1);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.18);

  return (
    <IconFrame {...props}>
      <motion.rect x="3.5" y="3.5" width="17" height="17" rx="2.25" stroke={c.primary} {...draw1} />
      <motion.line x1="12" y1="3.5" x2="12" y2="20.5" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.line x1="6.25" y1="8.25" x2="9.5" y2="8.25" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.line x1="14.5" y1="8.25" x2="17.75" y2="8.25" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.line x1="6.25" y1="12" x2="9.5" y2="12" stroke={c.primary} {...draw2} />
      <motion.line x1="14.5" y1="12" x2="17.75" y2="12" stroke={c.primary} {...draw2} />
      <motion.line x1="6.25" y1="16.25" x2="9.5" y2="16.25" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw3} />
      <motion.line x1="14.5" y1="16.25" x2="17.75" y2="16.25" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw3} />
    </IconFrame>
  );
}
