/**
 * Languages of the public site. English has no prefix (/about); other languages live under their
 * own (/zh-hant/about). next.config.mjs maps the unprefixed URLs onto app/[lang].
 */
export const locales = ["en", "zh-hant"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** `lang` attribute, Open Graph locale and label of the language switch. */
export const localeInfo: Record<Locale, { html: string; og: string; label: string; name: string }> = {
  en: { html: "en", og: "en_US", label: "EN", name: "English" },
  "zh-hant": { html: "zh-Hant", og: "zh_HK", label: "繁", name: "繁體中文" },
};

export function isLocale(value: unknown): value is Locale {
  return locales.includes(value as Locale);
}

/** The path without its language, e.g. "/zh-hant/about" and "/en/about" → "/about". */
export function stripLocale(pathname: string) {
  const [, first, ...rest] = pathname.split("/");
  return isLocale(first) ? `/${rest.join("/")}` : pathname;
}

/** Points a link to the same page in `locale`. Links to other sites, sections and files are kept. */
export function localizeHref(href: string, locale: Locale) {
  if (!/^\/(?!\/)/.test(href)) return href;

  const [, path, suffix] = /^([^?#]*)(.*)$/.exec(href)!;
  if (/^\/(admin|api)(\/|$)/.test(path) || /\.[a-z0-9]+$/i.test(path)) return href;

  const page = stripLocale(path);
  if (locale === defaultLocale) return page + suffix;
  return `/${locale}${page === "/" ? "" : page}${suffix}`;
}
