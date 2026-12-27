"use client";

import { memo, useCallback, useId, useMemo, useRef, useState } from "react";
import { refreshTranslations } from "@/app/admin/(panel)/chinese-text/actions";
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
import {
  bundled,
  findChinese,
  toEntries,
  type ChineseState,
  type Entries,
} from "@/components/admin/editor/chinese-model";
import { LoadRecord } from "@/components/admin/editor/LoadRecord";
import { useEditor } from "@/components/admin/editor/useEditor";
import { adminInput, adminTextarea } from "@/components/admin/styles";
import { getAdminTranslations, updateAdminTranslations } from "@/lib/api/admin";
import { messageKey } from "@/lib/i18n/translate";
import { cn } from "@/lib/utils";
import { loadTranslations, type TranslationsData } from "./translations-model";

const none: Entries = {};

/** The texts that differ from the saved ones. An emptied box goes back to the site's own Chinese. */
function changesSince(saved: Entries, form: Entries) {
  return Object.keys({ ...saved, ...form }).flatMap((key) => {
    const [before, now] = [saved[key], form[key]];
    if (before?.text === now?.text && before?.review === now?.review) return [];
    if (!now?.text.trim()) return before ? [{ source: before.source, text: "" }] : [];
    return [now];
  });
}

const find = (form: Entries, source: string) =>
  findChinese({ saved: form, drafts: none, carried: none }, source);

export function TranslationsForm() {
  return (
    <LoadRecord load={loadTranslations}>{(data) => <TranslationsEditor data={data} />}</LoadRecord>
  );
}

function TranslationsEditor({ data }: { data: TranslationsData }) {
  const saved = useRef(data.changed);
  const { form, setForm, editor } = useEditor<Entries>({
    initial: data.changed,
    updatedAt: data.updatedAt,
    validate: () => null,
    save: async (form) => {
      const changes = changesSince(saved.current, form);
      const record =
        changes.length > 0 ? await updateAdminTranslations(changes) : await getAdminTranslations();
      saved.current = toEntries(record.entries);
      return { form: saved.current, updatedAt: record.updatedAt };
    },
    refresh: refreshTranslations,
    chinese: false,
  });
  const [search, setSearch] = useState("");
  const [onlyMissing, setOnlyMissing] = useState(false);
  // The list stays as it is while typing in it: a text filled in just now does not disappear.
  const [missingAtStart, setMissingAtStart] = useState<ReadonlySet<string>>(new Set());

  const missing = useMemo(
    () =>
      data.groups.flatMap((group) =>
        group.texts.filter((source) => find(form, source).state !== "ok").map(messageKey),
      ),
    [data.groups, form],
  );

  const change = useCallback(
    (source: string, text: string) =>
      setForm((current) => {
        const key = messageKey(source);
        const next = { ...current };
        if (text === (bundled[key] ?? "")) delete next[key];
        else next[key] = { source, text };
        return next;
      }),
    [setForm],
  );

  const query = search.trim().toLowerCase();
  const isShown = (source: string) => {
    const key = messageKey(source);
    if (onlyMissing && !missingAtStart.has(key)) return false;
    if (!query) return true;
    return `${source}\n${find(form, source).text}`.toLowerCase().includes(query);
  };

  return (
    <EditorForm
      title="Chinese text"
      viewHref="/zh-hant"
      sections={data.groups.map(({ id, label }) => ({ id, label }))}
      editor={editor}
    >
      <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-3">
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
            description="The English is changed on its own page in this admin. The Chinese can be written there too: open the page and choose 中文 at the top."
          >
            {texts.length > 0 ? (
              texts.map((source) => {
                const { text, state } = find(form, source);
                return (
                  <TextPair
                    key={source}
                    source={source}
                    text={text}
                    state={state}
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
  onChange,
}: {
  source: string;
  text: string;
  state: ChineseState;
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
          lang="zh-Hant"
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
