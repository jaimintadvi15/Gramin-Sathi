import type { CSSProperties } from 'react';

export const ICON_TOKENS = {
  primary: '#174C3C',
  primaryHover: '#0F382C',
  secondary: '#8BAE9A',
  accent: '#C5A46D',
  muted: '#6B726E',
  warning: '#9A6316',
  danger: '#992B2B',
  grid: 24,
  strokeWidth: 1.75,
} as const;

export const ICON_EASE_DRAW = [0.22, 1, 0.36, 1] as const;
export const ICON_EASE_TACTILE = [0.2, 0.8, 0.2, 1] as const;

export type IconAnimationMode =
  | 'none'
  | 'draw'
  | 'scroll'
  | 'hover'
  | 'nav'
  | 'contextual';

export interface IconProps {
  /** Square icon size in pixels or CSS length. Defaults to 24. */
  size?: number | string;
  /** Primary stroke color. Defaults to forest green (#174C3C). */
  color?: string;
  /** Secondary structural stroke color. Defaults to muted sage (#8BAE9A). */
  secondaryColor?: string;
  /** Selective highlight accent color. Defaults to champagne gold (#C5A46D). */
  accentColor?: string;
  /** Stroke width on the 24x24 optical grid. Defaults to 1.75. */
  strokeWidth?: number;
  /** Motion behavior preset. Defaults to 'none' to stay calm in dense UI. */
  animation?: IconAnimationMode;
  /** Marks active navigation or selected state for subtle color/scale cues. */
  active?: boolean;
  /** When true, primary strokes inherit CSS currentColor while keeping clean contrast. */
  inheritColor?: boolean;
  /** Accessible label. Omit for decorative icons (sets aria-hidden). */
  label?: string;
  /** Optional className applied to the root SVG element. */
  className?: string;
  /** Optional inline style applied to the root SVG element. */
  style?: CSSProperties;
}

export function resolveIconColors(props: Pick<IconProps, 'color' | 'secondaryColor' | 'accentColor' | 'inheritColor' | 'active'>) {
  const useCurrent = Boolean(props.inheritColor);
  return {
    primary: useCurrent ? 'currentColor' : (props.color ?? ICON_TOKENS.primary),
    secondary: useCurrent ? 'currentColor' : (props.secondaryColor ?? ICON_TOKENS.secondary),
    accent: useCurrent ? 'currentColor' : (props.accentColor ?? ICON_TOKENS.accent),
    secondaryOpacity: useCurrent ? 0.58 : 1,
    accentOpacity: useCurrent ? 0.92 : 1,
  };
}
