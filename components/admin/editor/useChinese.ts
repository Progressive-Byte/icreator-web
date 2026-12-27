"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { refreshTranslations } from "@/app/admin/(panel)/chinese-text/actions";
import { getAdminTranslations, updateAdminTranslations } from "@/lib/api/admin";
import { messageKey } from "@/lib/i18n/translate";
import {
  carryOver,
  changesToSave,
  findChinese,
  outdatedReviews,
  ownTexts,
  textsWithoutChinese,
  toEntries,
  type Entries,
} from "./chinese-model";

export type EditorLanguage = "en" | "zh";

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
const linkAsksForChinese = () =>
  typeof window !== "undefined" && new URLSearchParams(window.location.search).get(PARAM) === "zh";

/** Keeps the language in the address, so reloading the page stays in it. */
function rememberLanguage(language: EditorLanguage) {
  const url = new URL(window.location.href);
  if (language === "zh") url.searchParams.set(PARAM, "zh");
  else url.searchParams.delete(PARAM);
  window.history.replaceState(null, "", url);
}

const none: Entries = {};

/** The Chinese side of an editor: which language is shown, the texts, and saving them. */
export function useChinese<T>(enabled: boolean, form: T) {
  const [language, setLanguage] = useState<EditorLanguage>(() =>
    enabled && linkAsksForChinese() ? "zh" : "en",
  );
  /** Null until loaded. */
  const [saved, setSaved] = useState<Entries | null>(null);
  const [failed, setFailed] = useState(false);
  const [drafts, setDrafts] = useState<Entries>(none);
  /** The version of the page the Chinese was last looked at with. */
  const [checked, setChecked] = useState(form);

  /** Counts requests, so a slow answer never replaces a newer one. */
  const request = useRef(0);

  const load = useCallback(async () => {
    request.current += 1;
    const own = request.current;
    try {
      const { entries } = await getAdminTranslations();
      const loaded = toEntries(entries);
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
      if (active && linkAsksForChinese()) setLanguage("zh");
    };
    void Promise.resolve().then(start);
    return () => {
      active = false;
    };
  }, [enabled, load]);

  const texts = useMemo(() => {
    const store = { saved: saved ?? none, drafts };
    return { ...store, carried: saved ? carryOver(checked, form, store) : none };
  }, [saved, drafts, checked, form]);

  const dirty = useMemo(
    () => enabled && saved !== null && changesToSave(form, texts).length > 0,
    [enabled, saved, form, texts],
  );
  const missing = useMemo(
    () => (enabled && saved ? textsWithoutChinese(form, texts).length : 0),
    [enabled, saved, form, texts],
  );

  function show(next: EditorLanguage) {
    if (next === language) return;
    if (next === "en") {
      // From here on the English may change again; the Chinese belongs to the texts as they are now.
      setDrafts((current) => ({ ...texts.carried, ...current }));
      setChecked(form);
    }
    setLanguage(next);
    rememberLanguage(next);
  }

  const find = useCallback((source: string) => findChinese(texts, source), [texts]);
  const change = useCallback(
    (source: string, text: string) =>
      setDrafts((current) => ({ ...current, [messageKey(source)]: { source, text } })),
    [],
  );

  /** Runs after the English was saved: `before` and `after` are the page before and after it. */
  async function save(before: T, after: T): Promise<ChineseSaveResult> {
    const nothing = { failed: false, updatedAt: null, needed: 0 };
    if (!enabled) return nothing;

    const oldKeys = new Set(ownTexts(before).map(messageKey));
    const newTexts = ownTexts(after).filter((source) => !oldKeys.has(messageKey(source)));
    const stored = saved ?? (await load());
    if (!stored) return { ...nothing, failed: newTexts.length > 0 };

    const store = { saved: stored, drafts };
    const changes = [
      ...changesToSave(after, { ...store, carried: carryOver(checked, after, store) }),
      ...outdatedReviews(before, after, stored),
    ];

    let latest = stored;
    let updatedAt: string | null = null;
    if (changes.length > 0) {
      request.current += 1;
      try {
        const record = await updateAdminTranslations(changes);
        latest = toEntries(record.entries);
        updatedAt = record.updatedAt;
      } catch (error) {
        console.error("The Chinese texts were not saved.", error);
        return { ...nothing, failed: true };
      }
    }

    setSaved(latest);
    // Keep anything typed while the save was running.
    setDrafts((current) =>
      Object.fromEntries(Object.entries(current).filter(([key, draft]) => draft !== drafts[key])),
    );
    setChecked(after);

    const result = { saved: latest, drafts: none, carried: none };
    return {
      failed: false,
      updatedAt,
      needed: newTexts.filter((source) => findChinese(result, source).state !== "ok").length,
      ...(changes.length > 0 ? { refresh: refreshTranslations } : {}),
    };
  }

  return {
    enabled,
    language,
    show,
    /** False while the Chinese texts are loading. */
    ready: saved !== null,
    failed: failed && saved === null,
    reload: () => {
      setFailed(false);
      void load();
    },
    dirty,
    missing,
    find,
    change,
    save,
  };
}

export type Chinese = Omit<ReturnType<typeof useChinese<unknown>>, "save">;
