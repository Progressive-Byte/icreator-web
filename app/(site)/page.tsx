import { ArrowUpRight, Mail } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { AccentText } from "@/components/ui/AccentText";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard, type ServiceGlow } from "@/components/ui/ServiceCard";
import { createMetadata, siteConfig } from "@/lib/seo";

export const metadata = createMetadata({ path: "/" });

const disciplines: Array<{
  title: string;
  description: string;
  meta: string;
  glow: ServiceGlow;
}> = [
  {
    title: "Full-stack engineering",
    description:
      "Typed front to back, from Next.js route groups to Express services and MongoDB data models that scale with content.",
    meta: "Next.js · TypeScript · Node",
    glow: "blue",
  },
  {
    title: "Motion & interaction",
    description:
      "Scroll choreography, staged reveals, and micro-interactions built with Motion, GSAP, and Lenis — tuned for 60fps.",
    meta: "Motion · GSAP · Lenis",
    glow: "violet",
  },
  {
    title: "Product craft",
    description:
      "Accessible semantics, performance budgets, and resilient content modeling so the site stays fast as it grows.",
    meta: "A11y · SEO · Performance",
    glow: "aqua",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <WorkSection />

      <ServicesSection />


      
    </>
  );
}
