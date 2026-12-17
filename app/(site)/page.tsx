import { Hero } from "@/components/sections/Hero";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhoWeServe } from "@/components/sections/shared/WhoWeServe";
import { WhySection } from "@/components/sections/WhySection";
import { WorkSection } from "@/components/sections/WorkSection";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({ path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />

      <WorkSection />

      <ReviewsSection />

      <WhySection />

      <ServicesSection />

      {/* The footer mask (and its room below lg) comes from the site layout. */}
      <WhoWeServe ctaLabel="Book a free consultation" />
    </>
  );
}
