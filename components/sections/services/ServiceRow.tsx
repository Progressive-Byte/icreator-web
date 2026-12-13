import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Chip } from "@/components/ui/Chip";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { Reveal } from "@/components/ui/Reveal";
import type { ServiceEntry } from "@/lib/content/services";
import { cn } from "@/lib/utils";
import { serviceGlows } from "./service-glow";

type ServiceRowProps = {
  service: ServiceEntry;
  total: number;
  reversed: boolean;
};

export function ServiceRow({ service, total, reversed }: ServiceRowProps) {
  return (
    <article
      id={service.id}
      className="grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16"
    >
      <MediaReveal className={cn("w-full", reversed && "lg:order-2")}>
        <div className="relative aspect-[13/10] overflow-hidden rounded-[18px] border border-white/[0.06] bg-[#05070C]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ backgroundImage: serviceGlows[service.tone] }}
          />
          <div className="absolute inset-0 flex items-center justify-center p-8 sm:p-10">
            <Image
              src={service.image}
              alt=""
              width={900}
              height={900}
              sizes="(min-width: 1024px) 560px, 90vw"
              className="h-full w-auto max-h-full object-contain transition-transform duration-700 ease-out hover:scale-[1.04] motion-reduce:transition-none"
            />
          </div>

          <div className="absolute bottom-4 left-4 flex items-center gap-2.5 rounded-[10px] border border-white/[0.08] bg-navy/70 px-2.5 py-2 backdrop-blur-md sm:bottom-5 sm:left-5">
            <Image
              src={service.recent.thumb}
              alt=""
              width={28}
              height={28}
              className="size-7 rounded-[4px] object-cover"
            />
            <div className="leading-tight">
              <p className="text-[10px] font-medium text-mist/60">Recent: {service.recent.project}</p>
              <p className="mt-0.5 text-[11px] font-semibold text-white">
                {service.recent.company}
              </p>
            </div>
          </div>
        </div>
      </MediaReveal>

      <Reveal
        offset={40}
        className={cn("max-w-[500px]", reversed && "lg:order-1 lg:justify-self-end")}
      >
        <p className="text-[11px] font-medium tracking-[0.16em] text-ink-muted">
          {service.index} / {String(total).padStart(2, "0")}
        </p>
        <h2 className="mt-2 text-balance text-[2rem] font-medium leading-[1.05] tracking-[-0.02em] text-ink sm:text-[2.5rem] lg:text-[2.75rem]">
          {service.title}
        </h2>
        <p className="mt-4 max-w-[430px] text-[15px] font-light leading-relaxed text-ink-muted">
          {service.description}
        </p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {service.chips.map((chip) => (
            <li key={chip}>
              <Chip>{chip}</Chip>
            </li>
          ))}
        </ul>
        <Link
          href={`#${service.id}`}
          className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0A8FE8] transition-colors hover:text-ink"
        >
          Explore {service.exploreLabel} <ArrowUpRight className="size-3.5" />
        </Link>
      </Reveal>
    </article>
  );
}
