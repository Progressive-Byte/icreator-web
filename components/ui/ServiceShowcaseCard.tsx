import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type ServiceTone = "blue" | "magenta" | "green" | "violet" | "orange" | "gold";

const surfaces: Record<ServiceTone, string> = {
  blue:
    "radial-gradient(42% 55% at 2% 0%, rgba(18,12,106,0.6) 0%, transparent 72%), radial-gradient(46% 62% at 12% 100%, rgba(31,91,255,0.55) 0%, transparent 70%), linear-gradient(90deg, #19C8FF 0%, #1F5BFF 16%, rgba(42,31,214,0.5) 42%, rgba(42,31,214,0) 68%)",
  magenta:
    "radial-gradient(42% 55% at 2% 0%, rgba(74,6,40,0.6) 0%, transparent 72%), radial-gradient(46% 62% at 12% 100%, rgba(232,33,111,0.55) 0%, transparent 70%), linear-gradient(90deg, #FF8A6B 0%, #E8216F 16%, rgba(138,11,69,0.5) 42%, rgba(138,11,69,0) 68%)",
  green:
    "radial-gradient(42% 55% at 2% 0%, rgba(3,64,74,0.6) 0%, transparent 72%), radial-gradient(46% 62% at 12% 100%, rgba(31,211,176,0.55) 0%, transparent 70%), linear-gradient(90deg, #C8FF6A 0%, #1FD3B0 16%, rgba(6,96,110,0.5) 42%, rgba(6,96,110,0) 68%)",
  violet:
    "radial-gradient(42% 55% at 2% 0%, rgba(34,8,122,0.6) 0%, transparent 72%), radial-gradient(46% 62% at 12% 100%, rgba(122,53,255,0.55) 0%, transparent 70%), linear-gradient(90deg, #E07BFF 0%, #7A35FF 16%, rgba(58,15,168,0.5) 42%, rgba(58,15,168,0) 68%)",
  orange:
    "radial-gradient(42% 55% at 2% 0%, rgba(122,18,6,0.6) 0%, transparent 72%), radial-gradient(46% 62% at 12% 100%, rgba(255,106,26,0.55) 0%, transparent 70%), linear-gradient(90deg, #FFD23A 0%, #FF6A1A 16%, rgba(179,23,10,0.5) 42%, rgba(179,23,10,0) 68%)",
  gold:
    "radial-gradient(42% 55% at 2% 0%, rgba(122,50,0,0.6) 0%, transparent 72%), radial-gradient(46% 62% at 12% 100%, rgba(255,176,26,0.55) 0%, transparent 70%), linear-gradient(90deg, #FFF27A 0%, #FFB01A 16%, rgba(138,67,0,0.5) 42%, rgba(138,67,0,0) 68%)",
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
        "service-grain group relative isolate overflow-hidden rounded-[14px] bg-[#05070C] lg:sticky lg:top-[var(--card-top)] lg:h-[440px]",
        index > 0 && "mt-6 lg:mt-10 xl:mt-[47px]",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: surfaces[tone] }}
      />

      <div className="relative grid gap-7 p-6 sm:p-9 lg:h-full lg:grid-cols-[minmax(0,1fr)_450px] lg:gap-10 lg:py-0 lg:pl-10 lg:pr-[50px]">
        <div className="max-w-[460px] lg:self-start lg:pt-10">
          <h3 className="text-[26px] font-normal leading-[1.08] tracking-[-0.02em] text-white sm:text-[30px] lg:text-[32px]">
            {title}
          </h3>
        </div>

        <div className="flex flex-col items-center gap-4 lg:h-full lg:items-stretch lg:justify-between lg:pb-6">
          <div className="relative size-[220px] sm:size-[280px] lg:mt-3 lg:size-[360px] lg:self-start">
            <Image
              src={image}
              alt=""
              width={900}
              height={900}
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 280px, 220px"
              className="h-full w-full object-contain mix-blend-screen transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
            />
          </div>

          <ul className="flex max-w-full flex-wrap justify-center gap-1.5 lg:self-end lg:justify-end">
            {chips.map((chip) => (
              <li
                key={chip}
                className="inline-flex h-7 items-center whitespace-nowrap rounded-full border border-white/[0.85] bg-[#020C13]/40 px-3 text-[11px] font-medium leading-none text-white sm:h-[29px] sm:text-[12px]"
              >
                {chip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
