import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  tone?: "light" | "dark";
};

const tones = {
  light: "text-ink-muted",
  dark: "text-mist/85",
};

export function Eyebrow({ children, className, glow = false, tone = "light" }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-eyebrow font-medium uppercase",
        tones[tone],
        className,
      )}
    >
      {glow ? <span aria-hidden className="h-px w-10 shrink-0 bg-glow-line" /> : null}
      <span>{children}</span>
    </p>
  );
}
