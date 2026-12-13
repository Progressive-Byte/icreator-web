"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type MediaRevealProps = {
  children: ReactNode;
  className?: string;
};

export function MediaReveal({ children, className }: MediaRevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 1.5, ease: [0, -0.01, 0, 0.99] }}
    >
      {children}
    </motion.div>
  );
}
