import { motion, useReducedMotion } from 'motion/react';
import { IconFrame, getStrokeVariants } from './IconFrame.tsx';
import { resolveIconColors, type IconProps } from './types.ts';

/** GraminSaathi Brand Mark — architectural frame enclosing twin leaf & gold seed apex. */
export function GraminSaathiMark(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.12);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.22);

  return (
    <IconFrame {...props}>
      <motion.rect x="3" y="3" width="18" height="18" rx="4" stroke={c.primary} {...draw1} />
      <motion.path d="M12 17.25v-6.5" stroke={c.primary} {...draw2} />
      <motion.path
        d="M12 14.5c-2.65 0-4.5-1.5-4.5-3.95 2.45 0 4.5 1.35 4.5 3.95Z"
        stroke={c.primary}
        {...draw2}
      />
      <motion.path
        d="M12 12.75c2.35 0 4.1-1.35 4.1-3.55-2.2 0-4.1 1.2-4.1 3.55Z"
        stroke={c.secondary}
        strokeOpacity={c.secondaryOpacity}
        {...draw2}
      />
      <motion.circle cx="12" cy="7.25" r="1.1" fill={c.accent} stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw3} />
    </IconFrame>
  );
}

/** Dashboard — clean bento grid with selective champagne gold anchor tile. */
export function DashboardIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.08);

  return (
    <IconFrame {...props}>
      <motion.rect x="3.5" y="3.5" width="7.25" height="9" rx="1.5" stroke={c.primary} {...draw1} />
      <motion.rect
        x="13.25"
        y="3.5"
        width="7.25"
        height="5.25"
        rx="1.5"
        stroke={c.accent}
        strokeOpacity={c.accentOpacity}
        {...draw2}
      />
      <motion.rect
        x="13.25"
        y="11.5"
        width="7.25"
        height="9"
        rx="1.5"
        stroke={c.primary}
        {...draw1}
      />
      <motion.rect
        x="3.5"
        y="15.25"
        width="7.25"
        height="5.25"
        rx="1.5"
        stroke={c.secondary}
        strokeOpacity={c.secondaryOpacity}
        {...draw2}
      />
    </IconFrame>
  );
}

/** Documents — crisp folded dossier sheet with sage lines and gold corner crease. */
export function DocumentsIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.1);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.18);

  return (
    <IconFrame {...props}>
      <motion.path
        d="M14 3.5H7.25A2.25 2.25 0 0 0 5 5.75v12.5a2.25 2.25 0 0 0 2.25 2.25h9.5A2.25 2.25 0 0 0 19 18.25V8.5L14 3.5Z"
        stroke={c.primary}
        {...draw1}
      />
      <motion.path d="M14 3.5v4.25a.75.75 0 0 0 .75.75H19" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw3} />
      <motion.path d="M8.5 12.25h7" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.path d="M8.5 16h4.75" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
    </IconFrame>
  );
}

/** Reports — executive report sheet with inline bar summary and gold header mark. */
export function ReportsIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.1);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.18);

  return (
    <IconFrame {...props}>
      <motion.rect x="4.5" y="3.5" width="15" height="17" rx="2.25" stroke={c.primary} {...draw1} />
      <motion.path d="M8.25 7.5h4.25" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw3} />
      <motion.path d="M8.75 16.5v-3" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.path d="M12 16.5v-5" stroke={c.primary} {...draw2} />
      <motion.path d="M15.25 16.5v-3.75" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
    </IconFrame>
  );
}

/** Settings — precision fintech calibration sliders with gold active detent. */
export function SettingsIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.1);

  return (
    <IconFrame {...props}>
      <motion.path d="M4 7h10.5M18.5 7H20" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw1} />
      <motion.circle cx="16.5" cy="7" r="2" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw2} />
      <motion.path d="M4 12h3.5M11.5 12H20" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw1} />
      <motion.circle cx="9.5" cy="12" r="2" stroke={c.primary} {...draw2} />
      <motion.path d="M4 17h10M18 17h2" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw1} />
      <motion.circle cx="16" cy="17" r="2" stroke={c.primary} {...draw2} />
    </IconFrame>
  );
}

/** Notifications — restrained bell silhouette with gold status indicator. */
export function NotificationsIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.12);

  return (
    <IconFrame {...props}>
      <motion.path
        d="M17.5 15.75V10.5a5.5 5.5 0 0 0-11 0v5.25L4.75 17.5h14.5l-1.75-1.75Z"
        stroke={c.primary}
        {...draw1}
      />
      <motion.path d="M9.75 19.75a2.4 2.4 0 0 0 4.5 0" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.circle cx="17.5" cy="5.75" r="1.45" fill={c.accent} stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw2} />
    </IconFrame>
  );
}

/** Navigation — precision compass dial with gold needle tip. */
export function NavigationIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.12);

  return (
    <IconFrame {...props}>
      <motion.circle cx="12" cy="12" r="8.5" stroke={c.primary} {...draw1} />
      <motion.path
        d="m15.35 8.65-2.1 4.6-4.6 2.1 2.1-4.6 4.6-2.1Z"
        stroke={c.accent}
        strokeOpacity={c.accentOpacity}
        {...draw2}
      />
      <motion.circle cx="12" cy="12" r="0.6" fill={c.primary} stroke={c.primary} {...draw2} />
    </IconFrame>
  );
}
