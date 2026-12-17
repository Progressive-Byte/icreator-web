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
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "iCreator is a strategic growth partner for sci-tech brands: one project lead and a fixed team across strategy, PR, events, content and visuals.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="font-inter">
      <AboutHero />
      <WhoWeAreSection />
      <BeliefsSection />
      <ServiceAreasSection />
      <TeamSection />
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
