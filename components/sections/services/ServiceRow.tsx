import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Tag } from "@/components/sections/shared/primitives";
import { ServiceVisual } from "@/components/sections/shared/ServiceBlocks";
import { FigmaImage } from "@/components/ui/FigmaImage";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { Reveal } from "@/components/ui/Reveal";
import type { ServiceEntry, ServiceTone } from "@/lib/content/services";
import { cn } from "@/lib/utils";

/** Main colour of each card's artwork (as "r g b"), used for the hover border and glow. */
const toneRgb: Record<ServiceTone, string> = {
  blue: "31 91 255",
  magenta: "232 33 111",
  green: "31 211 176",
  violet: "122 53 255",
  orange: "255 106 26",
  gold: "255 176 26",
};

type ServiceRowProps = {
  service: ServiceEntry;
  total: number;
  reversed: boolean;
};

/**
 * One service on /services. The whole row is a single link to the service page;
 * hover only zooms the visual slightly and nudges the arrow, so the click target reads clearly.
 */
export function ServiceRow({ service, total, reversed }: ServiceRowProps) {
  const isEvent = service.tone === "green";
  const artWidth = isEvent ? 450 : 360;
  const artStyle: CSSProperties = {
    width: `${((artWidth / 660) * 100).toFixed(3)}%`,
    left: `${(((isEvent ? 285 : 330) / 660) * 100).toFixed(3)}%`,
    top: `${(((isEvent ? -41 : 22) / 460) * 100).toFixed(3)}%`,
  };

  return (
    <article id={service.id} className="scroll-mt-32">
      <Link
        href={`/services/${service.id}`}
        aria-label={`Explore ${service.exploreLabel}`}
        style={{ "--tone": toneRgb[service.tone] } as CSSProperties}
        className={cn(
          "group grid items-center gap-8 rounded-[24px] outline-none sm:gap-10 lg:gap-14 xl:gap-[96px]",
          // Negative margin offsets the padding so the row stays aligned with the page grid.
          "-m-3 ring-1 ring-transparent p-3 sm:-m-4 sm:p-4 lg:-m-5 lg:p-5",
          "transition-[box-shadow,filter] duration-500 ease-out motion-reduce:transition-none",
          "hover:ring-[rgb(var(--tone)/0.3)] hover:shadow-[0_24px_60px_-28px_rgb(var(--tone)/0.5)]",
          "focus-visible:ring-[rgb(var(--tone)/0.6)] focus-visible:shadow-[0_24px_60px_-28px_rgb(var(--tone)/0.5)]",
          reversed
            ? "lg:grid-cols-[minmax(0,540fr)_minmax(0,660fr)]"
            : "lg:grid-cols-[minmax(0,660fr)_minmax(0,540fr)]",
        )}
      >
        <MediaReveal className={cn("w-full", reversed && "lg:order-2")}>
          {service.cardImage ? (
            <div className="relative aspect-[33/23] w-full overflow-hidden rounded-[14px] bg-[#05070C]">
              <Image
                src={service.cardImage}
                alt=""
                fill
                quality={90}
                sizes="(min-width: 1024px) 755px, 94vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
              />
            </div>
          ) : (
            <ServiceVisual
              service={service}
              bordered={false}
              className="aspect-[33/23] w-full"
              artStyle={artStyle}
              artClassName=""
            >
              {service.recent.thumb ? (
                <div className="absolute bottom-3 left-3 flex items-center gap-3 rounded-[14px] border border-white/[0.12] bg-[#020c13]/60 p-1.5 pr-4 shadow-[0_16px_32px_-8px_rgba(0,0,0,0.3)] backdrop-blur-[24px] sm:bottom-[22px] sm:left-6 sm:p-2 sm:pr-[18px]">
                  <div className="relative size-11 shrink-0 overflow-hidden rounded-[8px] sm:size-14">
                    <FigmaImage
                      src={service.recent.thumb}
                      alt=""
                      crop={service.recent.thumbCrop}
                      sizes="56px"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-[11px] leading-[1.4] text-[#b5bbbf] sm:text-[12px]">
                      Recent · {service.recent.project}
                    </p>
                    <p className="text-[13px] font-medium leading-[1.45] text-white sm:text-[14px]">
                      {service.recent.company}
                    </p>
                  </div>
                </div>
              ) : null}
            </ServiceVisual>
          )}
        </MediaReveal>

        <Reveal
          offset={40}
          className={cn("flex max-w-[540px] flex-col gap-6", reversed && "lg:order-1")}
        >
          <p className="text-[12px] font-medium leading-none tracking-[0.16em] text-[#6b7378]">
            {service.index} / {String(total).padStart(2, "0")}
          </p>
          <h2 className="text-balance text-[2.25rem] font-normal leading-[1.05] tracking-[-0.025em] text-navy sm:text-[2.75rem] lg:text-[3.25rem]">
            {service.title}
          </h2>
          <p className="text-[16px] font-light leading-[1.4] text-[#4d555b] sm:text-[18px]">
            {service.description}
          </p>
          <ul className="flex flex-wrap gap-2">
            {service.chips.map((chip) => (
              <li key={chip}>
                <Tag className="text-[#6b7378]">{chip}</Tag>
              </li>
            ))}
          </ul>
          <span className="inline-flex items-center gap-2 pt-2 text-[16px] font-medium leading-[1.5] text-[#0071d6]">
            Explore {service.exploreLabel}
            <span
              aria-hidden
              className="transition-transform duration-300 ease-out group-hover:translate-x-1.5 motion-reduce:transition-none"
            >
              →
            </span>
          </span>
        </Reveal>
      </Link>
    </article>
  );
}
