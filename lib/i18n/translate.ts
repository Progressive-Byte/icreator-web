/** English text → translation. The English sentence is the key, so a changed sentence shows in
 *  English until it is translated again, never with an outdated translation. */
export type Messages = Record<string, string>;

export type Translate = (text: string, values?: Record<string, string | number>) => string;

/** Ignores capitals, spacing and quote style, so fixing a typo-like detail keeps the translation. */
export function messageKey(text: string) {
  return text
    .normalize("NFKC")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, "")
    .toLowerCase();
}

export function toMessages(entries: Record<string, string>): Messages {
  return Object.fromEntries(
    Object.entries(entries).map(([source, text]) => [messageKey(source), text]),
  );
}

/** Looks a text up in the given messages, first match wins. Unknown texts are returned as they are. */
export function createTranslate(...sources: Messages[]): Translate {
  return (text, values) => {
    const key = messageKey(text);
    const source = key ? sources.find((messages) => Object.hasOwn(messages, key)) : undefined;
    const result = source ? source[key] : text;
    return values
      ? result.replace(/\{(\w+)\}/g, (match, name: string) => String(values[name] ?? match))
      : result;
  };
}

/** Fields that code relies on (links, ids, filters, contact details), never shown as sentences. */
const functionalFields = new Set([
  "_id",
  "id",
  "slug",
  "src",
  "href",
  "buttonHref",
  "linkHref",
  "ctaHref",
  "homepageLink",
  "videoUrl",
  "art",
  "thumb",
  "cardImage",
  "cardStyle",
  "tone",
  "kind",
  "span",
  "color",
  "email",
  "number",
  "phone",
  "whatsapp",
  "wechatId",
  "categories",
  "sectorKey",
  "caseTypeId",
  "workCategory",
  "createdAt",
  "updatedAt",
  "publishedAt",
]);

/** True for text a visitor reads, as opposed to links, colors and numbers. */
export function isTranslatable(field: string, value: string) {
  return (
    !functionalFields.has(field) &&
    /[A-Za-z]/.test(value) &&
    !/^(https?:|mailto:|tel:|\/|#[0-9a-f]{3,8}$)/i.test(value)
  );
}

export type TextPlace = { path: string; text: string };

/**
 * The English sentences inside a piece of content with the place of each ("faq.items.2.question"),
 * in page order. Fields named in `skip` are left out.
 */
export function collectPlaces(
  content: unknown,
  skip?: ReadonlySet<string>,
  field = "",
  path = "",
): TextPlace[] {
  if (typeof content === "string") {
    return content.trim() && isTranslatable(field, content) ? [{ path, text: content }] : [];
  }
  if (Array.isArray(content)) {
    return content.flatMap((item, index) => collectPlaces(item, skip, field, `${path}.${index}`));
  }
  if (content && typeof content === "object") {
    return Object.entries(content).flatMap(([key, value]) =>
      functionalFields.has(key) || skip?.has(key)
        ? []
        : collectPlaces(value, skip, key, path ? `${path}.${key}` : key),
    );
  }
  return [];
}

export function collectTexts(content: unknown, skip?: ReadonlySet<string>): string[] {
  return collectPlaces(content, skip).map(({ text }) => text);
}

/** Translates every readable text inside a piece of content and keeps its shape. */
export function translateContent<T>(content: T, t: Translate, field = ""): T {
  if (typeof content === "string") {
    return (isTranslatable(field, content) ? t(content) : content) as T;
  }
  if (Array.isArray(content)) {
    return content.map((item) => translateContent(item, t, field)) as T;
  }
  if (content && typeof content === "object") {
    return Object.fromEntries(
      Object.entries(content).map(([key, value]) => [
        key,
        functionalFields.has(key) ? value : translateContent(value, t, key),
      ]),
    ) as T;
  }
  return content;
}
