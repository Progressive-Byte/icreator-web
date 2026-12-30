import "server-only";

import { lang } from "next/root-params";
import { getTranslationOverrides } from "@/lib/data/translations";
import { defaultLocale, isChineseLocale, isLocale, type ChineseLocale, type Locale } from "./config";
import {
  createTranslate,
  toMessages,
  translateContent,
  type Messages,
  type Translate,
} from "./translate";
import { zhHansContent } from "./zh-hans/content";
import { zhHansUi } from "./zh-hans/ui";
import { zhHantContent } from "./zh-hant/content";
import { zhHantUi } from "./zh-hant/ui";

const bundled: Record<ChineseLocale, { ui: Messages; content: Messages }> = {
  "zh-hant": { ui: toMessages(zhHantUi), content: toMessages(zhHantContent) },
  "zh-hans": { ui: toMessages(zhHansUi), content: toMessages(zhHansContent) },
};
const keep = createTranslate();

/** The language of the page being rendered. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  return isLocale(value) ? value : defaultLocale;
}

/** Texts edited in the admin ("Chinese text") win over the ones that come with the site. */
async function getOverrides(locale: ChineseLocale): Promise<Messages> {
  const entries = await getTranslationOverrides(locale);
  return toMessages(Object.fromEntries(entries.map(({ source, text }) => [source, text])));
}

/** Translates interface texts and sentences in Server Components. */
export async function getT(): Promise<Translate> {
  const locale = await getLocale();
  if (!isChineseLocale(locale)) return keep;
  return createTranslate(await getOverrides(locale), bundled[locale].ui, bundled[locale].content);
}

/** Content from the API in the language of the page. */
export async function localize<T>(value: T): Promise<T> {
  if ((await getLocale()) === "en") return value;
  return translateContent(value, await getT());
}

/** The interface texts Client Components may need. English needs none: the text is its own key. */
export async function getClientMessages(): Promise<Messages> {
  const locale = await getLocale();
  if (!isChineseLocale(locale)) return {};
  const overrides = await getOverrides(locale);
  const { ui } = bundled[locale];
  return Object.fromEntries(
    Object.keys(ui).map((key) => [key, overrides[key] ?? ui[key]]),
  );
}
