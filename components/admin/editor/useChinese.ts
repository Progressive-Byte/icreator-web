"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { refreshTranslations } from "@/app/admin/(panel)/chinese-text/actions";
import { getAdminTranslations, updateAdminTranslations } from "@/lib/api/admin";
import { chineseLocales, type ChineseLocale } from "@/lib/i18n/config";
import { messageKey } from "@/lib/i18n/translate";
import {
  carryOver,
  changesToSave,
  findChinese,
  outdatedReviews,
  ownTexts,
  textsWithoutChinese,
  toEntries,
  type ChineseTexts,
  type Entries,
} from "./chinese-model";

export type EditorLanguage = "en" | ChineseLocale;

/** What a finished save did with the Chinese. */
export type ChineseSaveResult = {
  failed: boolean;
  /** Set when Chinese texts were saved. */
  updatedAt: string | null;
  /** English texts changed by this save that now need Chinese. */
  needed: number;
  refresh?: () => Promise<void>;
};

const PARAM = "lang";
const none: Entries = {};
const defaultChinese: ChineseLocale = "zh-hant";
const emptyDrafts: Record<ChineseLocale, Entries> = { "zh-hant": none, "zh-hans": none };

const linkAsksForChinese = (): EditorLanguage | null => {
  if (typeof window === "undefined") return null;
  const value = new URLSearchParams(window.location.search).get(PARAM);
  if (value === "zh-hans") return "zh-hans";
  if (value === "zh" || value === "zh-hant") return "zh-hant";
  return null;
};

/** Keeps the language in the address, so reloading the page stays in it. */
function rememberLanguage(language: EditorLanguage) {
  const url = new URL(window.location.href);
  if (language === "en") url.searchParams.delete(PARAM);
  else url.searchParams.set(PARAM, language);
  window.history.replaceState(null, "", url);
}

/** The Chinese side of an editor: which language is shown, the texts, and saving them. */
export function useChinese<T>(enabled: boolean, form: T) {
  const [language, setLanguage] = useState<EditorLanguage>(() =>
    enabled ? (linkAsksForChinese() ?? "en") : "en",
  );
  /** Null until loaded. */
  const [saved, setSaved] = useState<Record<ChineseLocale, Entries> | null>(null);
  const [failed, setFailed] = useState(false);
  const [drafts, setDrafts] = useState<Record<ChineseLocale, Entries>>(emptyDrafts);
  /** The version of the page the Chinese was last looked at with. */
  const [checked, setChecked] = useState(form);

  /** Counts requests, so a slow answer never replaces a newer one. */
  const request = useRef(0);

  const load = useCallback(async () => {
    request.current += 1;
    const own = request.current;
    try {
      const records = await Promise.all(
        chineseLocales.map((locale) => getAdminTranslations(locale)),
      );
      const loaded = Object.fromEntries(
        chineseLocales.map((locale, index) => [locale, toEntries(records[index].entries)]),
      ) as Record<ChineseLocale, Entries>;
      if (own === request.current) {
        setSaved(loaded);
        setFailed(false);
      }
      return loaded;
    } catch {
      if (own === request.current) setFailed(true);
      return null;
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    const start = async () => {
      await load();
      // Pages stay alive in the background, so a link may open one that is already there.
      const requested = linkAsksForChinese();
      if (active && requested) setLanguage(requested);
    };
    void Promise.resolve().then(start);
    return () => {
      active = false;
    };
  }, [enabled, load]);

  const textsFor = useCallback(
    (locale: ChineseLocale): ChineseTexts => {
      const store = { locale, saved: saved?.[locale] ?? none, drafts: drafts[locale] ?? none };
      return { ...store, carried: saved ? carryOver(checked, form, store) : none };
    },
    [saved, drafts, checked, form],
  );

  const activeLocale: ChineseLocale = language === "en" ? defaultChinese : language;

  const dirty = useMemo(
    () =>
      enabled &&
      saved !== null &&
      chineseLocales.some((locale) => changesToSave(form, textsFor(locale)).length > 0),
    [enabled, saved, form, textsFor],
  );

  const missing = useMemo(
    () =>
      Object.fromEntries(
        chineseLocales.map((locale) => [
          locale,
          enabled && saved ? textsWithoutChinese(form, textsFor(locale)).length : 0,
        ]),
      ) as Record<ChineseLocale, number>,
    [enabled, saved, form, textsFor],
  );

  function show(next: EditorLanguage) {
    if (next === language) return;
    if (next === "en" && language !== "en") {
      // From here on the English may change again; the Chinese belongs to the texts as they are now.
      setDrafts((current) => ({
        ...current,
        [language]: { ...textsFor(language).carried, ...current[language] },
      }));
      setChecked(form);
    }
    setLanguage(next);
    rememberLanguage(next);
  }

  const find = useCallback(
    (source: string) => findChinese(textsFor(activeLocale), source),
    [textsFor, activeLocale],
  );

  const change = useCallback(
    (source: string, text: string) =>
      setDrafts((current) => ({
        ...current,
        [activeLocale]: {
          ...current[activeLocale],
          [messageKey(source)]: { source, text },
        },
      })),
    [activeLocale],
  );

  /** Runs after the English was saved: `before` and `after` are the page before and after it. */
  async function save(before: T, after: T): Promise<ChineseSaveResult> {
    const nothing = { failed: false, updatedAt: null, needed: 0 };
    if (!enabled) return nothing;

    const oldKeys = new Set(ownTexts(before).map(messageKey));
    const newTexts = ownTexts(after).filter((source) => !oldKeys.has(messageKey(source)));
    const stored = saved ?? (await load());
    if (!stored) return { ...nothing, failed: newTexts.length > 0 };

    const latest: Record<ChineseLocale, Entries> = { ...stored };
    const savedLocales = new Set<ChineseLocale>();
    let updatedAt: string | null = null;
    let failedLocales = false;

    for (const locale of chineseLocales) {
      const localeSaved = stored[locale] ?? none;
      const store = { locale, saved: localeSaved, drafts: drafts[locale] ?? none };
      const changes = [
        ...changesToSave(after, { ...store, carried: carryOver(checked, after, store) }),
        ...outdatedReviews(before, after, localeSaved),
      ];
      if (changes.length === 0) continue;

      request.current += 1;
      try {
        const record = await updateAdminTranslations(locale, changes);
        latest[locale] = toEntries(record.entries);
        updatedAt = record.updatedAt;
        savedLocales.add(locale);
      } catch (error) {
        console.error("The Chinese texts were not saved.", error);
        failedLocales = true;
      }
    }

    setSaved(latest);
    if (savedLocales.size > 0) {
      // Keep anything typed while the save was running, for the locales that were saved.
      setDrafts((current) => {
        const next = { ...current };
        for (const locale of savedLocales) {
          const old = drafts[locale] ?? none;
          next[locale] = Object.fromEntries(
            Object.entries(current[locale] ?? none).filter(
              ([key, draft]) => draft !== old[key],
            ),
          );
        }
        return next;
      });
    }
    if (!failedLocales) setChecked(after);

    const needsChinese = (source: string) =>
      chineseLocales.some(
        (locale) =>
          findChinese(
            { locale, saved: latest[locale] ?? none, drafts: none, carried: none },
            source,
          ).state !== "ok",
      );

    return {
      failed: failedLocales,
      updatedAt,
      needed: newTexts.filter(needsChinese).length,
      ...(savedLocales.size > 0 ? { refresh: refreshTranslations } : {}),
    };
  }

  return {
    enabled,
    language,
    /** The Chinese variant currently being edited. */
    locale: activeLocale,
    show,
    /** False while the Chinese texts are loading. */
    ready: saved !== null,
    failed: failed && saved === null,
    reload: () => {
      setFailed(false);
      void load();
    },
    dirty,
    /** Texts still without Chinese, per variant. */
    missing,
    find,
    change,
    save,
  };
}

export type Chinese = Omit<ReturnType<typeof useChinese<unknown>>, "save">;
