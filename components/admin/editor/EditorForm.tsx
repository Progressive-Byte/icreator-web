"use client";

import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { toast } from "@/components/admin/toast";
import { adminPanel } from "@/components/admin/styles";
import { buttonStyles } from "@/components/ui/Button";
import { localizeHref } from "@/lib/i18n/config";
import { translateContent } from "@/lib/i18n/translate";
import { cn, formatDate } from "@/lib/utils";
import { flushSync } from "react-dom";
import { ChineseContext, toSiteText, useChineseMode } from "./chinese";
import { ChineseIntro, LanguageSwitch, NextGap, useMissingBySection } from "./ChineseBar";
import { FlaggedFields } from "./field-errors";
import type { Editor } from "./useEditor";

const ActiveSection = createContext<string | null>(null);

type EditorFormProps<Id extends string> = {
  title: string;
  back?: { href: string; label: string };
  viewHref?: string;
  saveLabel?: string;
  sections: ReadonlyArray<{ id: Id; label: string }>;
  editor: Editor;
  /**
   * Shown beside the fields; follows the open section. `localize` gives content in the language
   * that is being edited.
   */
  preview?: (active: Id, localize: <T>(content: T) => T) => ReactNode;
  children: ReactNode;
};

/**
 * The frame of every admin editor: a bar that stays on screen with the save button and status,
 * and tabs that show one section at a time. Hidden sections stay mounted, so nothing is lost.
 */
export function EditorForm<Id extends string>({
  title,
  back,
  viewHref,
  saveLabel = "Save changes",
  sections,
  editor,
  preview,
  children,
}: EditorFormProps<Id>) {
  const { chinese } = editor;
  const isChinese = chinese.language !== "en";
  const formRef = useRef<HTMLFormElement>(null);
  const fieldsRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Id>(sections[0].id);
  const [flagged, setFlagged] = useState<ReadonlySet<string>>(new Set());
  const missing = useMissingBySection(fieldsRef, isChinese);
  const { find, change } = chinese;
  const chineseLocale = chinese.locale;
  const chineseContext = useMemo(
    () => (isChinese ? { find, change, locale: chineseLocale } : null),
    [isChinese, find, change, chineseLocale],
  );
  const localize = <T,>(content: T): T =>
    isChinese ? translateContent(content, toSiteText(find)) : content;
  const canSave = editor.dirty && !editor.saving && !editor.uploading;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "s") return;
      event.preventDefault();
      if (canSave) formRef.current?.requestSubmit();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [canSave]);

  function openSection(id: Id) {
    setActive(id);
    window.scrollTo({ top: 0 });
  }

  /** Opens the tab and card holding a field, and focuses it. */
  function showField(field: HTMLElement) {
    const id = field.closest<HTMLElement>("[data-section]")?.dataset.section;
    if (id) setActive(id as Id);
    openParents(field);
    // Wait for the section to be displayed; hidden fields cannot take focus.
    setTimeout(() => {
      field.focus({ preventScroll: true });
      field.scrollIntoView({ block: "center" });
    }, 50);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    toast.clear();
    const problem = await editor.submit();
    if (!problem) {
      setFlagged(new Set());
      return;
    }

    // The problem is in the English, so that is what has to be on the screen.
    flushSync(() => chinese.show("en"));
    const fields = formRef.current ? findProblems(formRef.current) : [];
    setFlagged(new Set(fields.map((field) => field.id)));
    if (fields[0]) showField(fields[0]);
    toast.error(fields.length > 1 ? `${fields.length} fields need your attention.` : problem);
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      onKeyDown={(event) => {
        // Enter in a one-line field would otherwise publish the page.
        if (event.key === "Enter" && event.target instanceof HTMLInputElement) event.preventDefault();
      }}
    >
      <div className="sticky top-0 z-30 -mx-5 -mt-6 border-b border-white/[0.08] bg-navy px-5 pt-5 sm:-mx-8 sm:-mt-8 sm:px-8 lg:-mx-10 lg:px-10">
        {back ? (
          <Link
            href={back.href}
            className="mb-1.5 inline-flex items-center gap-1.5 text-[13px] font-medium text-white/60 transition-colors hover:text-white"
          >
            <ArrowLeft size={14} strokeWidth={1.75} />
            {back.label}
          </Link>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div className="min-w-0">
            <h1 className="truncate text-[24px] font-normal leading-tight tracking-[-0.02em] text-white">
              {title}
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]">
              <SaveStatus editor={editor} />
              {isChinese && chinese.ready ? (
                <NextGap chinese={chinese} fields={fieldsRef} onShowField={showField} />
              ) : null}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {chinese.enabled ? <LanguageSwitch chinese={chinese} /> : null}
            {viewHref ? (
              <a
                href={isChinese ? localizeHref(viewHref, chinese.locale) : viewHref}
                target="_blank"
                rel="noreferrer"
                className={buttonStyles({ variant: "ghost", size: "md", className: "h-10 gap-2 px-3 text-[13px]" })}
              >
                <ExternalLink size={14} strokeWidth={1.75} />
                View page
              </a>
            ) : null}
            <button
              type="submit"
              disabled={!canSave}
              title="Ctrl+S"
              className={buttonStyles({ variant: "cta", size: "md", className: "h-10 px-5 text-[13px] font-semibold" })}
            >
              {editor.saving ? "Saving…" : editor.uploading ? "Uploading…" : saveLabel}
            </button>
          </div>
        </div>

        {sections.length > 1 ? (
          <nav
            aria-label="Sections"
            className="mt-3 flex gap-x-5 overflow-x-auto [scrollbar-width:none] lg:flex-wrap"
          >
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                aria-current={active === section.id ? "true" : undefined}
                onClick={() => openSection(section.id)}
                className={cn(
                  "shrink-0 border-b-2 py-2.5 text-[14px] font-medium transition-colors",
                  active === section.id
                    ? "border-accent text-white"
                    : "border-transparent text-white/60 hover:text-white",
                )}
              >
                {section.label}
                {missing.get(section.id) ? (
                  <span className="ml-2 inline-block min-w-5 rounded-full bg-[#ffc46b]/20 px-1.5 text-center text-[11px] font-semibold leading-[18px] tabular-nums text-[#ffd595]">
                    {missing.get(section.id)}
                    <span className="sr-only"> without Chinese</span>
                  </span>
                ) : null}
              </button>
            ))}
          </nav>
        ) : (
          <div className="h-4" />
        )}
      </div>

      <div
        className={cn(
          "mt-6 grid grid-cols-1 items-start gap-6",
          preview && "xl:grid-cols-[minmax(0,1fr)_340px]",
        )}
      >
        <div className={cn("min-w-0", !preview && "max-w-[900px]")}>
          {isChinese ? <ChineseIntro chinese={chinese} /> : null}
          <div
            ref={fieldsRef}
            data-zh-form={isChinese ? "" : undefined}
            hidden={isChinese && !chinese.ready}
          >
            <ChineseContext value={chineseContext}>
              <ActiveSection value={active}>
                <FlaggedFields value={flagged}>{children}</FlaggedFields>
              </ActiveSection>
            </ChineseContext>
          </div>
        </div>
        {preview ? (
          <aside aria-label="Preview" className="min-w-0 xl:sticky xl:top-40 xl:max-h-[calc(100dvh-11rem)] xl:overflow-y-auto">
            <ChineseContext value={chineseContext}>{preview(active, localize)}</ChineseContext>
          </aside>
        ) : null}
      </div>
    </form>
  );
}

function SaveStatus({ editor }: { editor: Editor }) {
  const text = editor.saving
    ? "Saving…"
    : editor.uploading
      ? "Uploading images…"
      : editor.dirty
        ? "Unsaved changes"
        : editor.updatedAt
          ? `Last saved ${formatDate(editor.updatedAt)}`
          : "Not saved yet";

  return (
    <p aria-live="polite" className="flex items-center gap-2 text-white/60">
      <span
        aria-hidden
        className={cn("size-2 rounded-full", editor.dirty ? "bg-[#ffc46b]" : "bg-[#5fd39a]")}
      />
      {text}
    </p>
  );
}

function openParents(field: HTMLElement) {
  for (let node = field.parentElement; node; node = node.parentElement) {
    if (node instanceof HTMLDetailsElement) node.open = true;
  }
}

function findProblems(form: HTMLFormElement) {
  return Array.from(form.querySelectorAll<HTMLElement>("[data-problem]")).filter(
    (field) => !isInBlankCard(field),
  );
}

/** Cards left completely empty are dropped on save, so they are never the problem. */
function isInBlankCard(field: HTMLElement) {
  const card = field.closest("[data-card]");
  if (!card) return false;
  return Array.from(
    card.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      "textarea, input:not([type=file]):not([type=number]):not([type=checkbox])",
    ),
  ).every((input) => !input.value.trim());
}

/** One tab's fields. Outside an `EditorForm` it is always visible. */
export function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  const active = useContext(ActiveSection);
  const isChinese = useChineseMode();
  return (
    <section
      data-section={id}
      data-zh-box
      hidden={active !== null && active !== id}
      aria-label={title}
      className={cn(adminPanel, "p-5 sm:p-6")}
    >
      <h2 data-zh-head className="text-[17px] font-medium text-white">
        {title}
      </h2>
      {description ? <p className="mt-1 text-[13px] text-white/60">{description}</p> : null}
      <div className="mt-6 flex flex-col gap-6">{children}</div>
      {isChinese ? (
        <p data-zh-head data-zh-empty className="mt-3 text-[14px] text-white/60">
          Nothing to translate here. This part is the same in both languages.
        </p>
      ) : null}
    </section>
  );
}
