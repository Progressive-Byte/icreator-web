import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        "text-display",
        "text-heading",
        "text-card-title",
        "text-copy-lg",
        "text-copy",
        "text-nav",
        "text-eyebrow",
      ],
      "text-color": [
        "text-navy",
        "text-navy-deep",
        "text-accent",
        "text-accent-strong",
        "text-accent-soft",
        "text-mist",
        "text-body",
        "text-ink",
        "text-ink-soft",
        "text-ink-muted",
        "text-star",
        "text-surface",
        "text-surface-light",
        "text-line",
        "text-line-strong",
        "text-line-dark",
        "text-line-dark-strong",
        "text-background",
        "text-foreground",
        "text-muted",
        "text-accent-foreground",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(value: Date | string, locale = "en-US") {
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(date);
}

export function absoluteUrl(path: string) {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return new URL(path, base).toString();
}
