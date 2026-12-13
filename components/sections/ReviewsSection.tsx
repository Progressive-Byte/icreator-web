"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { Reveal } from "@/components/ui/Reveal";
import { ReviewCard, type Review } from "@/components/ui/ReviewCard";
import { TextReveal } from "@/components/ui/TextReveal";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/utils";

const list: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE_OUT_EXPO },
  },
};

const columns: Review[][] = [
  [
    {
      quote: (
        <>
          They turned our model&apos;s technical story into{" "}
          <strong>one clear message</strong>. Investors and customers finally hear the same thing.
        </>
      ),
      name: "Grace Lam",
      role: "Founder & CEO, AI infrastructure startup",
      avatar: ["#3A5E7E", "#9DB4C8"],
    },
    {
      quote: (
        <>
          Clear strategy, sharp visuals and an honest monthly review. It feels like{" "}
          <strong>our own in-house team</strong>.
        </>
      ),
      name: "Daniel Cheung",
      role: "COO, AI Agent platform",
      avatar: ["#2E5A52", "#9DC8BC"],
    },
  ],
  [
    {
      quote: (
        <>
          Launch, press and content ran as one plan. Our release reached the right developers, not
          just more people.
        </>
      ),
      name: "Kevin Wong",
      role: "Head of Marketing, SaaS platform",
      avatar: ["#5E4B3A", "#C8B49D"],
    },
    {
      quote: (
        <>
          Our whitepaper finally reads like it was written for buyers, not engineers.{" "}
          <strong>Sales</strong> use it every week.
        </>
      ),
      name: "Vivian Ho",
      role: "VP Marketing, Hard-tech company",
      avatar: ["#6E3A55", "#C89DB4"],
    },
  ],
  [
    {
      quote: (
        <>
          They ran our roadshow across five cities. Stage, booth, content and press,{" "}
          <strong>all on time</strong>.
        </>
      ),
      name: "Li Na",
      role: "Brand Manager, Robotics company",
      avatar: ["#3A3E7E", "#A59DC8"],
    },
    {
      quote: (
        <>
          As a one-person company, I got a whole brand team{" "}
          <strong>without hiring one</strong>. Fast, calm and honest.
        </>
      ),
      name: "Marcus Tsang",
      role: "Independent AI developer",
      avatar: ["#4A4A4A", "#BDBDBD"],
    },
  ],
];

export function ReviewsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="reviews" aria-label="Client reviews" className="relative isolate">
      <div className="mx-auto w-[calc(100%-2rem)] rounded-[24px] bg-[linear-gradient(180deg,#020C13_0%,#020C13_35%,#1B4D7D_100%)] pt-20 pb-24 sm:w-[97%] sm:pt-24 lg:pt-[120px] lg:pb-[128px]">
        <div className="mx-auto flex max-w-[760px] flex-col items-center px-6 text-center">
          <Reveal offset={40}>
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-mist/70">
              Client reviews
            </p>
          </Reveal>

          <TextReveal
            as="h2"
            delay={0.1}
            stagger={0.012}
            segments={[
              { text: "Hear it from" },
              { text: "", break: true },
              { text: "our clients.", accent: true },
            ]}
            className="mt-2 text-balance text-[2.5rem] font-normal leading-[1.0] tracking-[-0.03em] text-white sm:text-[3.5rem] lg:text-[4rem]"
          />
        </div>

        <motion.div
          className="mx-auto mt-16 grid w-full grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:px-[7.33%]"
          variants={list}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {columns.map((column, columnIndex) => (
            <div
              key={column[0].name}
              className={cn("space-y-6", columnIndex === 1 && "lg:pt-[72px]")}
            >
              {column.map((review) => (
                <motion.div key={review.name} variants={reduceMotion ? undefined : item}>
                  <ReviewCard review={review} />
                </motion.div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
