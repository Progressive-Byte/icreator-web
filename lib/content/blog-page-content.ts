import type { BlogPageContent } from "../../types";

/** Limits shared by the admin form validation and the API schema. */
export const blogPageLimits = {
  heading: 80,
  accent: 80,
  paragraph: 300,
  linkLabel: 60,
  linkHref: 300,
  intro: 160,
} as const;

export const defaultBlogPageContent: BlogPageContent = {
  hero: {
    heading: "Creative Notes",
    accent: "on animation and brand.",
    paragraph: "Regular insights on animation, brand visuals and B2B video marketing.",
    linkLabel: "Want to talk first?",
    linkHref: "/contact",
  },
  intro: {
    heading: "Insights on animation, brand visuals",
    accent: "and B2B video marketing.",
  },
};

/** Fills missing fields from the defaults and keeps the ones that were emptied on purpose. */
function fill<T extends Record<string, string>>(value: unknown, defaults: T): T {
  const stored = (value ?? {}) as Record<string, unknown>;
  return Object.fromEntries(
    Object.entries(defaults).map(([key, fallback]) => [
      key,
      typeof stored[key] === "string" ? stored[key] : fallback,
    ]),
  ) as T;
}

export function normalizeBlogPageContent(value: unknown): BlogPageContent {
  const root = (value ?? {}) as Partial<Record<keyof BlogPageContent, unknown>>;
  return {
    hero: fill(root.hero, defaultBlogPageContent.hero),
    intro: fill(root.intro, defaultBlogPageContent.intro),
  };
}
