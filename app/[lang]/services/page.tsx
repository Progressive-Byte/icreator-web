import { getT } from "@/lib/i18n/server";
import { FaqSection } from "@/components/sections/services/FaqSection";
import { ServiceRow } from "@/components/sections/services/ServiceRow";
import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { SituationsSection } from "@/components/sections/services/SituationsSection";
import { TestimonialPanel } from "@/components/sections/shared/PanelSections";
import { WaysOfWorkingSection } from "@/components/sections/services/WaysOfWorkingSection";
import { getServiceEntries, getServicesPageContent } from "@/lib/data";
import { createLocalizedMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = () =>
  createLocalizedMetadata({
  title: "Services",
  description:
    "Five service areas plus one custom co-creation stream for sci-tech brands: brand strategy, PR, event marketing, content systems and visual & motion.",
  path: "/services",
});

export default async function ServicesPage() {
  const t = await getT();
  const [services, content] = await Promise.all([getServiceEntries(), getServicesPageContent()]);
  const hasSituations = content.situations.items.length > 0;

  return (
    <>
      <div>
        <ServicesHero
          content={content.hero}
          services={services}
          linksToSituations={hasSituations}
        />

        <section
          aria-label={t("Service areas")}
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

        {hasSituations ? <SituationsSection content={content.situations} /> : null}
        {content.ways.items.length > 0 ? <WaysOfWorkingSection content={content.ways} /> : null}
        <TestimonialPanel quote={content.quote} />
        {content.faq.items.length > 0 ? <FaqSection content={content.faq} /> : null}
      </div>
    </>
  );
}
