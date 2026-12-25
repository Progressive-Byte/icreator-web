import type { ShowcasesContent } from "../../types";

/** Limits shared by the admin form validation and the API schema. */
export const showcasesLimits = {
  eyebrow: 40,
  heading: 80,
  accent: 80,
  paragraph: 300,
  stats: 4,
  statValue: 20,
  statLabel: 60,
} as const;

export const defaultShowcasesContent: ShowcasesContent = {
  eyebrow: "Our work",
  heading: "Selected work",
  accent: "for sci-tech brands.",
  paragraph:
    "Representative projects, grouped by what they prove. Client names, data and footage appear only with permission.",
  stats: [
    { value: "6", label: "case categories" },
    { value: "5+1", label: "service areas" },
    { value: "Verified", label: "every figure sourced and approved" },
  ],
};

function normalizeStats(value: unknown): ShowcasesContent["stats"] {
  // Pages saved before the numbers were editable have none stored.
  if (!Array.isArray(value)) return defaultShowcasesContent.stats.map((stat) => ({ ...stat }));

  return value.flatMap((item: { value?: unknown; label?: unknown } | null) =>
    typeof item?.value === "string" && typeof item.label === "string"
      ? [{ value: item.value, label: item.label }]
      : [],
  );
}

/** Fills missing fields from the defaults. The accent line and the numbers may be left empty. */
export function normalizeShowcasesContent(value: unknown): ShowcasesContent {
  const root = (typeof value === "object" && value !== null ? value : {}) as Record<string, unknown>;
  const required = (key: "eyebrow" | "heading" | "paragraph") => {
    const text = root[key];
    return typeof text === "string" && text.trim() ? text : defaultShowcasesContent[key];
  };

  return {
    eyebrow: required("eyebrow"),
    heading: required("heading"),
    accent: typeof root.accent === "string" ? root.accent : defaultShowcasesContent.accent,
    paragraph: required("paragraph"),
    stats: normalizeStats(root.stats),
  };
}
