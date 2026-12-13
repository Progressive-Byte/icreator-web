import { ArrowUpRight, Mail } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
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

      <section id="about" className="section-space border-t border-line">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <SectionHeading
                eyebrow="About"
                title={
                  <>
                    Design-led engineering for the <AccentText>modern web.</AccentText>
                  </>
                }
              />
            </Reveal>
            <Reveal delay={0.1} className="space-y-6 text-copy-lg font-light text-ink-muted">
              <p>
                I build digital products where craft is visible in the details: the easing on a
                reveal, the weight of a type ramp, the bytes it takes to load. Every layer — from
                the animation timeline to the database query — is treated as part of the interface.
              </p>
              <p>
                This portfolio itself runs on Next.js and a dedicated Express API backed by
                MongoDB, wired together with shared types so content stays consistent everywhere.
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 text-ink-soft transition-colors hover:text-accent"
              >
                Start a conversation <ArrowUpRight className="size-4" />
              </a>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-3">
            {disciplines.map((item, index) => (
              <Reveal key={item.title} delay={0.05 * index}>
                <ServiceCard {...item} className="h-full" />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="contact" className="section-space border-t border-line-dark bg-navy">
        <Container className="flex flex-col items-start gap-8">
          <Reveal className="w-full">
            <SectionHeading
              eyebrow="Contact"
              tone="dark"
              title={
                <>
                  Let&apos;s build something <AccentText>kinetic.</AccentText>
                </>
              }
              description="Have a product, portfolio, or platform in mind? I take on a small number of engagements each season."
            />
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className={buttonStyles({ variant: "primary", size: "lg" })}
            >
              <Mail className="size-4" /> {siteConfig.email}
            </a>
            <a href="#about" className={buttonStyles({ variant: "secondary", size: "lg" })}>
              More about my process
            </a>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
