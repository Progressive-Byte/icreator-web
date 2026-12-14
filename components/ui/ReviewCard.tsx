import { Star } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Review = {
  quote: ReactNode;
  name: string;
  role: string;
  avatar: [string, string];
};

type ReviewCardProps = {
  review: Review;
  className?: string;
};

export function ReviewCard({ review, className }: ReviewCardProps) {
  const { quote, name, role, avatar } = review;

  return (
    <article
      style={{
        backgroundImage:
          "radial-gradient(58% 62% at 12% 100%, rgba(31,91,255,0.35) 0%, transparent 72%), radial-gradient(64% 58% at 0% 0%, rgba(18,12,106,0.55) 0%, transparent 74%)",
      }}
      className={cn(
        "glow-edge group flex flex-col overflow-hidden rounded-[14px] border border-white/[0.07] bg-[#05070C] p-[30px] transition-[transform,border-color] duration-500 hover:-translate-y-0.5 hover:border-white/[0.14] motion-reduce:transition-none lg:min-h-[237px] xl:aspect-[380/237]",
        className,
      )}
    >
      <div className="flex gap-1" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            aria-hidden
            strokeWidth={0}
            className="size-3.5 fill-[#FFC83D] text-[#FFC83D]"
          />
        ))}
      </div>

      <p className="mt-4 text-[15px] leading-[1.5] text-body [&_strong]:font-semibold [&_strong]:text-white">
        {quote}
      </p>

      <div className="mt-auto flex items-center gap-3 pt-4">
        <span
          aria-hidden
          className="size-9 shrink-0 rounded-full"
          style={{
            backgroundImage: `linear-gradient(135deg, ${avatar[0]}, ${avatar[1]})`,
          }}
        />
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-white">{name}</p>
          <p className="truncate text-[12px] text-body/80">{role}</p>
        </div>
      </div>
    </article>
  );
}
