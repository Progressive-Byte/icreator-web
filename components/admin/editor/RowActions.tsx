"use client";

import { ArrowDown, ArrowUp, X } from "lucide-react";
import { useChineseMode } from "@/components/admin/editor/chinese";
import { cn } from "@/lib/utils";

export function RowActions({
  index,
  count,
  onMove,
  onRemove,
  name,
}: {
  index: number;
  count: number;
  onMove: (to: number) => void;
  onRemove: () => void;
  /** Names the item for screen readers. */
  name?: string;
}) {
  // The order is shared by both languages and set in English.
  if (useChineseMode()) return null;

  const suffix = name ? ` ${name}` : "";
  const button =
    "rounded-md p-1.5 text-white/60 transition-colors hover:bg-white/[0.06] hover:text-white disabled:pointer-events-none disabled:opacity-25";
  return (
    <div className="flex shrink-0 items-center">
      <button type="button" className={button} disabled={index === 0} onClick={() => onMove(index - 1)} aria-label={`Move up${suffix}`} title="Move up">
        <ArrowUp size={14} strokeWidth={1.75} />
      </button>
      <button type="button" className={button} disabled={index === count - 1} onClick={() => onMove(index + 1)} aria-label={`Move down${suffix}`} title="Move down">
        <ArrowDown size={14} strokeWidth={1.75} />
      </button>
      <button type="button" className={cn(button, "hover:text-[#ff8a8a]")} onClick={onRemove} aria-label={`Remove${suffix}`} title="Remove">
        <X size={14} strokeWidth={2} />
      </button>
    </div>
  );
}
