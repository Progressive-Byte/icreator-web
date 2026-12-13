import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type ServiceTone = "blue" | "magenta" | "green" | "violet" | "orange" | "gold";

const glows: Record<ServiceTone, string> = {
  blue: "radial-gradient(55% 65% at 56% 38%, rgba(31,166,255,0.52) 0%, rgba(31,166,255,0.14) 48%, transparent 74%), radial-gradient(40% 55% at 68% 62%, rgba(38,157,135,0.28), transparent 72%)",
  magenta:
    "radial-gradient(55% 65% at 68% 40%, rgba(201,20,92,0.55) 0%, rgba(90,10,42,0.22) 55%, transparent 76%), radial-gradient(28% 40% at 80% 50%, rgba(255,198,217,0.22), transparent 70%)",
  green:
    "radial-gradient(55% 65% at 62% 38%, rgba(16,138,98,0.5) 0%, rgba(4,40,32,0.25) 55%, transparent 76%), radial-gradient(24% 30% at 55% 28%, rgba(157,255,218,0.22), transparent 70%)",
  violet:
    "radial-gradient(60% 70% at 52% 42%, rgba(122,60,255,0.5) 0%, rgba(36,16,92,0.25) 58%, transparent 78%), radial-gradient(25% 35% at 72% 50%, rgba(201,144,255,0.2), transparent 70%)",
  orange:
    "radial-gradient(65% 70% at 30% 66%, rgba(255,98,0,0.5) 0%, rgba(74,14,5,0.3) 58%, transparent 78%)",
  gold: "radial-gradient(60% 60% at 50% 70%, rgba(201,138,24,0.5) 0%, rgba(74,42,2,0.3) 58%, transparent 78%), radial-gradient(24% 28% at 62% 70%, rgba(255,199,89,0.2), transparent 70%)",
};

type ServiceShowcaseCardProps = {
  title: string;
  image: string;
  chips: string[];
  tone: ServiceTone;
  index: number;
  className?: string;
};

export function ServiceShowcaseCard({
  title,
  image,
  chips,
  tone,
  index,
  className,
}: ServiceShowcaseCardProps) {
  return (
    <article
      style={
        {
          "--card-top": `calc(var(--header-height) + 2.5rem + ${index * 24}px)`,
          zIndex: index + 1,
        } as CSSProperties
      }
      className={cn(
        "group relative h-[400px] overflow-hidden rounded-[14px] border border-white/[0.07] bg-[#05070C] sm:h-[440px] lg:sticky lg:top-[var(--card-top)]",
        index > 0 && "mt-6 lg:mt-10",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-90 transition-opacity duration-500 group-hover:opacity-100"
        style={{ backgroundImage: glows[tone] }}
      />

      <h3 className="absolute left-6 top-6 z-10 max-w-[calc(100%-3rem)] text-[22px] font-normal leading-[1.1] tracking-[-0.02em] text-white sm:left-10 sm:top-9 sm:text-[30px] lg:text-[36px]">
        {title}
      </h3>

      <div className="pointer-events-none absolute left-1/2 top-[64px] z-10 h-[220px] w-[220px] -translate-x-1/2 sm:h-[280px] sm:w-[280px] lg:top-[60px] lg:h-[320px] lg:w-[320px]">
        <Image
          src={image}
          alt=""
          width={900}
          height={900}
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 280px, 220px"
          className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
        />
      </div>

      <ul className="absolute inset-x-4 bottom-4 z-10 flex flex-wrap justify-end gap-2 sm:inset-x-8 sm:bottom-[18px]">
        {chips.map((chip) => (
          <li
            key={chip}
            className="inline-flex h-7 items-center whitespace-nowrap rounded-full border border-white/20 px-3 text-[11px] font-medium leading-none text-white/85 sm:h-[29px] sm:px-3.5 sm:text-[13px]"
          >
            {chip}
          </li>
        ))}
      </ul>
    </article>
  );
}
