import { normalizeShowcasesContent, showcasesLimits } from "@/lib/content/showcases-content";
import type {
  ProjectFilterOption,
  ProjectFilters,
  ShowcasesContent,
  ShowcasesInput,
  ShowcasesRecord,
} from "@/types";

/** Builds fresh form state from a stored record (or the defaults when none exists yet). */
export function fromRecord(record?: ShowcasesRecord | null): ShowcasesContent {
  return normalizeShowcasesContent(record?.content);
}

/** Every filter in the order of the editor, with the wording its messages use. */
export const filterLists: Array<{ key: keyof ProjectFilters; one: string }> = [
  { key: "workCategories", one: "category" },
  { key: "sectors", one: "sector" },
  { key: "caseTypes", one: "case type" },
];

/** Drops empty new rows. A new option gets its name as id; the id then stays when it is renamed. */
function toOptions(options: ProjectFilterOption[]): ProjectFilterOption[] {
  const used = new Set(options.map(({ id }) => id).filter(Boolean));
  return options.flatMap((option) => {
    const label = option.label.trim();
    if (option.id) return [{ id: option.id, label }];
    if (!label) return [];

    let id = label;
    for (let n = 2; used.has(id); n += 1) id = `${label} ${n}`;
    used.add(id);
    return [{ id, label }];
  });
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
    filters: {
      workCategories: toOptions(state.filters.workCategories),
      sectors: toOptions(state.filters.sectors),
      caseTypes: toOptions(state.filters.caseTypes),
    },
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
  for (const { key, one } of filterLists) {
    const options = state.filters[key];
    if (!options.some(({ label }) => label.trim())) return `Keep at least one ${one}.`;
    const problem = options.map((_, index) => optionProblem(options, index)).find(Boolean);
    if (problem) return problem;
  }
  return null;
}

/** What is wrong with one filter option. An empty new row is fine: it is dropped on save. */
export function optionProblem(options: ProjectFilterOption[], index: number): string | null {
  const { id, label } = options[index];
  const name = label.trim().toLowerCase();
  if (!name) return id ? "Add a name, or remove it with ×." : null;
  if (name.length > showcasesLimits.filterLabel)
    return `Use at most ${showcasesLimits.filterLabel} characters.`;
  return options.slice(0, index).some((other) => other.label.trim().toLowerCase() === name)
    ? "This name is already in the list."
    : null;
}
