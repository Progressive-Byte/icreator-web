"use client";

import { ChevronRight } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { NeedsChinese, useSiteText } from "./chinese";
import { RowActions } from "./RowActions";

export function CountHeader({ label, count, max }: { label: string; count: number; max: number }) {
  return (
    <span data-zh-head className="flex justify-between gap-3 text-[14px] font-medium text-white">
      {label}
      <span className="text-[12px] font-normal tabular-nums text-white/55">
        {count} of {max}
      </span>
    </span>
  );
}

/**
 * One item of a list, folded to its name (and picture) until opened. New, unnamed items start
 * open. Cards are keyed by position, so moving or removing one also moves the open state.
 */
export function ListCard({
  label,
  title,
  thumb,
  index,
  count,
  onMove,
  onRemove,
  children,
}: {
  /** Generic name, e.g. "Plan 2", used until the item has its own. */
  label: string;
  title?: string;
  thumb?: string;
  index: number;
  count: number;
  onMove: (to: number) => void;
  onRemove: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  const [startsOpen] = useState(!title?.trim());
  const t = useSiteText();
  const name = title?.trim() || label;

  const siblings = () =>
    Array.from(ref.current?.parentElement?.children ?? []).filter(
      (node): node is HTMLDetailsElement => node instanceof HTMLDetailsElement,
    );

  function handleMove(to: number) {
    const cards = siblings();
    const [here, there] = [cards[index], cards[to]];
    if (here && there) [here.open, there.open] = [there.open, here.open];
    onMove(to);
  }

  function handleRemove() {
    if (title?.trim() && !window.confirm(`Remove “${name}”?`)) return;
    const cards = siblings();
    for (let i = index; i < cards.length - 1; i += 1) cards[i].open = cards[i + 1].open;
    onRemove();
  }

  return (
    <details
      ref={ref}
      data-card
      open={startsOpen}
      className="group/card rounded-xl border border-white/[0.1] bg-white/[0.02] open:bg-white/[0.04]"
    >
      <summary data-zh-head className="flex min-h-13 cursor-pointer list-none items-center gap-3 rounded-xl py-2 pl-3 pr-2 transition-colors hover:bg-white/[0.04] [&::-webkit-details-marker]:hidden">
        <ChevronRight
          size={16}
          strokeWidth={2}
          className="shrink-0 text-white/55 transition-transform group-open/card:rotate-90"
        />
        {thumb ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumb}
            alt=""
            loading="lazy"
            className="h-9 w-12 shrink-0 rounded-md bg-white/[0.06] object-cover"
          />
        ) : null}
        <span className="truncate text-[14px] font-medium text-white">{t(name)}</span>
        <NeedsChinese className="ml-auto hidden group-has-[[data-zh-missing]]/card:inline-flex" />
        {/* Buttons inside a summary act on their own; they do not toggle the card. */}
        <span className="ml-auto shrink-0 empty:hidden">
          <RowActions index={index} count={count} onMove={handleMove} onRemove={handleRemove} name={name} />
        </span>
      </summary>
      <div className="flex flex-col gap-5 border-t border-white/[0.08] p-4">{children}</div>
    </details>
  );
}

/** Rarely needed settings, folded away. */
export function MoreOptions({ label = "Layout options", children }: { label?: string; children: ReactNode }) {
  return (
    <details className="group/more">
      <summary data-zh-head className="inline-flex cursor-pointer list-none items-center gap-1.5 text-[13px] font-medium text-white/60 hover:text-white [&::-webkit-details-marker]:hidden">
        <ChevronRight size={14} strokeWidth={2} className="transition-transform group-open/more:rotate-90" />
        {label}
        <NeedsChinese className="ml-1.5 hidden group-has-[[data-zh-missing]]/more:inline-flex" />
      </summary>
      <div className="mt-4 flex flex-col gap-5">{children}</div>
    </details>
  );
}
