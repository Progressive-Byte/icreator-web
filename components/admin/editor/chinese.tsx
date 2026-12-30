"use client";

import { createContext, useContext, useId, useMemo, type ReactNode } from "react";
import { adminTextarea } from "@/components/admin/styles";
import { localeInfo } from "@/lib/i18n/config";
import { isTranslatable, messageKey, type Translate } from "@/lib/i18n/translate";
import { cn } from "@/lib/utils";
import type { Chinese } from "./useChinese";

type ChineseContextValue = Pick<Chinese, "find" | "change" | "locale">;

/** Set while an editor shows its Chinese. Fields then show the English with a box for the Chinese. */
export const ChineseContext = createContext<ChineseContextValue | null>(null);

export const useChineseMode = () => useContext(ChineseContext) !== null;

/** What visitors read: the Chinese, or the English while a text has none. */
export function toSiteText(find: Chinese["find"]): Translate {
  return (source, values) => {
    const { text, state, site } = find(source);
    const result = state === "ok" ? text.trim() || site : source;
    return values
      ? result.replace(/\{(\w+)\}/g, (match, name: string) => String(values[name] ?? match))
      : result;
  };
}

const keep: Translate = (text) => text;

/** Texts of the site in the language the editor shows. */
export function useSiteText(): Translate {
  const chinese = useContext(ChineseContext);
  return useMemo(() => (chinese ? toSiteText(chinese.find) : keep), [chinese]);
}

/**
 * The box for the Chinese of one English text. Shows nothing for an empty text, a number or a
 * link, as those are the same in both languages.
 */
export function ChineseField({
  label,
  source,
  name,
  multiline,
  picture,
}: {
  label?: string;
  source: string;
  /** Names the box for screen readers when it has no visible label. */
  name?: string;
  /** Line breaks are part of the text. */
  multiline?: boolean;
  /** The image a description belongs to. */
  picture?: string;
}) {
  const id = useId();
  const chinese = useContext(ChineseContext);
  if (!chinese || !source.trim() || !isTranslatable("", source)) return null;

  const { text, state, site } = chinese.find(source);
  const breaks = multiline || source.includes("\n");

  return (
    <div
      data-zh
      data-zh-missing={state === "ok" ? undefined : messageKey(source)}
      className="flex min-w-0 flex-1 items-start gap-4"
    >
      {picture ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={picture}
          alt=""
          loading="lazy"
          className="mt-1 h-16 w-20 shrink-0 rounded-md bg-white/[0.06] object-cover"
        />
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <label htmlFor={id} className="flex flex-col gap-1">
          {label ? <span className="text-[13px] font-medium text-mist">{label}</span> : null}
          {name ? <span className="sr-only">{name}</span> : null}
          <span
            lang="en"
            className="whitespace-pre-line text-[14px] leading-[1.55] text-white/70 wrap-anywhere"
          >
            {source}
          </span>
        </label>
        <textarea
          id={id}
          lang={localeInfo[chinese.locale].html}
          value={text}
          rows={1}
          maxLength={3000}
          placeholder={site || "Write the Chinese here"}
          aria-describedby={state === "ok" ? undefined : `${id}-note`}
          onChange={(event) =>
            chinese.change(
              source,
              breaks ? event.target.value : event.target.value.replace(/[\r\n]+/g, " "),
            )
          }
          onKeyDown={(event) => {
            // Enter also picks a word while typing Chinese; that one must go through.
            if (event.key === "Enter" && !breaks && !event.nativeEvent.isComposing) {
              event.preventDefault();
            }
          }}
          className={cn(
            adminTextarea,
            "field-sizing-content min-h-11",
            state !== "ok" && "border-[#ffc46b]/60 hover:border-[#ffc46b]",
          )}
        />
        {state === "ok" ? null : (
          <p
            id={`${id}-note`}
            className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12px] leading-[1.45] text-[#ffd595]"
          >
            {state === "missing" ? (
              "Needs Chinese. Visitors see the English until then."
            ) : (
              <>
                The English was changed. Correct this Chinese, or keep it if it still fits. Visitors
                see the English until then.
                <button
                  type="button"
                  disabled={!text.trim()}
                  onClick={() => chinese.change(source, text)}
                  className="rounded-md border border-[#ffc46b]/50 px-2.5 py-1 font-medium text-white transition-colors hover:border-[#ffc46b] hover:bg-[#ffc46b]/10"
                >
                  It still fits
                </button>
              </>
            )}
          </p>
        )}
      </div>
    </div>
  );
}

/** Several texts under one label, such as tags or the points of a list. */
export function ChineseList({
  label,
  items,
}: {
  label: string;
  items: { source: string; name: string }[];
}) {
  return (
    <div className="flex flex-col gap-4">
      <span data-zh-head className="text-[13px] font-medium text-mist">
        {label}
      </span>
      {items.map((item, index) => (
        <ChineseField key={index} source={item.source} name={item.name} />
      ))}
    </div>
  );
}

/** Shown on a folded card while a text inside it needs Chinese. The parent sets when. */
export function NeedsChinese({ className, children = "Needs Chinese" }: { className?: string; children?: ReactNode }) {
  return (
    <span
      className={cn(
        "shrink-0 items-center whitespace-nowrap rounded-full bg-[#ffc46b]/15 px-2.5 py-1 text-[12px] font-medium leading-none text-[#ffd595]",
        className,
      )}
    >
      {children}
    </span>
  );
}
