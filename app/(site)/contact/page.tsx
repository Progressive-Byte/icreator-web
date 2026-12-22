import type { Metadata } from "next";
import { ContactFaq } from "@/components/sections/contact/ContactFaq";
import { ContactHero } from "@/components/sections/contact/ContactHero";
import { OfficesSection } from "@/components/sections/contact/OfficesSection";
import { toServiceOptions } from "@/lib/content/services-content";
import { getServiceEntries } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description:
    "Tell us your goals, timing and budget range. A project lead replies within one working day. Offices in Hong Kong and Shenzhen.",
  path: "/contact",
});

export default async function ContactPage() {
  const services = await getServiceEntries();
  const serviceOptions = toServiceOptions(services);

  return (
    <>
      <ContactHero serviceOptions={serviceOptions} />
      <OfficesSection />
      <ContactFaq />
    </>
  );
}
