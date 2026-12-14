import { cn } from "@/lib/utils";
import type { MessageStatus } from "@/types";

const tones: Record<MessageStatus, string> = {
  new: "border-accent/35 bg-accent/15 text-accent",
  read: "border-white/15 bg-white/[0.06] text-mist",
  archived: "border-white/10 bg-white/[0.03] text-white/45",
};

export function StatusBadge({
  status,
  className,
}: {
  status: MessageStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em]",
        tones[status],
        className,
      )}
    >
      {status}
    </span>
  );
}

export function FeaturedBadge({ featured }: { featured: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em]",
        featured
          ? "border-star/40 bg-star/10 text-star"
          : "border-white/10 bg-white/[0.03] text-white/40",
      )}
    >
      {featured ? "Featured" : "Standard"}
    </span>
  );
}
