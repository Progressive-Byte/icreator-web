import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type SkeletonProps = {
  className?: string;
  /** `light` on white sections, `dark` on navy panels and the admin. */
  tone?: "light" | "dark";
  style?: CSSProperties;
};

/** One placeholder block. Size and shape it with classes (h-*, w-*, rounded-*). */
export function Skeleton({ className, tone = "light", style }: SkeletonProps) {
  return (
    <span
      aria-hidden
      style={style}
      className={cn(
        "skeleton rounded-lg",
        tone === "dark" ? "skeleton-dark" : "skeleton-light",
        className,
      )}
    />
  );
}

type SkeletonTextProps = {
  lines?: number;
  tone?: "light" | "dark";
  className?: string;
  lineClassName?: string;
};

/** A paragraph of placeholder lines; the last one is shorter, like real copy. */
export function SkeletonText({
  lines = 3,
  tone = "light",
  className,
  lineClassName,
}: SkeletonTextProps) {
  return (
    <span aria-hidden className={cn("flex w-full flex-col gap-2.5", className)}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton
          key={index}
          tone={tone}
          className={cn(
            "h-4 rounded-full",
            index === lines - 1 && lines > 1 ? "w-3/5" : "w-full",
            lineClassName,
          )}
        />
      ))}
    </span>
  );
}

/** Screen-reader announcement for a loading region; pair with aria-busy on the container. */
export function LoadingLabel({ children = "Loading…" }: { children?: string }) {
  return (
    <span role="status" className="sr-only">
      {children}
    </span>
  );
}
