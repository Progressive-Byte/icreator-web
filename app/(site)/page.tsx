import { ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { createMetadata, siteConfig } from "@/lib/seo";

export const metadata = createMetadata({ path: "/" });

const disciplines = [
  {
    title: "Full-stack engineering",
    description:
      "Typed front to back, from Next.js route groups to Express services and MongoDB data models that scale with content.",
    meta: "Next.js · TypeScript · Node",
  },
  {
    title: "Motion & interaction",
    description:
      "Scroll choreography, staged reveals, and micro-interactions built with Motion, GSAP, and Lenis — tuned for 60fps.",
    meta: "Motion · GSAP · Lenis",
  },
  {
    title: "Product craft",
    description:
      "Accessible semantics, performance budgets, and resilient content modeling so the site stays fast as it grows.",
    meta: "A11y · SEO · Performance",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section id="about" className="border-t border-border/60 py-24 sm:py-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.3em] text-muted">About</p>
              <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                Design-led engineering for the modern web.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="space-y-6 text-lg leading-relaxed text-muted">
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
                className="inline-flex items-center gap-2 text-foreground transition-colors hover:text-accent"
              >
                Start a conversation <ArrowUpRight className="size-4" />
              </a>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-3">
            {disciplines.map((item, index) => (
              <Reveal
                key={item.title}
                delay={0.05 * index}
                className="rounded-3xl border border-border/70 bg-surface/60 p-6"
              >
                <Sparkles className="size-5 text-accent" />
                <h3 className="mt-4 text-lg font-medium">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                <p className="mt-6 font-mono text-xs text-muted">{item.meta}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="contact" className="border-t border-border/60 py-24 sm:py-32">
        <Container className="flex flex-col items-start gap-8">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-muted">Contact</p>
            <h2 className="mt-4 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              Let&apos;s build something kinetic.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              Have a product, portfolio, or platform in mind? I take on a small number of
              engagements each season.
            </p>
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
