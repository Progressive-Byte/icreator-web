import { ArrowDown, ArrowUpRight } from "lucide-react";
import { AccentText } from "@/components/ui/AccentText";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

const signals = [
  { value: "Motion-first", label: "Interfaces that respond, not just render." },
  { value: "Typed end-to-end", label: "Shared contracts across app, API, and data." },
  { value: "Edge-ready", label: "Rendered fast, cached smartly, crawlable." },
];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-navy">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-panel-a opacity-40" />
        <div className="absolute left-1/2 top-[-25%] size-[44rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute right-[-12%] bottom-[-25%] size-[34rem] rounded-full bg-accent-soft/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(1,162,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(1,162,255,0.07)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <Container className="flex min-h-[calc(100dvh-var(--header-height))] flex-col justify-center gap-10 py-24">
        <Reveal>
          <Eyebrow glow tone="dark">Open for select projects</Eyebrow>
        </Reveal>

        <div className="space-y-6">
          <Reveal delay={0.08}>
            <h1 className="max-w-4xl text-balance text-[3.25rem] font-medium leading-[1.02] tracking-[-0.04em] text-white sm:text-display">
              Building <AccentText>kinetic</AccentText> digital products with quiet precision.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="max-w-2xl text-copy-lg font-light text-body sm:text-xl">
              I&apos;m a full-stack developer and motion-obsessed designer crafting fast,
              accessible experiences with Next.js, Node, and MongoDB.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.24} className="flex flex-wrap items-center gap-3">
          <a href="#contact" className={buttonStyles({ variant: "primary", size: "lg" })}>
            Start a project <ArrowUpRight className="size-4" />
          </a>
          <a href="#about" className={buttonStyles({ variant: "ghost", size: "lg" })}>
            Explore the studio <ArrowDown className="size-4" />
          </a>
        </Reveal>

        <Reveal delay={0.32} className="grid gap-6 border-t border-line-dark pt-8 sm:grid-cols-3">
          {signals.map((signal) => (
            <div key={signal.value}>
              <p className="text-nav font-medium text-mist">{signal.value}</p>
              <p className="mt-1 text-copy text-body">{signal.label}</p>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
