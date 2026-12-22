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
import { getAboutContent, getServiceEntries } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "iCreator is a strategic growth partner for sci-tech brands: one project lead and a fixed team across strategy, PR, events, content and visuals.",
  path: "/about",
});

export default async function AboutPage() {
  const [content, services] = await Promise.all([getAboutContent(), getServiceEntries()]);

  return (
    <div>
      <AboutHero content={content.hero} />
      <WhoWeAreSection content={content.whoWeAre} />
      <BeliefsSection />
      <ServiceAreasSection services={services} />
      <TeamSection content={content.team} />
      <OfficesSection className="mt-0" />
      <WhoWeServe
        title={["From one-person AI companies", "to hard-tech teams."]}
        showSegments={false}
        ctaLabel="Start a conversation"
        variant="about"
      />
    </div>
  );
}
