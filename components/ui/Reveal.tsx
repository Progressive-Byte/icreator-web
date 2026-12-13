"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { DURATION, EASE_APPEAR } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  offset?: number;
  blur?: boolean;
  once?: boolean;
  amount?: number;
  trigger?: "mount" | "view";
  ease?: [number, number, number, number];
  duration?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  offset = 40,
  blur = false,
  once = true,
  amount = 0.4,
  trigger = "view",
  ease = EASE_APPEAR,
  duration = DURATION.entrance,
}: RevealProps) {
  // Same markup on server and client; reduced motion only drops the animation time,
  // so hydration never sees a different tree.
  const reduceMotion = useReducedMotion();

  const hidden = {
    opacity: 0,
    y: offset,
    ...(blur ? { filter: "blur(10px)" } : {}),
  };

  const visible = {
    opacity: 1,
    y: 0,
    ...(blur ? { filter: "blur(0px)" } : {}),
  };

  return (
    <motion.div
      className={className}
      data-reveal
      initial={hidden}
      animate={trigger === "mount" ? visible : undefined}
      whileInView={trigger === "view" ? visible : undefined}
      viewport={trigger === "view" ? { once, amount } : undefined}
      transition={reduceMotion ? { duration: 0 } : { duration, delay, ease }}
    >
      {children}
    </motion.div>
  );
}
