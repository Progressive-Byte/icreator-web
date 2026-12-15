"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_APPEAR, EASE_OVERLAY } from "@/lib/motion";

/**
 * Page-load entrances shared by every hero, matching the reference site:
 * small labels drop in from above, copy and actions rise from below,
 * and decorative art grows in from nothing.
 */

type HeroMotionProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/** Eyebrow pills, breadcrumbs, back links: drop in from 150px above, quick. */
export function HeroDrop({ children, className, delay = 0 }: HeroMotionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: -150 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.4, delay, ease: EASE_OVERLAY }}
    >
      {children}
    </motion.div>
  );
}

/** Supporting copy, buttons, chips, media: rise from 150px below. */
export function HeroRise({ children, className, delay = 0 }: HeroMotionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 150 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 1, delay, ease: EASE_APPEAR }}
    >
      {children}
    </motion.div>
  );
}

/** Decorative glass objects: grow in from nothing. */
export function HeroArt({ children, className, delay = 0 }: HeroMotionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={
        reduceMotion ? { duration: 0 } : { duration: 1.5, delay, ease: [0, -0.01, 0, 0.99] }
      }
    >
      {children}
    </motion.div>
  );
}
