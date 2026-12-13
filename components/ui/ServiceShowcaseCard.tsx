import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type ServiceTone = "blue" | "magenta" | "green" | "violet" | "orange" | "gold";

const glows: Record<ServiceTone, string> = {
  blue: "radial-gradient(72% 86% at 56% 40%, rgba(31,166,255,0.62) 0%, rgba(31,166,255,0.22) 42%, transparent 78%), radial-gradient(58% 70% at 34% 72%, rgba(38,157,135,0.34), transparent 76%)",
  magenta:
    "radial-gradient(68% 82% at 72% 44%, rgba(201,20,92,0.62) 0%, rgba(90,10,42,0.28) 48%, transparent 78%), radial-gradient(30% 46% at 82% 52%, rgba(255,198,217,0.24), transparent 72%)",
  green:
    "radial-gradient(70% 82% at 66% 40%, rgba(16,148,104,0.58) 0%, rgba(4,40,32,0.28) 48%, transparent 78%), radial-gradient(28% 34% at 54% 28%, rgba(157,255,218,0.24), transparent 72%)",
  violet:
    "radial-gradient(72% 84% at 34% 46%, rgba(122,60,255,0.6) 0%, rgba(36,16,92,0.3) 52%, transparent 80%), radial-gradient(28% 38% at 22% 34%, rgba(201,144,255,0.22), transparent 72%)",
  orange:
    "radial-gradient(82% 82% at 22% 78%, rgba(255,98,0,0.62) 0%, rgba(74,14,5,0.32) 54%, transparent 80%)",
  gold: "radial-gradient(78% 72% at 55% 80%, rgba(201,138,24,0.6) 0%, rgba(74,42,2,0.32) 54%, transparent 80%), radial-gradient(30% 34% at 62% 78%, rgba(255,199,89,0.24), transparent 72%)",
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
        "service-grain group relative h-[400px] overflow-hidden rounded-[14px] border border-white/[0.07] bg-[#05070C] sm:h-[440px] lg:sticky lg:h-[440px] lg:rounded-[14px] lg:top-[var(--card-top)] xl:h-[520px] xl:rounded-[16px]",
        index > 0 && "mt-6 lg:mt-10 xl:mt-[47px]",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-90 transition-opacity duration-500 group-hover:opacity-100"
        style={{ backgroundImage: glows[tone] }}
      />

      <h3 className="absolute left-6 top-6 z-10 max-w-[calc(100%-3rem)] text-[22px] font-normal leading-[1.1] tracking-[-0.02em] text-white sm:left-10 sm:top-9 sm:text-[30px] lg:text-[32px] xl:left-[47px] xl:top-[43px] xl:text-[38px]">
        {title}
      </h3>

      <div className="pointer-events-none absolute left-1/2 top-[64px] z-10 h-[220px] w-[220px] -translate-x-1/2 sm:h-[280px] sm:w-[280px] lg:top-[60px] lg:h-[320px] lg:w-[320px] xl:top-[71px] xl:h-[378px] xl:w-[378px]">
        <Image
          src={image}
          alt=""
          width={900}
          height={900}
          sizes="(min-width: 1280px) 378px, (min-width: 1024px) 320px, (min-width: 640px) 280px, 220px"
          className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
        />
      </div>

      <ul className="absolute inset-x-4 bottom-4 z-10 flex flex-wrap justify-end gap-2 sm:inset-x-8 sm:bottom-[18px] xl:inset-x-[35px] xl:bottom-[21px]">
        {chips.map((chip) => (
          <li
            key={chip}
            className="inline-flex h-7 items-center whitespace-nowrap rounded-full border border-white/20 px-3 text-[11px] font-medium leading-none text-white/85 sm:h-[29px] sm:px-3.5 sm:text-[13px] xl:h-[34px] xl:px-4 xl:text-[15px]"
          >
            {chip}
          </li>
        ))}
      </ul>
    </article>
  );
}
