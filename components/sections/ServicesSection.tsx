import { Reveal } from "@/components/ui/Reveal";
import { ServiceShowcaseCard } from "@/components/ui/ServiceShowcaseCard";
import { TextReveal } from "@/components/ui/TextReveal";
import type { ServiceEntry } from "@/types";

export function ServicesSection({ services }: { services: ServiceEntry[] }) {
  // Content system keeps its own page but has no card on the homepage.
  const cards = services.filter((service) => service.id !== "content-system");

  return (
    <section id="services" aria-label="Services" className="relative isolate">
      <div className="bg-sweep mx-auto w-shell rounded-[24px] pt-20 pb-24 sm:pt-28 lg:pt-[132px] lg:pb-32">
        <div className="mx-auto flex max-w-[900px] flex-col items-center px-6 text-center">
          <Reveal offset={40}>
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-mist/70">
              Services
            </p>
          </Reveal>

          <TextReveal
            as="h2"
            delay={0.1}
            stagger={0.012}
            segments={[
              { text: "Everything your brand needs," },
              { text: "", break: true },
              { text: "under one roof.", accent: true },
            ]}
            className="mt-3 max-w-[900px] text-balance text-[2.5rem] font-normal leading-[1.02] tracking-[-0.03em] text-white sm:text-[3.5rem] lg:text-[4.5rem]"
          />

          <Reveal offset={40} delay={0.15}>
            <p className="mt-4 max-w-[860px] text-[19px] font-light leading-[1.35] text-body">
              Five service areas plus custom growth co-creation. Start with one, or combine them
              into one plan.
            </p>
          </Reveal>
        </div>

        <div className="mx-auto mt-8 w-full max-w-[1262px] px-4 sm:px-0 lg:mt-12 lg:px-10">
          {cards.map((service, index) => (
            <ServiceShowcaseCard
              key={service.id}
              title={service.title}
              image={service.art}
              chips={service.chips}
              tone={service.tone}
              index={index}
              // Co-creation is the custom plan, so it leads to how we work instead of contact.
              {...(service.id === "growth-co-creation" && {
                href: "/how-we-work",
                hoverLabel: "See how we work",
              })}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
