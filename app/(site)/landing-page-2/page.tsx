import { LandingTwoEnquiry, LandingTwoMoments } from "@/components/sections/landing/LandingTwo";
import { LandingTwoHero } from "@/components/sections/landing/LandingTwoHero";
import { createMetadata } from "@/lib/seo";

// Client preview page: reachable only by its URL. It is not linked from the site, not in the
// sitemap, and not indexed until the client signs it off.
export const metadata = createMetadata({
  title: "Your creative animation partner",
  description: "Make complex ideas clear. Make your brand stand out.",
  path: "/landing-page-2",
  noIndex: true,
});

export default function LandingPageTwo() {
  return (
    // The Figma frames are set in Inter, like the other designed pages.
    <div className="font-inter">
      <LandingTwoHero />
      <LandingTwoEnquiry />
      <LandingTwoMoments />
    </div>
  );
}
