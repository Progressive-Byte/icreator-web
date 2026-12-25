import { T } from "@/components/i18n/LocaleProvider";
import { Labelled } from "@/components/i18n/Labelled";
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "@/components/i18n/LocaleLink";
import { ProjectCard } from "@/components/work/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { FigmaImage } from "@/components/ui/FigmaImage";
import { ServiceCover } from "@/components/ui/ServiceCover";
import { artBlend, serviceSurfaces } from "@/components/ui/service-surfaces";
import type { ServiceCase } from "@/lib/content/service-details";
import { cn } from "@/lib/utils";
import type { Project, ServiceEntry } from "@/types";
import { SectionIntro, twoLine } from "./primitives";

/**
 * A service's picture, shared by the services list, service heroes, About and Pairs-well-with:
 * its cover photo, or the dark tone card with the floating object.
 */
export function ServiceVisual({
  service,
  artClassName,
  artStyle,
  className,
  bordered = true,
  sizes = "(min-width: 1024px) 755px, 94vw",
  children,
}: {
  service: Pick<ServiceEntry, "tone" | "art" | "cover">;
  artClassName?: string;
  artStyle?: CSSProperties;
  className?: string;
  /** Optional hairline border (disabled on service detail pages). */
  bordered?: boolean;
  /** Rendered width of the cover photo. */
  sizes?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-[14px]",
        // A dark backing would show as a hairline around the corners of a light photo.
        service.cover ? "bg-[#dfe5ea]" : "bg-[#05070C]",
        bordered && "border border-white/[0.07]",
        className,
      )}
    >
      {service.cover ? (
        <ServiceCover cover={service.cover} tone={service.tone} sizes={sizes} />
      ) : (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ backgroundImage: serviceSurfaces[service.tone] }}
          />
          <span aria-hidden className="bg-card-noise pointer-events-none absolute inset-0" />
          {service.art ? (
            <Image
              src={service.art}
              alt=""
              width={1024}
              height={1024}
              sizes="(min-width: 1024px) 450px, 60vw"
              style={artStyle}
              className={cn(
                "float-soft pointer-events-none absolute object-contain transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none",
                artBlend(service.art),
                artClassName,
              )}
            />
          ) : null}
        </>
      )}
      {children}
    </div>
  );
}

export type PairNote = { id: string; description: string };

export function PairsWellWith({
  note,
  pairs,
  services,
  className,
}: {
  note: string;
  pairs: PairNote[];
  services: ServiceEntry[];
  className?: string;
}) {
  const cards = pairs
    .map((pair) => ({
      ...pair,
      service: services.find((item) => item.id === pair.id),
    }))
    .filter((pair): pair is PairNote & { service: ServiceEntry } =>
      Boolean(pair.service),
    );

  return (
    <Labelled label="Pairs well with" className={cn("bg-white", className)}>
      <div className="mx-auto flex w-shell flex-col gap-10 px-2 pb-24 sm:px-8 lg:px-[max(72px,calc((100%_-_1296px)/2))] lg:pb-32">
        <Reveal offset={40}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-[2rem] font-normal leading-[1.1] tracking-[-0.015em] text-navy lg:text-card-title">
              <T>Pairs well with</T>
            </h2>
            <p className="text-copy-lg font-light text-ink-soft">{note}</p>
          </div>
        </Reveal>

        <ul className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ service, description }, index) => (
            <li key={service.id}>
              <Reveal offset={40} delay={0.05 * index}>
                <Link
                  href={`/services/${service.id}`}
                  className="group flex flex-col gap-4"
                >
                  <ServiceVisual
                    service={service}
                    bordered={false}
                    sizes="(min-width: 1024px) 320px, (min-width: 640px) 48vw, 94vw"
                    className="h-[220px] transition-transform duration-500 group-hover:-translate-y-1 motion-reduce:transition-none"
                    artClassName={
                      service.tone === "green"
                        ? "left-1/2 top-[calc(50%-3.75px)] size-[187.5px] -translate-x-1/2 -translate-y-1/2"
                        : "left-1/2 top-1/2 size-[150px] -translate-x-1/2 -translate-y-1/2"
                    }
                  />
                  <div className="flex flex-col gap-2">
                    <div className="flex items-start gap-2.5">
                      <span className="text-[14px] font-medium leading-[1.45] text-[#0071d6]">
                        {service.index}
                      </span>
                      <span className="text-[22px] font-normal leading-[1.18] tracking-[-0.01em] text-navy transition-colors group-hover:text-[#0A8FE8]">
                        {service.shortTitle}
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
    </Labelled>
  );
}

type SelectedWorkProps = {
  title: [string, string];
  linkLabel: string;
  category: string;
  projects: Project[];
  /** Fixed case cards from the design; when given they replace the backend list. */
  cases?: ServiceCase[];
  limit?: number;
  className?: string;
};

/** Case card from the design: 4:3 image, company, title, two tags and the result line. */
function CaseCard({ item, href }: { item: ServiceCase; href: string }) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-5 focus-visible:outline-none"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] shadow-[0_20px_40px_-16px_rgba(3,13,20,0.12)] group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-[#0A8FE8]">
        <FigmaImage
          src={item.image}
          alt={item.alt}
          crop={item.crop}
          sizes="(min-width: 1024px) 608px, (min-width: 768px) 48vw, 94vw"
          className="transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-col gap-2.5">
        <p className="text-[14px] leading-[1.45] text-ink-muted">
          {item.company}
        </p>
        <h3 className="text-[24px] leading-[1.2] tracking-[-0.01em] text-navy transition-colors group-hover:text-[#0071d6] lg:text-[28px]">
          {item.title}
        </h3>
        <ul className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-navy/20 px-3 py-1.5 text-[13px] leading-none text-ink-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
        <p className="pt-1.5 text-copy font-medium text-[#0071d6]">
          {item.result}
        </p>
      </div>
    </Link>
  );
}

/** Case cards from the backend, filtered by the service's work category. */
export function SelectedWork({
  title,
  linkLabel,
  category,
  projects,
  cases,
  limit = 2,
  className,
}: SelectedWorkProps) {
  const workHref = `/work?category=${encodeURIComponent(category)}`;
  // A design case links to its case study when one with the same title is published.
  const caseHref = (item: ServiceCase) => {
    const match = projects.find((project) => project.title === item.title);
    return match ? `/work/${match.slug}` : workHref;
  };

  // Cases tagged with this service first, then other recent work to fill the row.
  const matching = projects.filter((project) =>
    project.categories.includes(category),
  );
  const others = projects.filter(
    (project) => !project.categories.includes(category),
  );
  const shown = [...matching, ...others].slice(0, limit);

  if (!cases?.length && shown.length === 0) {
    return null;
  }

  return (
    <Labelled label="Selected work" className={cn("bg-white", className)}>
      <div className="mx-auto flex w-shell flex-col gap-12 px-2 py-24 sm:px-8 lg:gap-14 lg:px-[max(72px,calc((100%_-_1296px)/2))] lg:py-32">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionIntro eyebrow={<T>Selected work</T>} title={twoLine(...title)} headingGapClassName="gap-5" />
          <Reveal offset={30} delay={0.15}>
            <Link
              href={workHref}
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
          {cases?.length
            ? cases.map((item, index) => (
                <li key={item.title}>
                  <Reveal offset={60} delay={0.06 * (index % 2)}>
                    <CaseCard item={item} href={caseHref(item)} />
                  </Reveal>
                </li>
              ))
            : shown.map((project, index) => (
                <li key={project.slug}>
                  <Reveal offset={60} delay={0.06 * (index % 2)}>
                    <ProjectCard
                      project={project}
                      aspectClassName="aspect-[4/3]"
                    />
                  </Reveal>
                </li>
              ))}
        </ul>
      </div>
    </Labelled>
  );
}
