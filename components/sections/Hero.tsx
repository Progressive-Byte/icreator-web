import { BorderBeam } from "@/components/ui/BorderBeam";
import { HeroGallery } from "@/components/sections/HeroGallery";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { EASE_APPEAR, EASE_OVERLAY } from "@/lib/motion";

// Tile order follows the Home hero in the Figma "Client" file.
const rowOne = [
  "perfume",
  "conference",
  "tablet",
  "model-launch",
  "serum",
  "sneaker",
  "monitor",
  "keynote",
  "camera",
  "arch",
];
const rowTwo = [
  "laptop",
  "keynote",
  "monitor",
  "book-ring",
  "red-book",
  "tech-fest",
  "dashboard",
  "conference",
  "bottle",
  "stationery",
];

export function Hero() {
  return (
    <section
      id="top"
      className="bg-hero-sweep relative isolate mx-auto mt-4 w-shell overflow-hidden rounded-[24px] sm:mt-7 lg:min-h-[993px]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(626.4px 347.55px at 50% 178.74px, rgba(27, 77, 125, 0.35), transparent 100%)",
        }}
      />

      <div className="pt-32 pb-7 sm:pt-40 lg:pt-[176px]">
        <div className="mx-auto flex max-w-[900px] flex-col items-center px-6 text-center">
          <Reveal
            trigger="mount"
            offset={-150}
            duration={0.4}
            ease={EASE_OVERLAY}
            className="relative inline-flex"
          >
            <span className="eyebrow-pill-gradient relative inline-flex h-6 w-[241px] items-center justify-center rounded-full border border-white/[0.16] bg-[#0B1A26] text-[10px] font-semibold uppercase tracking-[0.1em] text-mist shadow-[0_0_20px_-6px_rgba(1,156,254,0.45)]">
              <span className="relative z-10">
                Sci-tech brand growth partner
              </span>
              <BorderBeam duration={6} />
            </span>
          </Reveal>

          <TextReveal
            as="h1"
            trigger="mount"
            delay={0.15}
            // One character every ~48ms, so the line types itself in.
            stagger={0.048}
            maxDelay={3}
            segments={[
              { text: "Co-creating brand value" },
              { text: "", break: true },
              { text: "for long-term growth.", accent: true },
            ]}
            className="mt-9 max-w-[900px] text-balance text-[2.25rem] font-normal leading-none tracking-[-0.04em] text-white sm:text-[3rem] md:text-[3.625rem] lg:text-display"
          />

          <Reveal trigger="mount" offset={150} delay={0.35} ease={EASE_APPEAR}>
            <p className="mt-6 max-w-[700px] text-copy-lg font-light text-body">
              We help AI, large-model, Agent, SaaS and hard-tech teams turn
              complex technology into a brand people understand, trust and
              choose.
            </p>
          </Reveal>

          <Reveal trigger="mount" offset={150} delay={0.45} ease={EASE_APPEAR}>
            <a
              href="/contact"
              className="hero-cta mt-6 inline-flex h-[46px] w-[222px] items-center justify-center rounded-lg text-nav font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Book a free consultation
            </a>
          </Reveal>
        </div>

        <Reveal
          trigger="mount"
          offset={150}
          delay={0.55}
          ease={EASE_APPEAR}
          className="mt-16 space-y-2 sm:mt-24"
        >
          <HeroGallery images={rowOne} />
          <HeroGallery images={rowTwo} reverse />
        </Reveal>
      </div>
    </section>
  );
}
