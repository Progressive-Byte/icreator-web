"use client";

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

/**
 * Seamless marquee. The track holds as many copies of `children` as needed to
 * cover the container plus one spare copy, and loops by exactly one copy width,
 * so neither edge is ever empty, even on wide screens or before images load.
 */
export function Marquee({
  children,
  speed = 35,
  direction = "left",
  gap = 24,
  fade = 25,
  pauseOnHover = true,
  className,
}: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const firstCopyRef = useRef<HTMLDivElement>(null);
  const [copyWidth, setCopyWidth] = useState(0);
  const [copies, setCopies] = useState(3);

  useEffect(() => {
    const container = containerRef.current;
    const copy = firstCopyRef.current;

    if (!container || !copy) {
      return;
    }

    const update = () => {
      const width = copy.getBoundingClientRect().width;

      if (width > 0) {
        setCopyWidth(width);
        setCopies(Math.max(2, Math.ceil(container.clientWidth / width) + 1));
      }
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(container);
    observer.observe(copy);

    return () => observer.disconnect();
  }, [gap]);

  const mask = `linear-gradient(90deg, transparent 0%, black ${fade}%, black ${100 - fade}%, transparent 100%)`;
  const trackStyle = {
    "--marquee-shift": copyWidth ? `-${copyWidth}px` : `-${100 / copies}%`,
    "--marquee-duration": `${copyWidth ? copyWidth / speed : 40}s`,
  } as CSSProperties;

  return (
    <div
      ref={containerRef}
      className={cn("marquee relative overflow-hidden", pauseOnHover && "marquee-pause", className)}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <div className="marquee-track flex w-max" data-direction={direction} style={trackStyle}>
        {Array.from({ length: copies }, (_, index) => (
          <div
            key={index}
            ref={index === 0 ? firstCopyRef : undefined}
            aria-hidden={index === 0 ? undefined : true}
            className="flex shrink-0 items-center"
            style={{ gap, paddingRight: gap }}
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
