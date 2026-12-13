import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ChipProps = {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
  numbered?: string;
};

export function Chip({ children, className, tone = "light", numbered }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex h-[30px] items-center gap-1.5 whitespace-nowrap rounded-full border px-4 text-[13px] font-medium leading-none",
        tone === "dark" ? "border-white/20 text-mist" : "border-line text-ink-soft",
        className,
      )}
    >
      {numbered ? (
        <span
          className={cn(
            "text-[10px] tabular-nums",
            tone === "dark" ? "text-mist/50" : "text-ink-muted",
          )}
        >
          {numbered}
        </span>
      ) : null}
      <span>{children}</span>
    </span>
  );
}
