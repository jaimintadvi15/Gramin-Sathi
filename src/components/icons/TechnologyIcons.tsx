import { motion, useReducedMotion } from 'motion/react';
import { IconFrame, getStrokeVariants } from './IconFrame.tsx';
import { ICON_EASE_TACTILE, resolveIconColors, type IconProps } from './types.ts';

/** AI Assistant — architectural diamond node with sage axes and restrained gold center. */
export function AiAssistantIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.1);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.18);

  return (
    <IconFrame {...props}>
      <motion.path d="M12 3.25 19.75 12 12 20.75 4.25 12 12 3.25Z" stroke={c.primary} {...draw1} />
      <motion.path d="M12 7.5v9M7.5 12h9" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.circle cx="12" cy="12" r="1.85" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw3} />
    </IconFrame>
  );
}

/** Voice Interaction — refined capsule microphone with sage cradle and gold signal tick. */
export function VoiceInteractionIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.1);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.18);
  const isContextual = !reduced && props.animation === 'contextual';

  return (
    <IconFrame {...props}>
      <motion.rect x="9" y="3.5" width="6" height="10.25" rx="3" stroke={c.primary} {...draw1} />
      <motion.path
        d="M5.75 11.25a6.25 6.25 0 0 0 12.5 0"
        stroke={c.secondary}
        strokeOpacity={c.secondaryOpacity}
        {...draw2}
      />
      <motion.path d="M12 17.5v3M8.75 20.5h6.5" stroke={c.primary} {...draw2} />
      <motion.path
        d="M19.5 6.75v3.5"
        stroke={c.accent}
        strokeOpacity={c.accentOpacity}
        variants={
          isContextual
            ? {
                rest: { scaleY: 1, opacity: c.accentOpacity },
                hover: { scaleY: 1.35, opacity: 1, transition: { duration: 0.22, ease: ICON_EASE_TACTILE } },
              }
            : undefined
        }
        style={{ originY: '8.5px' }}
        {...draw3}
      />
    </IconFrame>
  );
}

/** Data Verification — octagonal integrity seal with sage inner arc and gold check. */
export function DataVerificationIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.12);

  return (
    <IconFrame {...props}>
      <motion.path
        d="M8.6 3.5h6.8l5.1 5.1v6.8l-5.1 5.1H8.6l-5.1-5.1V8.6l5.1-5.1Z"
        stroke={c.primary}
        {...draw1}
      />
      <motion.path d="M8.6 12.25 10.95 14.6 15.6 9.5" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw2} />
    </IconFrame>
  );
}

/** Analytics — clean metric frame with balanced columns and gold highlight bar. */
export function AnalyticsIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.1);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.18);

  return (
    <IconFrame {...props}>
      <motion.rect x="3.5" y="4" width="17" height="16" rx="2.25" stroke={c.primary} {...draw1} />
      <motion.path d="M8 16v-3.5" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.path d="M12 16v-6.25" stroke={c.primary} {...draw2} />
      <motion.path d="M16 16V8" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw3} />
    </IconFrame>
  );
}

/** Multilingual Support — paired architectural script planes with gold bridge rule. */
export function MultilingualSupportIcon(props: IconProps) {
  const reduced = useReducedMotion();
  const c = resolveIconColors(props);
  const draw1 = getStrokeVariants(props.animation, reduced, 0);
  const draw2 = getStrokeVariants(props.animation, reduced, 0.1);
  const draw3 = getStrokeVariants(props.animation, reduced, 0.18);

  return (
    <IconFrame {...props}>
      <motion.path d="M3.75 5.5h8.5" stroke={c.primary} {...draw1} />
      <motion.path d="M8 3.5v2" stroke={c.primary} {...draw1} />
      <motion.path d="M10.25 5.5c-.6 3.5-2.6 6.2-5.75 7.75" stroke={c.primary} {...draw2} />
      <motion.path d="M5.75 8.5c1.1 2.25 3 3.9 5.5 4.75" stroke={c.secondary} strokeOpacity={c.secondaryOpacity} {...draw2} />
      <motion.path d="m12.5 20 3.75-9.25L20 20" stroke={c.primary} {...draw2} />
      <motion.path d="M13.9 17h4.7" stroke={c.accent} strokeOpacity={c.accentOpacity} {...draw3} />
    </IconFrame>
  );
}
