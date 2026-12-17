"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ElementType } from "react";
import { SPRING_REVEAL } from "@/lib/motion";
import { textFromSegments, tokenizeText, type TextSegment } from "@/lib/split-text";
import { cn } from "@/lib/utils";

type TextRevealProps = {
  segments: TextSegment[];
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  trigger?: "mount" | "view";
  once?: boolean;
  amount?: number;
  blur?: boolean;
  accentClassName?: string;
  /** Longest stagger delay a character can get, in seconds. */
  maxDelay?: number;
};

export function TextReveal({
  segments,
  as: Tag = "h2",
  className,
  delay = 0,
  stagger = 0.014,
  trigger = "view",
  once = true,
  amount = 0.5,
  blur = true,
  accentClassName = "italic text-accent",
  maxDelay = 1.2,
}: TextRevealProps) {
  const reduceMotion = useReducedMotion();
  const text = textFromSegments(segments);
  const groups = tokenizeText(segments);

  let charIndex = -1;

  return (
    <Tag className={cn("whitespace-pre-wrap", className)} aria-label={text} data-reveal>
      <span aria-hidden="true">
        {groups.map((group) => {
          if (group.type === "break") {
            return <br key={`break-${group.startIndex}`} />;
          }

          if (group.type === "space") {
            return (
              <span key={`space-${group.startIndex}`} className="whitespace-pre">
                {group.text}
              </span>
            );
          }

          return (
            <span key={`word-${group.startIndex}`} className="inline-block whitespace-nowrap">
              {Array.from(group.text).map((character) => {
                charIndex += 1;
                const tokenDelay = delay + Math.min(charIndex * stagger, maxDelay);

                return (
                  <motion.span
                    key={`${group.startIndex}-${charIndex}`}
                    className={cn("inline-block", group.accent && accentClassName)}
                    initial={{ opacity: 0, y: 10, filter: blur ? "blur(10px)" : "blur(0px)" }}
                    animate={
                      trigger === "mount"
                        ? { opacity: 1, y: 0, filter: "blur(0px)" }
                        : undefined
                    }
                    whileInView={
                      trigger === "view"
                        ? { opacity: 1, y: 0, filter: "blur(0px)" }
                        : undefined
                    }
                    viewport={trigger === "view" ? { once, amount } : undefined}
                    transition={
                      reduceMotion ? { duration: 0 } : { ...SPRING_REVEAL, delay: tokenDelay }
                    }
                  >
                    {character}
                  </motion.span>
                );
              })}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
