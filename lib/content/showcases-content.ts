import type { ShowcasesContent } from "../../types";

/** Limits shared by the admin form validation and the API schema. */
export const showcasesLimits = {
  eyebrow: 40,
  heading: 80,
  accent: 80,
  paragraph: 300,
} as const;

export const defaultShowcasesContent: ShowcasesContent = {
  eyebrow: "Our work",
  heading: "Selected work",
  accent: "for sci-tech brands.",
  paragraph:
    "Representative projects, grouped by what they prove. Client names, data and footage appear only with permission.",
};

/** Fills missing fields from the defaults. Only the accent line may be left empty on purpose. */
export function normalizeShowcasesContent(value: unknown): ShowcasesContent {
  const root = (typeof value === "object" && value !== null ? value : {}) as Record<string, unknown>;
  const required = (key: keyof ShowcasesContent) => {
    const text = root[key];
    return typeof text === "string" && text.trim() ? text : defaultShowcasesContent[key];
  };

  return {
    eyebrow: required("eyebrow"),
    heading: required("heading"),
    accent: typeof root.accent === "string" ? root.accent : defaultShowcasesContent.accent,
    paragraph: required("paragraph"),
  };
}
