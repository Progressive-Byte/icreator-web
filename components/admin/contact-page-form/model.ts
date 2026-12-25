import { checkEmail, checkPhone } from "@/components/admin/editor/field-errors";
import {
  contactPageLimits as limits,
  normalizeContactPageContent,
} from "@/lib/content/contact-page-content";
import { isSiteImage } from "@/lib/image-crop";
import type { ContactPageContent, ContactPageInput, ContactPageRecord } from "@/types";

/** Builds fresh form state from a stored record (or the defaults when none exists yet). */
export function fromRecord(record?: ContactPageRecord | null): ContactPageContent {
  return normalizeContactPageContent(record?.content);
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

/** Form state to API input: trims text and drops rows left completely empty. */
export function toInput(state: ContactPageContent): ContactPageInput {
  const { hero, form, direct, faq } = trimAll(state);
  return {
    hero,
    form: {
      ...form,
      topics: form.topics.filter(Boolean),
      timeframes: form.timeframes.filter(Boolean),
    },
    direct: { ...direct, phones: direct.phones.filter((row) => row.label || row.number) },
    faq: { ...faq, items: faq.items.filter((item) => item.question || item.answer) },
  };
}

/** Checks the API would reject anyway, caught before the round trip with friendlier wording. */
export function validate(state: ContactPageContent): string | null {
  const { hero, form, direct, faq } = toInput(state);

  if (!hero.eyebrow) return "Add the small label at the top of the page.";
  if (!hero.heading) return "Add the heading at the top of the page.";

  if (!form.heading) return "Add the heading of the form.";
  if (form.topics.length === 0) return "Add at least one topic to the form.";
  if (form.timeframes.length === 0) return "Add at least one start time to the form.";
  if ([...form.topics, ...form.timeframes].some((choice) => choice.length > limits.choice)) {
    return `Keep every choice in the form under ${limits.choice} characters.`;
  }
  if (!form.buttonLabel) return "Add the button text of the form.";

  if (!direct.name) return "Add the name of the contact person.";
  if (checkEmail(direct.email)) return "The email address is not complete.";
  if (direct.phones.some((row) => !row.label || !row.number)) {
    return "Every phone number needs a label, such as the city.";
  }
  if ([direct.whatsapp, ...direct.phones.map((row) => row.number)].some(checkPhone)) {
    return "Write phone numbers with the country code, like +852 1234 5678.";
  }
  if (
    [direct.photo, direct.whatsappQr, direct.wechatQr].some(({ src }) => src && !isSiteImage(src))
  ) {
    return "Upload the pictures instead of linking to another site.";
  }

  if (!faq.eyebrow) return "Add the small label of the FAQ.";
  if (!faq.heading) return "Add the heading of the FAQ.";
  if (faq.items.some((item) => !item.question || !item.answer)) {
    return "Every question needs an answer.";
  }
  return null;
}
