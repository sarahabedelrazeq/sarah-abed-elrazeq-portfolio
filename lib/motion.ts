import type { Transition, Variants } from "framer-motion";

/** Shared easing: a soft "expo-out" that settles without overshoot. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  fast: 0.35,
  base: 0.7,
  slow: 1.1,
} as const;

export const revealTransition: Transition = {
  duration: DURATION.base,
  ease: EASE_OUT,
};

/** Fade + short upward travel. Transform/opacity only, so no layout shift. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: revealTransition },
};

export function staggerContainer(stagger = 0.07, delayChildren = 0): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren } },
  };
}

/** Trigger once, slightly before the element is fully in view. */
export const viewportOnce = { once: true, amount: 0.2, margin: "0px 0px -8% 0px" } as const;
