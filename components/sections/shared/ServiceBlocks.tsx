import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "@/components/work/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { serviceSurfaces } from "@/components/ui/ServiceShowcaseCard";
import { services, type ServiceEntry } from "@/lib/content/services";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";
import { SectionIntro, twoLine } from "./primitives";

/** Dark tone card with the glass object, shared by service heroes, About and Pairs-well-with. */
export function ServiceVisual({
  service,
  artClassName,
  artStyle,
  className,
  children,
}: {
  service: ServiceEntry;
  artClassName?: string;
  artStyle?: CSSProperties;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[14px] border border-white/[0.07] bg-[#05070C]",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: serviceSurfaces[service.tone] }}
      />
      <Image
        src={service.art}
        alt=""
        width={1024}
        height={1024}
        sizes="(min-width: 1024px) 450px, 60vw"
        style={artStyle}
        className={cn(
          "float-soft pointer-events-none absolute object-contain mix-blend-screen transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none",
          artClassName,
        )}
      />
      {children}
    </div>
  );
}

export type PairNote = { id: string; description: string };

export function PairsWellWith({
  note,
  pairs,
  className,
}: {
  note: string;
  pairs: PairNote[];
  className?: string;
}) {
  const cards = pairs
    .map((pair) => ({ ...pair, service: services.find((item) => item.id === pair.id) }))
    .filter((pair): pair is PairNote & { service: ServiceEntry } => Boolean(pair.service));

  return (
    <section aria-label="Pairs well with" className={cn("bg-white", className)}>
      <div className="mx-auto flex w-[calc(100%-2rem)] flex-col gap-10 px-2 pb-24 sm:w-[97%] sm:px-8 lg:px-[max(72px,calc((100%_-_1250px)/2))] lg:pb-32">
        <Reveal offset={40}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-[2rem] font-normal leading-[1.1] tracking-[-0.015em] text-navy lg:text-card-title">
              Pairs well with
            </h2>
            <p className="text-copy-lg font-light text-ink-soft">{note}</p>
          </div>
        </Reveal>

        <ul className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ service, description }, index) => (
            <li key={service.id}>
              <Reveal offset={40} delay={0.05 * index}>
                <Link href={`/services/${service.id}`} className="group flex flex-col gap-4">
                  <ServiceVisual
                    service={service}
                    className="h-[220px] transition-transform duration-500 group-hover:-translate-y-1 motion-reduce:transition-none"
                    artClassName="left-1/2 top-1/2 size-[150px] -translate-x-1/2 -translate-y-1/2"
                  />
                  <div className="flex flex-col gap-2">
                    <div className="flex items-start gap-2.5">
                      <span className="text-[14px] font-medium leading-[1.45] text-[#0071d6]">
                        {service.index}
                      </span>
                      <span className="text-[22px] font-normal leading-[1.2] tracking-[-0.01em] text-navy transition-colors group-hover:text-[#0A8FE8]">
                        {service.title}
                        <span
                          aria-hidden
                          className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </span>
                    </div>
                    <p className="text-copy text-ink-soft">{description}</p>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type SelectedWorkProps = {
  title: [string, string];
  linkLabel: string;
  category: string;
  projects: Project[];
  limit?: number;
  className?: string;
};

/** Case cards from the backend, filtered by the service's work category. */
export function SelectedWork({
  title,
  linkLabel,
  category,
  projects,
  limit = 2,
  className,
}: SelectedWorkProps) {
  // Cases tagged with this service first, then other recent work to fill the row.
  const matching = projects.filter((project) => project.categories.includes(category));
  const others = projects.filter((project) => !project.categories.includes(category));
  const shown = [...matching, ...others].slice(0, limit);

  if (shown.length === 0) {
    return null;
  }

  return (
    <section aria-label="Selected work" className={cn("bg-white", className)}>
      <div className="mx-auto flex w-[calc(100%-2rem)] flex-col gap-12 px-2 py-24 sm:w-[97%] sm:px-8 lg:gap-14 lg:px-[max(72px,calc((100%_-_1250px)/2))] lg:py-32">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionIntro eyebrow="Selected work" title={twoLine(...title)} />
          <Reveal offset={30} delay={0.15}>
            <Link
              href={`/work?category=${encodeURIComponent(category)}`}
              className="group inline-flex items-center gap-2 whitespace-nowrap text-copy font-medium text-[#0071d6] transition-colors hover:text-navy"
            >
              {linkLabel}
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </Reveal>
        </div>

        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {shown.map((project, index) => (
            <li key={project.slug}>
              <Reveal offset={60} delay={0.06 * (index % 2)}>
                <ProjectCard project={project} aspectClassName="aspect-[4/3]" />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
