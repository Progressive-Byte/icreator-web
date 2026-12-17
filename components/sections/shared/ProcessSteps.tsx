"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { EASE_OUT_QUINT, instantVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Step = { title: string; description: string };

type ProcessStepsProps = {
  steps: Step[];
  columns: number;
  accentCount?: number;
  /** Grid column classes for large screens. */
  colsClass: string;
};

/** Time between one step starting and the next. */
const STEP_GAP = 0.32;

const list: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: STEP_GAP, delayChildren: 0.1 } },
};

// Each step plays in order: the dot pops in, the line draws toward the next step, the text rises.
const dot: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", bounce: 0.45, duration: 0.55 },
  },
};

const ring: Variants = {
  hidden: { scale: 1, opacity: 0 },
  visible: {
    scale: [1, 3.4],
    opacity: [0.6, 0],
    transition: { duration: 0.9, ease: "easeOut", delay: 0.1 },
  },
};

const line: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.7, ease: EASE_OUT_QUINT, delay: 0.2 },
  },
};

const text: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE_OUT_QUINT, delay: 0.15 },
  },
};

const still = {
  list: instantVariants(list),
  dot: instantVariants(dot),
  ring: instantVariants(ring),
  line: instantVariants(line),
  text: instantVariants(text),
};

export function ProcessSteps({
  steps,
  columns,
  accentCount = 0,
  colsClass,
}: ProcessStepsProps) {
  const reduceMotion = useReducedMotion();
  const v = reduceMotion ? still : { list, dot, ring, line, text };

  return (
    <motion.ol
      className={cn(
        "grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:gap-y-14",
        colsClass,
      )}
      variants={v.list}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {steps.map((step, index) => {
        const accent = index < accentCount;
        const endOfRow =
          (index + 1) % columns === 0 || index === steps.length - 1;

        return (
          <motion.li key={step.title} className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <motion.span
                aria-hidden
                variants={v.dot}
                className="relative size-3 shrink-0"
              >
                <motion.span
                  variants={v.ring}
                  className="absolute inset-0 rounded-full bg-[#019cfe]"
                />
                <span
                  className={cn(
                    "absolute inset-0 rounded-full shadow-[0_0_12px_rgba(1,153,255,0.8)]",
                    accent ? "bg-accent" : "bg-[#9ad6ff]",
                  )}
                />
              </motion.span>
              <motion.span
                aria-hidden
                variants={v.line}
                className={cn(
                  "h-px flex-1 origin-left",
                  endOfRow
                    ? "bg-transparent"
                    : "bg-[linear-gradient(90deg,rgba(1,156,254,0.8)_0%,rgba(255,255,255,0.12)_100%)]",
                )}
              />
            </div>
            <motion.div variants={v.text} className="flex flex-col gap-2.5 pt-3">
              <p
                className={cn(
                  "text-[14px] font-medium leading-[1.45] tabular-nums",
                  accent ? "text-accent" : "text-[#9ad6ff]",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="text-[24px] font-normal leading-[1.2] tracking-[-0.01em] text-white lg:text-[28px]">
                {step.title}
              </h3>
              <p className="text-copy font-light text-[#dce3ea]">
                {step.description}
              </p>
            </motion.div>
          </motion.li>
        );
      })}
    </motion.ol>
  );
}
