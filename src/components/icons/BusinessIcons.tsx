import { motion, useReducedMotion } from 'motion/react';
import { IconFrame, getStrokeVariants } from './IconFrame.tsx';
import { resolveIconColors, type IconProps } from './types.ts';

/** Business Planning — structured strategy board with milestone markers and gold target. */
export function BusinessPlanningIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.1);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.18);

  return (
    <IconFrame {...props}>
      <motion.rect x="4" y="4" width="16" height="16" rx="2.25" stroke={c.primary} {...draw1} />
      <motion.path d="M8 9h5.5" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.path d="M8 12.75h8" stroke={c.primary} {...draw2} />
      <motion.path d="M8 16.25h4.25" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.circle cx="16.25" cy="9" r="1.25" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw3} />
    </IconFrame>
  );
}

/** Entrepreneurship — grounded stepping foundation with gold upward beacon. */
export function EntrepreneurshipIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.1);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.18);

  return (
    <IconFrame {...props}>
      <motion.path d="M4 19.5h16" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw1} />
      <motion.path d="M6.25 19.5v-5.25H10" stroke={c.primary} {...draw1} />
      <motion.path d="M10 19.5v-9h4" stroke={c.primary} {...draw2} />
      <motion.path d="M14 19.5V6.75h3.75v12.75" stroke={c.primary} {...draw2} />
      <motion.path d="M6.75 10.5 11.75 5.5" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw3} />
      <motion.path d="M8.75 5.5h3v3" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw3} />
    </IconFrame>
  );
}

/** Agriculture — symmetric leaf furrow with gold grain seed accent. */
export function AgricultureIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.1);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.18);

  return (
    <IconFrame {...props}>
      <motion.path d="M4 19.5c2.5-1.2 5.2-1.75 8-1.75s5.5.55 8 1.75" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw1} />
      <motion.path d="M12 17.5V8.75" stroke={c.primary} {...draw1} />
      <motion.path d="M12 14c-3.4 0-5.75-2.05-5.75-5.25 3.15 0 5.75 1.75 5.75 5.25Z" stroke={c.primary} {...draw2} />
      <motion.path d="M12 12.25c3 0 5.25-1.75 5.25-4.75-2.85 0-5.25 1.55-5.25 4.75Z" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.circle cx="12" cy="5.5" r="1.4" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw3} />
    </IconFrame>
  );
}

/** Dairy Business — modern minimalist milk vessel with sage band and gold droplet. */
export function DairyBusinessIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.1);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.18);

  return (
    <IconFrame {...props}>
      <motion.path d="M8.5 3.5h7" stroke={c.primary} {...draw1} />
      <motion.path d="M9.25 3.5v3.25L6.5 10.5v7.75A2.25 2.25 0 0 0 8.75 20.5h6.5a2.25 2.25 0 0 0 2.25-2.25V10.5l-2.75-3.75V3.5" stroke={c.primary} {...draw1} />
      <motion.path d="M7.25 13.75h9.5" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.path d="M12 9.25c.85 1.1 1.5 1.85 1.5 2.55a1.5 1.5 0 0 1-3 0c0-.7.65-1.45 1.5-2.55Z" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw3} />
    </IconFrame>
  );
}

/** Local Marketplace — minimalist rural storefront awning with counter & gold accent. */
export function LocalMarketplaceIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.1);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.18);

  return (
    <IconFrame {...props}>
      <motion.path d="M4.5 9.25 6.2 4.25h11.6l1.7 5" stroke={c.primary} {...draw1} />
      <motion.path d="M4 9.25a2.65 2.65 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.65 2.65 0 0 0 5.3 0" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw2} />
      <motion.path d="M5.75 11.75V19a1.25 1.25 0 0 0 1.25 1.25h10A1.25 1.25 0 0 0 18.25 19v-7.25" stroke={c.primary} {...draw1} />
      <motion.path d="M10.25 20.25v-5h3.5v5" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
    </IconFrame>
  );
}

/** Business Feasibility — calibrated lens with golden verification tick. */
export function BusinessFeasibilityIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.1);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.18);

  return (
    <IconFrame {...props}>
      <motion.circle cx="10.75" cy="10.75" r="6.75" stroke={c.primary} {...draw1} />
      <motion.path d="M15.75 15.75 20 20" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.path d="M7.75 11 9.85 13.1 13.9 8.75" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw3} />
    </IconFrame>
  );
}
