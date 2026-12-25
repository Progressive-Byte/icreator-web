import { LandingTwoEnquiry, LandingTwoMoments } from "@/components/sections/landing/LandingTwo";
import { LandingTwoHero } from "@/components/sections/landing/LandingTwoHero";
import { createLocalizedMetadata } from "@/lib/i18n/metadata";

// Client preview page: reachable only by its URL. It is not linked from the site, not in the
// sitemap, and not indexed until the client signs it off.
export const generateMetadata = () =>
  createLocalizedMetadata({
  title: "Your creative animation partner",
  description: "Make complex ideas clear. Make your brand stand out.",
  path: "/landing-page-2",
  noIndex: true,
});

export default function LandingPageTwo() {
  return (
    <div>
      <LandingTwoHero />
      <LandingTwoEnquiry />
      <LandingTwoMoments />
    </div>
  );
}
