import { normalizeShowcasesContent, showcasesLimits } from "@/lib/content/showcases-content";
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
    stats: state.stats
      .map(({ value, label }) => ({ value: value.trim(), label: label.trim() }))
      .filter(({ value, label }) => value || label),
  };
}

/** Checks the API would reject anyway, caught before the round trip with friendlier wording. */
export function validate(state: ShowcasesContent): string | null {
  if (!state.eyebrow.trim()) return "Add the small label.";
  if (!state.heading.trim()) return "Add the heading.";
  if (!state.paragraph.trim()) return "Add the text.";
  for (const { value, label } of toInput(state).stats) {
    if (!value || !label) return "Each number needs both a number and a text.";
    if (value.length > showcasesLimits.statValue)
      return `Keep "${value}" to ${showcasesLimits.statValue} characters.`;
    if (label.length > showcasesLimits.statLabel)
      return `Keep "${label}" to ${showcasesLimits.statLabel} characters.`;
  }
  return null;
}
