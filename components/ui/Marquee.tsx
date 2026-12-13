"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: ReactNode;
  speed?: number;
  direction?: "left" | "right";
  gap?: number;
  fade?: number;
  pauseOnHover?: boolean;
  className?: string;
};

export function Marquee({
  children,
  speed = 35,
  direction = "left",
  gap = 24,
  fade = 25,
  pauseOnHover = true,
  className,
}: MarqueeProps) {
  const reduceMotion = useReducedMotion();
  const firstCopyRef = useRef<HTMLDivElement>(null);
  const [duration, setDuration] = useState(40);

  useEffect(() => {
    const node = firstCopyRef.current;

    if (!node) {
      return;
    }

    const update = () => {
      const width = node.scrollWidth;

      if (width > 0) {
        setDuration(width / speed);
      }
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(node);

    return () => observer.disconnect();
  }, [gap, speed]);

  if (reduceMotion) {
    return (
      <div className={cn("flex flex-wrap items-center", className)} style={{ gap }}>
        {children}
      </div>
    );
  }

  const mask = `linear-gradient(90deg, transparent 0%, black ${fade}%, black ${100 - fade}%, transparent 100%)`;

  return (
    <div
      className={cn("marquee relative overflow-hidden", pauseOnHover && "marquee-pause", className)}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <div
        className="marquee-track flex w-max"
        data-direction={direction}
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        <div
          ref={firstCopyRef}
          className="flex shrink-0 items-center"
          style={{ gap, paddingRight: gap }}
        >
          {children}
        </div>
        <div aria-hidden="true" className="flex shrink-0 items-center" style={{ gap, paddingRight: gap }}>
          {children}
        </div>
      </div>
    </div>
  );
}
