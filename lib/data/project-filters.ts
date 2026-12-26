import type { ProjectFilters } from "../../types";

const options = (labels: string[]) => labels.map((label) => ({ id: label, label }));

/** The filters of the Showcases page until they are changed in the admin (Showcases → Filters). */
export const defaultProjectFilters: ProjectFilters = {
  workCategories: options([
    "Brand strategy",
    "PR & reputation",
    "Events",
    "Content",
    "Visual & motion",
    "Co-creation",
  ]),
  sectors: options(["Hard-tech", "AI", "AI Agent", "Large-model"]),
  caseTypes: options([
    "Brand programme",
    "Launch event",
    "PR & whitepaper",
    "Visual & motion",
    "Growth co-creation",
  ]),
};
