import { normalizeShowcasesContent } from "@/lib/content/showcases-content";
import type { ShowcasesContent, ShowcasesInput, ShowcasesRecord } from "@/types";

/** Builds fresh form state from a stored record (or the defaults when none exists yet). */
export function fromRecord(record?: ShowcasesRecord | null): ShowcasesContent {
  return normalizeShowcasesContent(record?.content);
}

export function toInput(state: ShowcasesContent): ShowcasesInput {
  return {
    eyebrow: state.eyebrow.trim(),
    heading: state.heading.trim(),
    accent: state.accent.trim(),
    paragraph: state.paragraph.trim(),
  };
}

/** Checks the API would reject anyway, caught before the round trip with friendlier wording. */
export function validate(state: ShowcasesContent): string | null {
  if (!state.eyebrow.trim()) return "Add the small label.";
  if (!state.heading.trim()) return "Add the heading.";
  if (!state.paragraph.trim()) return "Add the text.";
  return null;
}
