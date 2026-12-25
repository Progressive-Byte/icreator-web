"use client";

import { useT } from "@/components/i18n/LocaleProvider";
import Image from "next/image";
import { Star } from "lucide-react";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { cn } from "@/lib/utils";
import type { HomepageReview } from "@/types";

type ReviewCardProps = {
  review: HomepageReview;
  /** Offsets the border light so neighbouring cards are not in step. */
  index?: number;
  className?: string;
};

export const reviewAvatarPalette: Array<[string, string]> = [
  ["#3A5E7E", "#9DB4C8"],
  ["#2E5A52", "#9DC8BC"],
  ["#5E4B3A", "#C8B49D"],
  ["#6E3A55", "#C89DB4"],
  ["#3A3E7E", "#A59DC8"],
  ["#4A4A4A", "#BDBDBD"],
  ["#1F4E6E", "#8FC1E0"],
  ["#5A3A7E", "#B49DC8"],
];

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

export function reviewInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function ReviewCard({ review, index = 0, className }: ReviewCardProps) {
  const t = useT();
  const { quote, name, role, rating, image } = review;
  const [from, to] = reviewAvatarPalette[index % reviewAvatarPalette.length];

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
        <div className="flex gap-[6px]" role="img" aria-label={t("{rating} out of 5 stars", { rating })}>
          {Array.from({ length: 5 }).map((_, star) => (
            <Star
              key={star}
              aria-hidden
              strokeWidth={0}
              className={cn(
                "size-[19px]",
                star < rating ? "fill-[#FFC83D] text-[#FFC83D]" : "fill-white/15 text-white/15",
              )}
            />
          ))}
        </div>

        <p className="whitespace-pre-line text-[16px] font-light leading-[1.4] text-[#b5bbbf] sm:text-[18px]">
          {quote}
        </p>
      </div>

      <div className="flex items-center gap-[18px]">
        {image?.src ? (
          <Image
            src={image.src}
            alt={image.alt || name}
            width={55}
            height={55}
            className="size-[55px] shrink-0 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden
            className="flex size-[55px] shrink-0 items-center justify-center rounded-full text-[15px] font-medium text-white/90"
            style={{ backgroundImage: `linear-gradient(135deg, ${from}, ${to})` }}
          >
            {reviewInitials(name)}
          </span>
        )}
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
