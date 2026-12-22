import { Hero } from "@/components/sections/Hero";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhoWeServe } from "@/components/sections/shared/WhoWeServe";
import { WhySection } from "@/components/sections/WhySection";
import { WorkSection } from "@/components/sections/WorkSection";
import { getHomepageContent, getServiceEntries } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({ path: "/" });

export default async function HomePage() {
  const [homepage, services] = await Promise.all([
    getHomepageContent(),
    getServiceEntries(),
  ]);

  return (
    <>
      <Hero content={homepage.hero} />

      <WorkSection content={homepage.video} />

      <ReviewsSection reviews={homepage.reviews.items} />

      <WhySection />

      <ServicesSection services={services} />

      {/* The footer mask (and its room below lg) comes from the site layout. */}
      <WhoWeServe ctaLabel="Book a free consultation" />
    </>
  );
}
