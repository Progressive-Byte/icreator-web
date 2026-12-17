import { Star } from "lucide-react";
import type { ReactNode } from "react";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { cn } from "@/lib/utils";

export type Review = {
  /** Wrap the key phrases in <strong>: they render in white, the rest in muted grey. */
  quote: ReactNode;
  name: string;
  role: string;
  avatar: [string, string];
};

type ReviewCardProps = {
  review: Review;
  /** Offsets the border light so neighbouring cards are not in step. */
  index?: number;
  className?: string;
};

/** Thin blue line used on the top and bottom edge of each card. */
function Highlighter({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute left-1/2 h-px w-[170px] -translate-x-1/2 bg-[linear-gradient(90deg,rgba(1,156,254,0)_0%,#019cfe_50%,rgba(1,156,254,0)_100%)]",
        className,
      )}
    />
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function ReviewCard({ review, index = 0, className }: ReviewCardProps) {
  const { quote, name, role, avatar } = review;

  return (
    <article
      className={cn(
        "group relative flex w-full flex-col gap-8 rounded-[24px] border border-white/[0.07] transition-[border-color,box-shadow] duration-500 hover:border-white/[0.14] hover:shadow-[0_24px_60px_-30px_rgba(1,156,254,0.35)] bg-[linear-gradient(180deg,#0b141c_0%,#08161f_45%,#031b2c_100%)] p-9 sm:p-12",
        className,
      )}
    >
      <BorderBeam soft duration={10} delay={index * 2.7} />
      <Highlighter className="edge-drift top-[-1px]" />

      <div className="flex flex-col gap-6">
        <div className="flex gap-[6px]" role="img" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, star) => (
            <Star
              key={star}
              aria-hidden
              strokeWidth={0}
              className="size-[19px] fill-[#FFC83D] text-[#FFC83D]"
            />
          ))}
        </div>

        <p className="text-[16px] font-light leading-[1.4] text-[#b5bbbf] sm:text-[18px] [&_strong]:font-light [&_strong]:text-white">
          {quote}
        </p>
      </div>

      <div className="flex items-center gap-[18px]">
        <span
          aria-hidden
          className="flex size-[55px] shrink-0 items-center justify-center rounded-full text-[15px] font-medium text-white/90"
          style={{ backgroundImage: `linear-gradient(135deg, ${avatar[0]}, ${avatar[1]})` }}
        >
          {initials(name)}
        </span>
        <p className="text-[14px] font-medium leading-[1.4] text-white">
          {name}
          <br />
          <span className="font-light text-white/50">{role}</span>
        </p>
      </div>

      <Highlighter className="edge-drift-reverse bottom-[-1px]" />
    </article>
  );
}
