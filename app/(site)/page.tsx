import { Hero } from "@/components/sections/Hero";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { BookConsultSection } from "@/components/sections/shared/BookConsultSection";
import { WhoWeServe } from "@/components/sections/shared/WhoWeServe";
import { WhySection } from "@/components/sections/WhySection";
import { WorkSection } from "@/components/sections/WorkSection";
import { toServiceOptions } from "@/lib/content/services-content";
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

      <ServicesSection services={services} />

      {/* Partner logos, then client testimonials. */}
      <WhoWeServe ctaLabel="Book a free consultation" />

      <ReviewsSection reviews={homepage.reviews.items} />

      <WhySection />

      {/* The footer mask (and its room below lg) comes from the site layout. */}
      <BookConsultSection
        title={["Tell us what", "you're building."]}
        copy="Share your goals, timing and budget range. A project lead replies within one working day."
        serviceOptions={toServiceOptions(services)}
        className="pb-6"
      />
    </>
  );
}
