import type { Metadata } from "next";
import {
  AboutHero,
  BeliefsSection,
  ServiceAreasSection,
  TeamSection,
  WhoWeAreSection,
} from "@/components/sections/about/AboutSections";
import { OfficesSection } from "@/components/sections/contact/OfficesSection";
import { WhoWeServe } from "@/components/sections/shared/WhoWeServe";
import { getAboutContent, getClientLogos, getServiceEntries } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "iCreator is a strategic growth partner for sci-tech brands: one project lead and a fixed team across strategy, PR, events, content and visuals.",
  path: "/about",
});

export default async function AboutPage() {
  const [content, services, logos] = await Promise.all([
    getAboutContent(),
    getServiceEntries(),
    getClientLogos(),
  ]);

  return (
    <div>
      <AboutHero content={content.hero} />
      <WhoWeAreSection content={content.whoWeAre} />
      {content.beliefs.items.length > 0 ? <BeliefsSection content={content.beliefs} /> : null}
      <ServiceAreasSection content={content.serviceAreas} services={services} />
      {content.team.members.length > 0 ? <TeamSection content={content.team} /> : null}
      {content.offices.items.length > 0 ? (
        <OfficesSection content={content.offices} className="mt-0" />
      ) : null}
      <WhoWeServe
        title={[content.partners.heading, content.partners.accent]}
        logos={logos}
        ctaLabel={content.partners.buttonLabel}
        ctaHref={content.partners.buttonHref}
        variant="about"
      />
    </div>
  );
}
