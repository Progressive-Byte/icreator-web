import { BlogSection } from "@/components/sections/blog/BlogSection";
import { Hero } from "@/components/sections/Hero";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { BookConsultSection } from "@/components/sections/shared/BookConsultSection";
import { WhoWeServe } from "@/components/sections/shared/WhoWeServe";
import { WhySection } from "@/components/sections/WhySection";
import { WorkSection } from "@/components/sections/WorkSection";
import { toServiceOptions } from "@/lib/content/services-content";
import { getClientLogos, getHomepageContent, getPostCards, getServiceEntries } from "@/lib/data";
import { createLocalizedMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = () =>
  createLocalizedMetadata({ path: "/" });

export default async function HomePage() {
  const [homepage, services, logos, posts] = await Promise.all([
    getHomepageContent(),
    getServiceEntries(),
    getClientLogos(),
    getPostCards(3),
  ]);

  return (
    <>
      <Hero content={homepage.hero} />

      <WorkSection content={homepage.video} />

      <ServicesSection content={homepage.services} services={services} />

      {/* Partner logos, then client testimonials. */}
      <WhoWeServe
        title={[homepage.partners.heading, homepage.partners.accent]}
        tags={homepage.partners.tags}
        logos={logos}
        ctaLabel={homepage.partners.buttonLabel}
        ctaHref={homepage.partners.buttonHref}
      />

      <ReviewsSection content={homepage.reviews} />

      <WhySection content={homepage.why} />

      {posts.length > 0 ? <BlogSection content={homepage.blog} posts={posts} /> : null}

      {/* The footer mask (and its room below lg) comes from the site layout. */}
      <BookConsultSection
        eyebrow={homepage.consult.eyebrow}
        title={[homepage.consult.heading, homepage.consult.accent]}
        copy={homepage.consult.paragraph}
        submitLabel={homepage.consult.buttonLabel}
        serviceOptions={toServiceOptions(services)}
        className="pb-6"
      />
    </>
  );
}
