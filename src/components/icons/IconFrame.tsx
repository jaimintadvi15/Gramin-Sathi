import type { ReactNode } from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import type { LucideIcon } from 'lucide-react';
import {
  ICON_EASE_DRAW,
  ICON_EASE_TACTILE,
  ICON_TOKENS,
  type IconAnimationMode,
  type IconProps,
} from './types.ts';

/** Shared path-draw variants for crisp entrance reveals. */
export function getStrokeVariants(
  animation: IconAnimationMode | undefined,
  reduced: boolean | null,
  delay = 0,
): {
  initial?: { pathLength: number; opacity: number };
  animate?: { pathLength: number; opacity: number };
  whileInView?: { pathLength: number; opacity: number };
  viewport?: { once: boolean; amount: number };
  transition?: { duration: number; delay: number; ease: readonly [number, number, number, number] };
} {
  if (reduced || (animation !== 'draw' && animation !== 'scroll')) {
    return {};
  }
  const target = { pathLength: 1, opacity: 1 };
  const transition = {
    duration: 0.55,
    delay,
    ease: ICON_EASE_DRAW,
  };
  if (animation === 'scroll') {
    return {
      initial: { pathLength: 0.08, opacity: 0.25 },
      whileInView: target,
      viewport: { once: true, amount: 0.35 },
      transition,
    };
  }
  return {
    initial: { pathLength: 0.08, opacity: 0.25 },
    animate: target,
    transition,
  };
}

export const svgHoverVariants: Variants = {
  rest: { scale: 1, y: 0 },
  hover: {
    scale: 1.045,
    y: -0.5,
    transition: { duration: 0.2, ease: ICON_EASE_TACTILE },
  },
  tap: {
    scale: 0.97,
    transition: { duration: 0.12, ease: ICON_EASE_TACTILE },
  },
};

export const navIconVariants: Variants = {
  rest: { scale: 1, y: 0 },
  active: {
    scale: 1.04,
    y: -1,
    transition: { duration: 0.22, ease: ICON_EASE_TACTILE },
  },
  hover: {
    scale: 1.05,
    y: -1,
    transition: { duration: 0.18, ease: ICON_EASE_TACTILE },
  },
};

export function IconFrame({
  size = ICON_TOKENS.grid,
  strokeWidth = ICON_TOKENS.strokeWidth,
  animation = 'none',
  active = false,
  label,
  className = '',
  style,
  children,
}: Omit<IconProps, 'color' | 'secondaryColor' | 'accentColor' | 'inheritColor'> & {
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  const isInteractive = !reduced && (animation === 'hover' || animation === 'contextual');
  const isNav = !reduced && animation === 'nav';

  const a11yProps = label
    ? { role: 'img' as const, 'aria-label': label }
    : { 'aria-hidden': true as const };

  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block shrink-0 align-middle transition-colors duration-200 ${className}`}
      style={{ background: 'transparent', ...style }}
      variants={isNav ? navIconVariants : isInteractive ? svgHoverVariants : undefined}
      initial={isNav ? (active ? 'active' : 'rest') : isInteractive ? 'rest' : undefined}
      animate={isNav ? (active ? 'active' : 'rest') : undefined}
      whileHover={isNav || isInteractive ? 'hover' : undefined}
      whileTap={isInteractive ? 'tap' : undefined}
      {...a11yProps}
    >
      {children}
    </motion.svg>
  );
}

/**
 * Wraps any Lucide React icon to enforce the GraminSaathi 24px optical grid,
 * 1.75px stroke weight, rounded caps/joins, forest-green palette, and subtle motion.
 */
export function LucideIconFrame({
  icon: Icon,
  size = ICON_TOKENS.grid,
  color,
  strokeWidth = ICON_TOKENS.strokeWidth,
  animation = 'none',
  active = false,
  inheritColor = false,
  label,
  className = '',
  style,
}: IconProps & { icon: LucideIcon }) {
  const reduced = useReducedMotion();
  const resolvedColor = inheritColor ? 'currentColor' : (color ?? ICON_TOKENS.primary);
  const isHover = !reduced && animation === 'hover';
  const isNav = !reduced && animation === 'nav';
  const isScroll = !reduced && animation === 'scroll';
  const isDraw = !reduced && animation === 'draw';

  const a11yProps = label
    ? { role: 'img' as const, 'aria-label': label }
    : { 'aria-hidden': true as const };

  if (isHover || isNav || isScroll || isDraw) {
    return (
      <motion.span
        className={`inline-flex shrink-0 items-center justify-center transition-colors duration-200 ${className}`}
        style={{ width: size, height: size, color: resolvedColor, ...style }}
        initial={
          isDraw || isScroll
            ? { opacity: 0.35, scale: 0.94 }
            : isNav
              ? active
                ? { scale: 1.04, y: -0.5 }
                : { scale: 1, y: 0 }
              : { scale: 1 }
        }
        animate={
          isDraw
            ? { opacity: 1, scale: 1 }
            : isNav
              ? active
                ? { scale: 1.04, y: -0.5 }
                : { scale: 1, y: 0 }
              : undefined
        }
        whileInView={isScroll ? { opacity: 1, scale: 1 } : undefined}
        viewport={isScroll ? { once: true, amount: 0.35 } : undefined}
        whileHover={isHover || isNav ? { scale: 1.05, y: -0.5 } : undefined}
        transition={{ duration: isDraw || isScroll ? 0.38 : 0.18, ease: ICON_EASE_TACTILE }}
        {...a11yProps}
      >
        <Icon
          size={size}
          color={resolvedColor}
          strokeWidth={strokeWidth}
          absoluteStrokeWidth={false}
          className="h-full w-full"
        />
      </motion.span>
    );
  }

  return (
    <Icon
      size={size}
      color={resolvedColor}
      strokeWidth={strokeWidth}
      absoluteStrokeWidth={false}
      className={`shrink-0 transition-colors duration-200 ${className}`}
      style={style}
      {...a11yProps}
    />
  );
}
