import type { ChineseLocale } from "@/lib/i18n/config";
import { collectPlaces, messageKey, toMessages, type Messages, type TextPlace } from "@/lib/i18n/translate";
import { zhHansContent } from "@/lib/i18n/zh-hans/content";
import { zhHansUi } from "@/lib/i18n/zh-hans/ui";
import { zhHantContent } from "@/lib/i18n/zh-hant/content";
import { zhHantUi } from "@/lib/i18n/zh-hant/ui";
import type { TranslationEntry } from "@/types";

/** The Chinese that comes with the site; used until a text is changed in the admin. */
const bundledByLocale: Record<ChineseLocale, Messages> = {
  "zh-hant": { ...toMessages(zhHantContent), ...toMessages(zhHantUi) },
  "zh-hans": { ...toMessages(zhHansContent), ...toMessages(zhHansUi) },
};

export const bundledFor = (locale: ChineseLocale) => bundledByLocale[locale];

/** Chinese texts by the message key of their English. */
export type Entries = Record<string, TranslationEntry>;

export const toEntries = (list: TranslationEntry[]): Entries =>
  Object.fromEntries(list.map((entry) => [messageKey(entry.source), entry]));

/** Names picked from another editor (a case type, a service). Their Chinese is written there. */
const pickedFields: ReadonlySet<string> = new Set(["caseType", "service"]);

const placesOf = (content: unknown) => collectPlaces(content, pickedFields);

/** The English texts an editor owns, each once, in page order. */
export function ownTexts(content: unknown): string[] {
  const texts = new Map<string, string>();
  for (const { text } of placesOf(content)) {
    const key = messageKey(text);
    if (!texts.has(key)) texts.set(key, text);
  }
  return [...texts.values()];
}

export type ChineseTexts = {
  locale: ChineseLocale;
  saved: Entries;
  /** Changed in the open editor and not saved yet. */
  drafts: Entries;
  /** The Chinese of the earlier English, for texts whose English was just changed. */
  carried: Entries;
};

/**
 * ok: visitors read this Chinese. missing: there is none, so they read the English.
 * review: the English changed; they read the English until the Chinese is checked.
 */
export type ChineseState = "ok" | "missing" | "review";

export function findChinese({ locale, saved, drafts, carried }: ChineseTexts, source: string) {
  const key = messageKey(source);
  const site = bundledFor(locale)[key] ?? "";
  const stored = saved[key];
  const entry =
    drafts[key] ??
    (stored && !(stored.review && site) ? stored : undefined) ??
    (site ? undefined : carried[key]);

  const text = entry?.text ?? site;
  const state: ChineseState = entry?.review ? "review" : text.trim() || site ? "ok" : "missing";
  return { text, state, site };
}

/** How alike two sentences are, from 0 to 1, by the letter pairs they share. */
function similarity(a: string, b: string) {
  const pairs = (text: string) => {
    const key = messageKey(text);
    const counts = new Map<string, number>();
    for (let i = 0; i < key.length - 1; i += 1) {
      const pair = key.slice(i, i + 2);
      counts.set(pair, (counts.get(pair) ?? 0) + 1);
    }
    return counts;
  };
  const [first, second] = [pairs(a), pairs(b)];
  let shared = 0;
  for (const [pair, count] of first) shared += Math.min(count, second.get(pair) ?? 0);
  const total = [...first.values(), ...second.values()].reduce((sum, count) => sum + count, 0);
  return total ? (2 * shared) / total : 0;
}

const ALIKE = 0.45;

/** "faq.items.2.question" → "faq.items.*.question", so moved list items still match. */
const fieldOf = (path: string) => path.replace(/\.\d+(?=\.|$)/g, ".*");

/** The places in `places` that `others` does not account for: the same sentence, used as often. */
function leftOver(places: TextPlace[], others: TextPlace[]) {
  const open = new Map<string, number>();
  for (const { text } of others) {
    const key = messageKey(text);
    open.set(key, (open.get(key) ?? 0) + 1);
  }
  const at = new Set(others.map(({ path, text }) => `${path}\n${messageKey(text)}`));

  // Places that did not move are matched first, so the left-over ones are those that changed.
  const moved = places.filter(({ path, text }) => {
    const key = messageKey(text);
    if (!at.has(`${path}\n${key}`)) return true;
    open.set(key, (open.get(key) ?? 0) - 1);
    return false;
  });
  return moved.filter(({ text }) => {
    const key = messageKey(text);
    const count = open.get(key) ?? 0;
    open.set(key, count - 1);
    return count <= 0;
  });
}

/**
 * For English texts that were changed between two versions of a page: the Chinese of the earlier
 * version, as a starting point for the new one. Removed and moved items are not mistaken for it.
 */
export function carryOver(
  before: unknown,
  after: unknown,
  texts: Omit<ChineseTexts, "carried">,
): Entries {
  if (before === after) return {};
  const [old, now] = [placesOf(before), placesOf(after)];
  const oldKeys = new Set(old.map(({ text }) => messageKey(text)));
  const store = { ...texts, carried: {} };

  const added = leftOver(now, old).filter(
    ({ text }) =>
      !oldKeys.has(messageKey(text)) && findChinese(store, text).state === "missing",
  );
  if (added.length === 0) return {};

  const removed = leftOver(old, now);
  const pairs = added
    .flatMap((to) =>
      removed
        .filter((from) => fieldOf(from.path) === fieldOf(to.path))
        .map((from) => ({
          from,
          to,
          alike: similarity(from.text, to.text),
          samePlace: from.path === to.path,
        })),
    )
    .filter(({ alike, samePlace }) => samePlace || alike >= ALIKE)
    // Clearly the same sentence first, then whatever took its place.
    .sort(
      (a, b) =>
        Number(b.alike >= ALIKE) - Number(a.alike >= ALIKE) ||
        b.alike - a.alike ||
        Number(b.samePlace) - Number(a.samePlace),
    );

  const carried: Entries = {};
  const used = new Set<TextPlace>();
  for (const { from, to } of pairs) {
    const key = messageKey(to.text);
    if (used.has(from) || carried[key]) continue;
    used.add(from);
    const { text } = findChinese(store, from.text);
    if (text.trim()) carried[key] = { source: to.text, text, review: true };
  }
  return carried;
}

/** What has to be sent to the server for the texts of `content`. An empty text removes the entry. */
export function changesToSave(content: unknown, { locale, saved, drafts, carried }: ChineseTexts) {
  return ownTexts(content).flatMap((source): TranslationEntry[] => {
    const key = messageKey(source);
    const site = bundledFor(locale)[key];
    const draft = drafts[key] ?? (saved[key] || site ? undefined : carried[key]);
    if (!draft) return [];

    const text = draft.text.trim() === site ? "" : draft.text.trim();
    const review = Boolean(text && draft.review);
    const stored = saved[key];
    const same = text
      ? stored?.text === text && Boolean(stored.review) === review
      : stored === undefined;
    return same ? [] : [{ source, text, ...(review ? { review } : {}) }];
  });
}

/** Removes unchecked Chinese whose English is gone again. */
export function outdatedReviews(before: unknown, after: unknown, saved: Entries) {
  const current = new Set(ownTexts(after).map(messageKey));
  return ownTexts(before).flatMap((source): TranslationEntry[] => {
    const key = messageKey(source);
    return saved[key]?.review && !current.has(key) ? [{ source, text: "" }] : [];
  });
}

/** The texts visitors of the Chinese page still read in English. */
export function textsWithoutChinese(content: unknown, texts: ChineseTexts) {
  return ownTexts(content).filter((source) => findChinese(texts, source).state !== "ok");
}
