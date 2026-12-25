import { checkLink } from "@/components/admin/editor/field-errors";
import {
  normalizeServicesPageContent,
  servicesPageLimits as limits,
} from "@/lib/content/services-page-content";
import { isSiteImage } from "@/lib/image-crop";
import type { ServicesPageContent, ServicesPageInput, ServicesPageRecord } from "@/types";

/** Builds fresh form state from a stored record (or the defaults when none exists yet). */
export function fromRecord(record?: ServicesPageRecord | null): ServicesPageContent {
  return normalizeServicesPageContent(record?.content);
}

/** Trims every text inside a value, at any depth. */
function trimAll<T>(value: T): T {
  if (typeof value === "string") return value.trim() as T;
  if (Array.isArray(value)) return value.map(trimAll) as T;
  if (typeof value === "object" && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, trimAll(item)]),
    ) as T;
  }
  return value;
}

/** Form state to API input: trims text and drops cards left completely empty. */
export function toInput(state: ServicesPageContent): ServicesPageInput {
  const { situations, ways, faq, ...rest } = trimAll(state);
  return {
    ...rest,
    situations: {
      ...situations,
      items: situations.items.filter((item) => item.title || item.description),
    },
    ways: {
      ...ways,
      items: ways.items.filter((item) => item.title || item.description || item.note),
    },
    faq: { ...faq, items: faq.items.filter((item) => item.question || item.answer) },
  };
}

/** Checks the API would reject anyway, caught before the round trip with friendlier wording. */
export function validate(state: ServicesPageContent): string | null {
  const { hero, situations, ways, quote, faq } = toInput(state);

  if (!hero.heading) return "Add the heading at the top of the page.";
  if (!hero.paragraph) return "Add the text at the top of the page.";
  if ([hero.leftArt.src, hero.rightArt.src].some((src) => src && !isSiteImage(src))) {
    return "Upload the pictures instead of linking to another site.";
  }

  for (const [section, name] of [
    [situations, "situations"],
    [ways, "ways of working"],
    [faq, "FAQ"],
  ] as const) {
    if (!section.eyebrow) return `Add the small label of the ${name} section.`;
    if (!section.heading) return `Add the heading of the ${name} section.`;
  }

  if (situations.items.some((item) => !item.title || !item.description)) {
    return "Every situation needs a title and a text.";
  }
  if (situations.items.some((item) => item.suggest.some((tag) => tag.length > limits.suggestion))) {
    return `Keep each suggestion under ${limits.suggestion} characters.`;
  }
  if (ways.items.some((item) => !item.title || !item.description)) {
    return "Every way of working needs a title and a text.";
  }
  if (checkLink(ways.linkHref)) {
    return "The link needs a page like /how-we-work or a full web address.";
  }
  if (!quote.lead) return "Add the quote.";
  if (!quote.name) return "Add the name under the quote.";
  if (faq.items.some((item) => !item.question || !item.answer)) {
    return "Every question needs an answer.";
  }
  return null;
}
