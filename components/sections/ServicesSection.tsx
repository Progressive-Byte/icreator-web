import { Reveal } from "@/components/ui/Reveal";
import { ServiceShowcaseCard, type ServiceTone } from "@/components/ui/ServiceShowcaseCard";
import { TextReveal } from "@/components/ui/TextReveal";

const services: Array<{
  title: string;
  image: string;
  chips: string[];
  tone: ServiceTone;
}> = [
  {
    title: "Brand strategy & narrative",
    image: "/images/services/brand-strategy.png",
    chips: ["Positioning", "Value proposition", "Messaging house", "Brand story"],
    tone: "blue",
  },
  {
    title: "PR & reputation",
    image: "/images/services/pr-reputation.png",
    chips: ["Media relations", "Expert viewpoints", "Interviews", "Risk preparation"],
    tone: "magenta",
  },
  {
    title: "Event marketing",
    image: "/images/services/event-marketing.png",
    chips: ["Launches", "Summits", "Roadshows", "Online events"],
    tone: "green",
  },
  {
    title: "Content system",
    image: "/images/services/content-system.png",
    chips: ["Content pillars", "Whitepapers", "Executive content", "Social"],
    tone: "violet",
  },
  {
    title: "Visual & motion",
    image: "/images/services/visual-motion.png",
    chips: ["VI", "Product demos", "Brand films", "Stage visuals"],
    tone: "orange",
  },
  {
    title: "Growth co-creation",
    image: "/images/services/growth-co-creation.png",
    chips: ["Diagnosis", "Module mix", "Pilot execution", "Stage reviews"],
    tone: "gold",
  },
];

export function ServicesSection() {
  return (
    <section id="services" aria-label="Services" className="relative isolate">
      <div className="mx-auto w-[calc(100%-2rem)] rounded-[24px] bg-[linear-gradient(180deg,#020C13_0%,#020C13_40%,#2973B5_100%)] pt-20 pb-24 sm:w-[97%] sm:pt-28 lg:pt-[132px] lg:pb-32">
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

        <div className="mx-auto mt-8 w-full max-w-[1000px] px-4 sm:px-0 lg:mt-12 xl:max-w-[1182px]">
          {services.map((service, index) => (
            <ServiceShowcaseCard key={service.title} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
