import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type WhyComparisonCardProps = {
  tone: "light" | "dark";
  title: string;
  items: string[];
  className?: string;
};

export function WhyComparisonCard({ tone, title, items, className }: WhyComparisonCardProps) {
  const dark = tone === "dark";

  return (
    <article
      className={cn(
        "flex flex-col rounded-[20px] p-10",
        dark
          ? "bg-[linear-gradient(180deg,#081520_0%,#0F3358_100%)] text-white"
          : "bg-[#F3F6F9] text-ink",
        className,
      )}
    >
      <p
        className={cn(
          "text-[13px] font-medium uppercase tracking-[0.12em]",
          dark ? "text-body" : "text-ink-soft",
        )}
      >
        {title}
      </p>

      <ul className="mt-6 flex flex-1 flex-col">
        {items.map((item) => (
          <li
            key={item}
            className={cn(
              "flex flex-1 items-center gap-4 border-b py-4 last:border-b-0",
              dark ? "border-white/10" : "border-ink/10",
            )}
          >
            {dark ? (
              <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#0A8FE8]/15 text-[#0A8FE8]">
                <Check aria-hidden className="size-3" strokeWidth={2.5} />
              </span>
            ) : (
              <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#E62040]/10">
                <span className="size-1.5 rounded-full bg-[#E62040]" />
              </span>
            )}

            <p className={cn("text-[17px] leading-[1.5]", dark ? "text-mist/90" : "text-ink")}>
              {item}
            </p>
          </li>
        ))}
      </ul>
    </article>
  );
}
