import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type BorderBeamProps = {
  duration?: number;
  /** Start offset in seconds, so neighbouring cards don't sweep in sync. */
  delay?: number;
  /** Fainter, shorter-glow beam for large cards. */
  soft?: boolean;
  className?: string;
};

export function BorderBeam({ duration = 6, delay = 0, soft = false, className }: BorderBeamProps) {
  return (
    <span
      aria-hidden
      className={cn("border-beam", soft && "border-beam-soft", className)}
      style={
        {
          "--beam-duration": `${duration}s`,
          animationDelay: delay ? `${-Math.abs(delay)}s` : undefined,
        } as CSSProperties
      }
    />
  );
}
