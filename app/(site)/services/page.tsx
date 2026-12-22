import type { Metadata } from "next";
import { FaqSection } from "@/components/sections/services/FaqSection";
import { ServiceRow } from "@/components/sections/services/ServiceRow";
import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { SituationsSection } from "@/components/sections/services/SituationsSection";
import { TestimonialPanel } from "@/components/sections/shared/PanelSections";
import { WaysOfWorkingSection } from "@/components/sections/services/WaysOfWorkingSection";
import { getServiceEntries } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Services",
  description:
    "Five service areas plus one custom co-creation stream for sci-tech brands: brand strategy, PR, event marketing, content systems and visual & motion.",
  path: "/services",
});

export default async function ServicesPage() {
  const services = await getServiceEntries();

  return (
    <>
      <div>
        <ServicesHero services={services} />

        <section
          aria-label="Service areas"
          className="bg-white pt-24 pb-24 sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-32"
        >
          <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-20 px-5 sm:gap-24 sm:px-6 lg:gap-[120px]">
            {services.map((service, index) => (
              <ServiceRow
                key={service.id}
                service={service}
                total={services.length}
                reversed={index % 2 === 1}
              />
            ))}
          </div>
        </section>

        <SituationsSection />
        <WaysOfWorkingSection />
        <TestimonialPanel
          quote={{
            lead: "We started with one launch and stayed for the long run. They plan, write, design and run our events,",
            highlight: "and keep the story consistent.",
            name: "Mandy Chan",
            role: "Head of Brand · AI hardware company",
          }}
        />
        <FaqSection />
      </div>
    </>
  );
}
