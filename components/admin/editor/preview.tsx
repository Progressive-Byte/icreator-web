import { Eye } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The panel beside an editor's fields. */
export function PreviewFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02]">
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-3 py-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white/60">
          <Eye size={12} strokeWidth={1.75} />
          Live preview
        </span>
        <span className="text-[10px] text-white/60">Updates as you edit</span>
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}

/** A section heading, drawn small. */
export function PreviewIntro({
  eyebrow,
  heading,
  accent,
  text,
  dark,
}: {
  eyebrow?: string;
  heading: string;
  accent: string;
  text?: string;
  dark?: boolean;
}) {
  return (
    <div className="wrap-anywhere">
      {eyebrow ? (
        <p
          className={cn(
            "text-[8px] font-medium uppercase tracking-[0.16em]",
            dark ? "text-mist" : "text-ink-muted",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <p
        className={cn(
          "mt-1.5 text-balance text-[20px] leading-[1.05] tracking-[-0.02em]",
          dark ? "text-white" : "text-navy",
        )}
      >
        {heading || "Heading"}
        <span className={cn("block italic", dark ? "text-accent" : "text-[#0A8FE8]")}>
          {accent}
        </span>
      </p>
      {text ? (
        <p
          className={cn(
            "mt-2 text-[10px] font-light leading-[1.5]",
            dark ? "text-body" : "text-ink-soft",
          )}
        >
          {text}
        </p>
      ) : null}
    </div>
  );
}
