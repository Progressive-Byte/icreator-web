"use client";

import { useCallback, useRef, useSyncExternalStore, type RefObject } from "react";
import { buttonStyles } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { Chinese, EditorLanguage } from "./useChinese";

const languages: Array<{ id: EditorLanguage; label: string; lang?: string }> = [
  { id: "en", label: "English" },
  { id: "zh-hant", label: "繁體", lang: "zh-Hant" },
  { id: "zh-hans", label: "简体", lang: "zh-Hans" },
];

/** Switches every box of the page between its English and its Chinese. */
export function LanguageSwitch({ chinese }: { chinese: Chinese }) {
  return (
    <div
      role="group"
      aria-label="Language to edit"
      className="flex rounded-lg border border-white/[0.16] p-0.5"
    >
      {languages.map(({ id, label, lang }) => {
        const active = chinese.language === id;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={active}
            onClick={() => chinese.show(id)}
            className={cn(
              "flex h-[34px] items-center gap-2 rounded-md px-3.5 text-[13px] font-medium transition-colors",
              active ? "bg-white text-navy" : "text-white/70 hover:text-white",
            )}
          >
            <span lang={lang}>{label}</span>
            {id !== "en" && chinese.missing[id] > 0 ? (
              <span
                title={needText(chinese.missing[id])}
                className="min-w-5 rounded-full bg-[#ffc46b] px-1.5 py-0.5 text-center text-[11px] font-semibold leading-[1.25] tabular-nums text-navy"
              >
                <span aria-hidden>{chinese.missing[id]}</span>
                <span className="sr-only">{needText(chinese.missing[id])}</span>
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

const needText = (count: number) =>
  count === 1 ? "1 text needs Chinese" : `${count} texts need Chinese`;

/** Stays in the bar at the top: how many texts are left, and the way to the next one. */
export function NextGap({
  chinese,
  fields,
  onShowField,
}: {
  chinese: Chinese;
  fields: RefObject<HTMLElement | null>;
  onShowField: (field: HTMLElement) => void;
}) {
  const last = useRef<Element | null>(null);

  function showNext() {
    // A text used in several places is written once, so only its first box counts.
    const seen = new Set<string | undefined>();
    const open = Array.from(
      fields.current?.querySelectorAll<HTMLElement>("[data-zh-missing]") ?? [],
    ).filter(({ dataset }) => !seen.has(dataset.zhMissing) && seen.add(dataset.zhMissing));
    const next =
      open.find(
        (field) =>
          last.current &&
          last.current.compareDocumentPosition(field) & Node.DOCUMENT_POSITION_FOLLOWING,
      ) ?? open[0];
    const box = next?.querySelector("textarea");
    if (!box) return;
    last.current = next;
    onShowField(box);
  }

  const count = chinese.missing[chinese.locale];
  if (count === 0) {
    return <span className="text-[#8fe3bb]">Every text has Chinese</span>;
  }
  return (
    <span className="flex items-center gap-2 text-[#ffd595]">
      {needText(count)}
      <button type="button" onClick={showNext} className="font-medium text-accent hover:text-white">
        Show the next one
      </button>
    </span>
  );
}

/** Above the fields while the Chinese is shown: what to do here, or why nothing shows yet. */
export function ChineseIntro({ chinese }: { chinese: Chinese }) {
  if (chinese.failed) {
    return (
      <div role="alert" className="mb-4 text-[14px] text-[#ffb0b0]">
        <p>The Chinese texts could not be loaded.</p>
        <button
          type="button"
          onClick={chinese.reload}
          className={buttonStyles({ variant: "secondary", size: "md", className: "mt-3 h-9 px-4 text-[13px]" })}
        >
          Try again
        </button>
      </div>
    );
  }
  if (!chinese.ready) {
    return <p className="py-10 text-[14px] text-white/60">Loading the Chinese…</p>;
  }

  return (
    <p className="mb-4 rounded-xl border border-white/[0.1] px-4 py-3 text-[13px] leading-[1.5] text-white/70">
      Write the Chinese below each English text. Pictures, links and order are the same in both
      languages; change them in English.
    </p>
  );
}

/** How many different texts need Chinese in each tab, read from the fields on the page. */
export function useMissingBySection(fields: RefObject<HTMLElement | null>, active: boolean) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!active || !fields.current) return () => {};
      const observer = new MutationObserver(onChange);
      observer.observe(fields.current, {
        subtree: true,
        childList: true,
        attributeFilter: ["data-zh-missing"],
      });
      return () => observer.disconnect();
    },
    [fields, active],
  );

  const read = () => {
    if (!active || !fields.current) return "";
    const texts = new Map<string, Set<string>>();
    for (const field of fields.current.querySelectorAll<HTMLElement>("[data-zh-missing]")) {
      const id = field.closest<HTMLElement>("[data-section]")?.dataset.section;
      if (!id) continue;
      if (!texts.has(id)) texts.set(id, new Set());
      texts.get(id)!.add(field.dataset.zhMissing ?? "");
    }
    return [...texts].map(([id, keys]) => `${id}:${keys.size}`).join("|");
  };

  const counts = useSyncExternalStore(subscribe, read, () => "");
  return new Map(
    counts
      .split("|")
      .filter(Boolean)
      .map((part) => {
        const at = part.lastIndexOf(":");
        return [part.slice(0, at), Number(part.slice(at + 1))] as const;
      }),
  );
}
