"use client";

import { Check } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { useRef, type PointerEvent } from "react";
import { FooterGradient } from "@/components/ui/FooterGradient";
import { EASE_OUT_QUINT, instantVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

type WhyComparisonCardProps = {
  tone: "light" | "dark";
  title: string;
  items: string[];
  className?: string;
};

const list: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
};

const row: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT_QUINT } },
};

const rule: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1, ease: EASE_OUT_QUINT, delay: 0.1 },
  },
};

const icon: Variants = {
  hidden: { scale: 0.4, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", bounce: 0.35, duration: 0.5, delay: 0.12 },
  },
};

const still = {
  list: instantVariants(list),
  row: instantVariants(row),
  rule: instantVariants(rule),
  icon: instantVariants(icon),
};

/** Dark card wave: the footer shader in deep blues only (navy → blue), no light band. */
const WAVE_COLORS: [
  [number, number, number, number],
  [number, number, number, number],
  [number, number, number, number],
] = [
  [2 / 255, 12 / 255, 19 / 255, 1],
  [10 / 255, 42 / 255, 168 / 255, 1],
  [22 / 255, 69 / 255, 224 / 255, 1],
];

/**
 * One side of the "Why iCreator" comparison.
 * - Scroll: rows rise in, dividers draw from the left and markers pop.
 * - Pointer: a soft spotlight follows the cursor; a hovered row nudges right and its marker
 *   brightens. The card itself stays still.
 * - The dark card runs the footer wave shader in its own colours; the red dots blink softly.
 */
export function WhyComparisonCard({
  tone,
  title,
  items,
  className,
}: WhyComparisonCardProps) {
  const dark = tone === "dark";
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--spot-x",
      `${((event.clientX - rect.left) / rect.width) * 100}%`,
    );
    event.currentTarget.style.setProperty(
      "--spot-y",
      `${((event.clientY - rect.top) / rect.height) * 100}%`,
    );
  };

  return (
    <article
      ref={ref}
      onPointerMove={onPointerMove}
      className={cn(
        "group/card relative isolate flex flex-col overflow-hidden rounded-[20px] p-10 transition-shadow duration-500",
        dark
          ? "bg-[linear-gradient(180deg,#020c13_0%,#020c13_45%,#0a2aa8_85%,#1645e0_100%)] text-white hover:shadow-[0_30px_60px_-30px_rgba(10,46,216,0.55)]"
          : "bg-[#F3F6F9] text-ink hover:shadow-[0_30px_60px_-34px_rgba(2,12,19,0.25)]",
        className,
      )}
    >
      {dark ? (
        <FooterGradient
          colors={WAVE_COLORS}
          rotation={-6}
          proportion={0.3}
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full"
        />
      ) : null}

      {/* Pointer spotlight */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
        style={{
          backgroundImage: dark
            ? "radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(1,162,255,0.16), transparent 60%)"
            : "radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(10,143,232,0.09), transparent 60%)",
        }}
      />

      <p
        className={cn(
          "text-[13px] font-medium uppercase tracking-[0.12em]",
          dark ? "text-body" : "text-ink-soft",
        )}
      >
        {title}
      </p>

      <motion.ul
        className="mt-6 flex flex-1 flex-col"
        variants={reduceMotion ? still.list : list}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {items.map((item, index) => (
          <WhyRow
            key={index}
            item={item}
            dark={dark}
            last={index === items.length - 1}
            index={index}
            reduceMotion={!!reduceMotion}
          />
        ))}
      </motion.ul>
    </article>
  );
}

function WhyRow({
  item,
  index,
  dark,
  last,
  reduceMotion,
}: {
  item: string;
  index: number;
  dark: boolean;
  last: boolean;
  reduceMotion: boolean;
}) {
  return (
    <motion.li
      variants={reduceMotion ? still.row : row}
      className="group relative flex flex-1 items-center gap-4 py-4"
    >
      <motion.span
        variants={reduceMotion ? still.icon : icon}
        className={cn(
          "flex size-[22px] shrink-0 items-center justify-center rounded-full transition-[background-color,box-shadow,scale] duration-300 group-hover:scale-110",
          dark
            ? "bg-white/10 text-[#7cc8ff] group-hover:bg-[#0A8FE8]/30 group-hover:shadow-[0_0_14px_rgba(10,143,232,0.6)]"
            : "bg-[#E62040]/10 group-hover:bg-[#E62040]/15",
        )}
      >
        {dark ? (
          <Check aria-hidden className="size-3" strokeWidth={2.5} />
        ) : (
          <span className="relative flex size-1.5">
            {/* Soft blink: the dot dims and a faint ring breathes out, staggered per row. */}
            <span
              aria-hidden
              className="dot-ping absolute inset-0 rounded-full bg-[#E62040]"
              style={{ animationDelay: `${index * 0.35}s` }}
            />
            <span
              className="dot-blink relative size-1.5 rounded-full bg-[#E62040] transition-transform duration-300 group-hover:scale-125"
              style={{ animationDelay: `${index * 0.35}s` }}
            />
          </span>
        )}
      </motion.span>

      <motion.p
        className={cn(
          "text-[17px] leading-[1.5] transition-[translate,color] duration-300 ease-out group-hover:translate-x-1 motion-reduce:transition-none",
          dark ? "text-mist/90 group-hover:text-white" : "text-ink",
        )}
      >
        {item}
      </motion.p>

      {!last ? (
        <motion.span
          aria-hidden
          variants={reduceMotion ? still.rule : rule}
          className={cn(
            "absolute inset-x-0 bottom-0 h-px origin-left",
            dark ? "bg-white/10" : "bg-ink/10",
          )}
        />
      ) : null}
    </motion.li>
  );
}
