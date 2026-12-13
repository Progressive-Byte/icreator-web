import { ArrowDown, ArrowUpRight } from "lucide-react";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const signals = [
  { value: "Motion-first", label: "Interfaces that respond, not just render." },
  { value: "Typed end-to-end", label: "Shared contracts across app, API, and data." },
  { value: "Edge-ready", label: "Rendered fast, cached smartly, crawlable." },
];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-20%] size-[42rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute right-[-10%] bottom-[-20%] size-[32rem] rounded-full bg-fuchsia-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <Container className="flex min-h-[calc(100dvh-4.5rem)] flex-col justify-center gap-10 py-24">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/60 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-muted">
            <span className="size-1.5 rounded-full bg-accent" />
            Open for select projects
          </span>
        </Reveal>

        <div className="space-y-6">
          <Reveal delay={0.08}>
            <h1 className="max-w-4xl text-balance text-5xl font-semibold tracking-tight sm:text-7xl">
              Building <span className="text-accent">kinetic</span> digital products with quiet
              precision.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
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

        <Reveal delay={0.32} className="grid gap-6 border-t border-border/60 pt-8 sm:grid-cols-3">
          {signals.map((signal) => (
            <div key={signal.value}>
              <p className="text-lg font-semibold text-foreground">{signal.value}</p>
              <p className="mt-1 text-sm text-muted">{signal.label}</p>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
