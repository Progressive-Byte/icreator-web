import {
  LandingOneContact,
  LandingOneHero,
  LandingOneMoments,
} from "@/components/sections/landing/LandingOne";
import { createMetadata } from "@/lib/seo";

// Client preview page: reachable only by its URL. It is not linked from the site, not in the
// sitemap, and not indexed until the client signs it off.
export const metadata = createMetadata({
  title: "Your dedicated external brand team",
  description:
    "High-end visual design from a creative team that understands marketing, PR and market needs.",
  path: "/landing-page-1",
  noIndex: true,
});

export default function LandingPageOne() {
  return (
    // The Figma frames are set in Inter, like the other designed pages.
    <div className="font-inter">
      <LandingOneHero />
      <LandingOneContact />
      {/* The footer mask (and its room below lg) comes from the site layout. */}
      <LandingOneMoments />
    </div>
  );
}
