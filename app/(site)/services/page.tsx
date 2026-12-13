import type { Metadata } from "next";
import { FaqSection } from "@/components/sections/services/FaqSection";
import { ServiceRow } from "@/components/sections/services/ServiceRow";
import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { SituationsSection } from "@/components/sections/services/SituationsSection";
import { TestimonialSection } from "@/components/sections/services/TestimonialSection";
import { WaysOfWorkingSection } from "@/components/sections/services/WaysOfWorkingSection";
import { services } from "@/lib/content/services";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Services",
  description:
    "Five service areas plus one custom co-creation stream for sci-tech brands: brand strategy, PR, event marketing, content systems and visual & motion.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />

      <section aria-label="Service areas" className="bg-white pt-24 pb-24 sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-32">
        <div className="mx-auto flex w-[85%] max-w-[1200px] flex-col gap-20 sm:gap-24 lg:gap-28">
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
      <TestimonialSection />
      <FaqSection />
    </>
  );
}
