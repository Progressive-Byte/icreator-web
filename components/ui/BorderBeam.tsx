import type { CSSProperties } from "react";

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
      className={["border-beam", soft ? "border-beam-soft" : "", className ?? ""].filter(Boolean).join(" ")}
      style={
        {
          "--beam-duration": `${duration}s`,
          animationDelay: delay ? `${-Math.abs(delay)}s` : undefined,
        } as CSSProperties
      }
    />
  );
}
