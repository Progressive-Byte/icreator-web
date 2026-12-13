import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type BorderBeamProps = {
  duration?: number;
  className?: string;
};

export function BorderBeam({ duration = 6, className }: BorderBeamProps) {
  return (
    <span
      aria-hidden
      className={cn("border-beam", className)}
      style={{ "--beam-duration": `${duration}s` } as CSSProperties}
    />
  );
}
