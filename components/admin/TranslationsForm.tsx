"use client";

import { memo, useCallback, useId, useMemo, useRef, useState } from "react";
import { refreshTranslations } from "@/app/admin/(panel)/chinese-text/actions";
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
import {
  bundledFor,
  findChinese,
  toEntries,
  type ChineseState,
  type Entries,
} from "@/components/admin/editor/chinese-model";
import { LoadRecord } from "@/components/admin/editor/LoadRecord";
import { useEditor } from "@/components/admin/editor/useEditor";
import { adminInput, adminTextarea } from "@/components/admin/styles";
import { updateAdminTranslations } from "@/lib/api/admin";
import { chineseLocales, localeInfo, type ChineseLocale } from "@/lib/i18n/config";
import { messageKey } from "@/lib/i18n/translate";
import { cn } from "@/lib/utils";
import { loadTranslations, type TranslationsData } from "./translations-model";

const none: Entries = {};

type FormEntries = Record<ChineseLocale, Entries>;

/** The texts that differ from the saved ones. An emptied box goes back to the site's own Chinese. */
function changesSince(saved: Entries, form: Entries) {
  return Object.keys({ ...saved, ...form }).flatMap((key) => {
    const [before, now] = [saved[key], form[key]];
    if (before?.text === now?.text && before?.review === now?.review) return [];
    if (!now?.text.trim()) return before ? [{ source: before.source, text: "" }] : [];
    return [now];
  });
}

function latestDate(dates: Record<ChineseLocale, string | null>) {
  let latest: string | null = null;
  for (const date of Object.values(dates)) {
    if (date && (!latest || date > latest)) latest = date;
  }
  return latest;
}

const find = (form: FormEntries, locale: ChineseLocale, source: string) =>
  findChinese({ locale, saved: form[locale] ?? none, drafts: none, carried: none }, source);

export function TranslationsForm() {
  return (
    <LoadRecord load={loadTranslations}>{(data) => <TranslationsEditor data={data} />}</LoadRecord>
  );
}

function TranslationsEditor({ data }: { data: TranslationsData }) {
  const saved = useRef<FormEntries>(data.changed);
  const { form, setForm, editor } = useEditor<FormEntries>({
    initial: data.changed,
    updatedAt: latestDate(data.updatedAt),
    validate: () => null,
    save: async (form) => {
      const nextSaved: FormEntries = { ...saved.current };
      let updatedAt = latestDate(data.updatedAt);
      for (const locale of chineseLocales) {
        const changes = changesSince(saved.current[locale] ?? none, form[locale] ?? none);
        if (changes.length === 0) continue;
        const record = await updateAdminTranslations(locale, changes);
        nextSaved[locale] = toEntries(record.entries);
        updatedAt = record.updatedAt ?? updatedAt;
      }
      saved.current = nextSaved;
      return { form: saved.current, updatedAt };
    },
    refresh: refreshTranslations,
    chinese: false,
  });
  const [locale, setLocale] = useState<ChineseLocale>("zh-hant");
  const [search, setSearch] = useState("");
  const [onlyMissing, setOnlyMissing] = useState(false);
  // The list stays as it is while typing in it: a text filled in just now does not disappear.
  const [missingAtStart, setMissingAtStart] = useState<ReadonlySet<string>>(new Set());

  const missing = useMemo(
    () =>
      data.groups.flatMap((group) =>
        group.texts
          .filter((source) => find(form, locale, source).state !== "ok")
          .map(messageKey),
      ),
    [data.groups, form, locale],
  );

  const change = useCallback(
    (source: string, text: string) =>
      setForm((current) => {
        const key = messageKey(source);
        const entries = current[locale] ?? none;
        const next = { ...entries };
        if (text === (bundledFor(locale)[key] ?? "")) delete next[key];
        else next[key] = { source, text };
        return { ...current, [locale]: next };
      }),
    [setForm, locale],
  );

  const query = search.trim().toLowerCase();
  const isShown = (source: string) => {
    const key = messageKey(source);
    if (onlyMissing && !missingAtStart.has(key)) return false;
    if (!query) return true;
    return `${source}\n${find(form, locale, source).text}`.toLowerCase().includes(query);
  };

  return (
    <EditorForm
      title="Chinese text"
      viewHref={`/${locale}`}
      sections={data.groups.map(({ id, label }) => ({ id, label }))}
      editor={editor}
    >
      <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        <div
          role="group"
          aria-label="Chinese variant"
          className="flex rounded-lg border border-white/[0.16] p-0.5"
        >
          {chineseLocales.map((item) => {
            const active = locale === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                title={localeInfo[item].name}
                onClick={() => {
                  setLocale(item);
                  setMissingAtStart(new Set());
                  setOnlyMissing(false);
                }}
                className={cn(
                  "flex h-[34px] items-center rounded-md px-3.5 text-[13px] font-medium transition-colors",
                  active ? "bg-white text-navy" : "text-white/70 hover:text-white",
                )}
              >
                <span lang={localeInfo[item].html}>
                  {item === "zh-hant" ? "繁體" : "简体"}
                </span>
              </button>
            );
          })}
        </div>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search in English or Chinese"
          aria-label="Search in English or Chinese"
          className={cn(adminInput, "sm:max-w-[320px]")}
        />
        <label className="flex cursor-pointer items-center gap-2.5 text-[14px] text-white">
          <input
            type="checkbox"
            checked={onlyMissing}
            onChange={(event) => {
              setMissingAtStart(new Set(missing));
              setOnlyMissing(event.target.checked);
            }}
            className="size-4 accent-accent"
          />
          Only texts without Chinese ({missing.length})
        </label>
      </div>

      {data.groups.map((group) => {
        const texts = group.texts.filter(isShown);
        return (
          <Section
            key={group.id}
            id={group.id}
            title={group.label}
            description="The English is changed on its own page in this admin. The Chinese can be written there too: open the page and choose 繁體 or 简体 at the top."
          >
            {texts.length > 0 ? (
              texts.map((source) => {
                const { text, state } = find(form, locale, source);
                return (
                  <TextPair
                    key={source}
                    source={source}
                    text={text}
                    state={state}
                    locale={locale}
                    onChange={change}
                  />
                );
              })
            ) : (
              <p className="text-[14px] text-white/60">No texts to show here.</p>
            )}
          </Section>
        );
      })}
    </EditorForm>
  );
}

const TextPair = memo(function TextPair({
  source,
  text,
  state,
  locale,
  onChange,
}: {
  source: string;
  text: string;
  state: ChineseState;
  locale: ChineseLocale;
  onChange: (source: string, text: string) => void;
}) {
  const id = useId();

  return (
    <div className="grid gap-2 border-b border-white/[0.08] pb-6 last:border-0 last:pb-0 md:grid-cols-2 md:gap-6">
      <label
        htmlFor={id}
        className="whitespace-pre-line pt-2.5 text-[14px] leading-[1.6] text-white/80 wrap-anywhere"
      >
        {source}
      </label>
      <div className="flex flex-col gap-2">
        <textarea
          id={id}
          lang={localeInfo[locale].html}
          value={text}
          onChange={(event) => onChange(source, event.target.value)}
          maxLength={3000}
          placeholder="Write the Chinese here"
          className={cn(adminTextarea, "field-sizing-content min-h-11", state !== "ok" && "border-[#ffc46b]/60")}
        />
        {state === "review" ? (
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12px] leading-[1.45] text-[#ffd595]">
            The English was changed. Correct this Chinese, or keep it if it still fits.
            <button
              type="button"
              onClick={() => onChange(source, text)}
              className="rounded-md border border-[#ffc46b]/50 px-2.5 py-1 font-medium text-white transition-colors hover:border-[#ffc46b] hover:bg-[#ffc46b]/10"
            >
              It still fits
            </button>
          </p>
        ) : null}
      </div>
    </div>
  );
});
