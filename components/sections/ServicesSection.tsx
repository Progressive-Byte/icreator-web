import { getT } from "@/lib/i18n/server";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceShowcaseCard } from "@/components/ui/ServiceShowcaseCard";
import { TextReveal } from "@/components/ui/TextReveal";
import type { HomepageContent, ServiceEntry } from "@/types";
import { twoLine } from "./shared/primitives";

/** Tells visitors where the card leads. */
const hoverLabel = (href: string) =>
  href.startsWith("/services")
    ? "Explore services"
    : href.startsWith("/how-we-work")
      ? "See how we work"
      : "Learn more";

type ServicesSectionProps = { content: HomepageContent["services"]; services: ServiceEntry[] };

export async function ServicesSection({ content, services }: ServicesSectionProps) {
  const t = await getT();
  const cards = services.filter((service) => service.onHomepage);

  return (
    <section id="services" aria-label={t("Services")} className="relative isolate">
      <div className="bg-sweep mx-auto w-shell rounded-[24px] pt-20 pb-24 sm:pt-28 lg:pt-[132px] lg:pb-32">
        <div className="mx-auto flex max-w-[900px] flex-col items-center px-6 text-center">
          <Reveal offset={40}>
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-mist/70">
              {content.eyebrow}
            </p>
          </Reveal>

          <TextReveal
            as="h2"
            delay={0.1}
            stagger={0.012}
            segments={twoLine(content.heading, content.accent)}
            className="mt-3 max-w-[900px] text-balance text-[2.5rem] font-normal leading-[1.02] tracking-[-0.03em] text-white sm:text-[3.5rem] lg:text-[4.5rem]"
          />

          {content.paragraph ? (
            <Reveal offset={40} delay={0.15}>
              <p className="mt-4 max-w-[860px] text-[19px] font-light leading-[1.35] text-body">
                {content.paragraph}
              </p>
            </Reveal>
          ) : null}
        </div>

        <div className="mx-auto mt-8 w-full max-w-[1262px] px-4 sm:px-0 lg:mt-12 lg:px-10">
          {cards.map((service, index) => (
            <ServiceShowcaseCard
              key={service.id}
              title={service.title}
              image={service.art}
              cover={service.cover}
              chips={service.chips}
              tone={service.tone}
              index={index}
              href={service.homepageLink}
              hoverLabel={t(hoverLabel(service.homepageLink))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
