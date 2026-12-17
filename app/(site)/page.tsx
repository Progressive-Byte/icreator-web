import Image from "next/image";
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

      {/* Extra room below lg so the mask fits between the CTA and the footer wordmark. */}
      <WhoWeServe ctaLabel="Book a free consultation" className="pb-24 sm:pb-28 lg:pb-0" />

      <div
        aria-hidden
        className="pointer-events-none relative z-20 h-0"
      >
        <div className="absolute bottom-[-96px] left-1/2 -translate-x-1/2 lg:bottom-[-256px]">
          <Image
            src="/images/mask.png"
            alt=""
            width={247}
            height={266}
            className="block h-auto w-[150px] opacity-[0.72] sm:w-[190px] lg:w-[246.5px]"
          />
        </div>
      </div>
    </>
  );
}
