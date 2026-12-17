import type { Variants } from "motion/react";

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_OUT_QUINT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];
export const EASE_APPEAR: [number, number, number, number] = [0, -0.02, 0, 0.98];
export const EASE_FOOTER: [number, number, number, number] = [0, -0.01, 0, 0.97];
export const EASE_OVERLAY: [number, number, number, number] = [0.5, 0, 0.88, 0.77];

export const SPRING_REVEAL = { type: "spring", bounce: 0, duration: 0.6 } as const;
export const SPRING_BUTTON = { type: "spring", bounce: 0.2, duration: 0.4 } as const;
export const SPRING_LOGO = { type: "spring", bounce: 0.25, duration: 0.45 } as const;

export const DURATION = {
  fast: 0.3,
  base: 0.6,
  slow: 0.9,
  entrance: 1,
  media: 1.5,
} as const;

/**
 * The same variants with every transition made instant, for reduced motion.
 * Keep the states and `initial` the same on server and client (useReducedMotion is null on the
 * server), and swap only the timing, so hydration markup matches.
 */
export function instantVariants(variants: Variants): Variants {
  return Object.fromEntries(
    Object.entries(variants).map(([key, value]) => [
      key,
      typeof value === "object" && value !== null
        ? { ...value, transition: { duration: 0 } }
        : value,
    ]),
  ) as Variants;
}
