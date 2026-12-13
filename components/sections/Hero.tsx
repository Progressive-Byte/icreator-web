import { BorderBeam } from "@/components/ui/BorderBeam";
import { HeroGallery } from "@/components/sections/HeroGallery";
import { buttonStyles } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";

const rowOne = ["01", "02", "03", "04", "05", "06", "07", "08", "09"];
const rowTwo = ["06", "07", "08", "09", "10", "01", "02", "03"];

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate mx-auto mt-4 w-[97%] overflow-hidden rounded-[24px] bg-navy sm:mt-7 lg:min-h-[993px]"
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
          <Reveal offset={80} trigger="mount">
            <span className="relative inline-flex">
              <span className="eyebrow-pill-gradient relative inline-flex h-6 w-[241px] items-center justify-center rounded-full border border-white/[0.16] bg-[#0B1A26] text-[10px] font-semibold uppercase tracking-[0.1em] text-mist shadow-[0_0_20px_-6px_rgba(1,156,254,0.45)]">
                <span className="relative z-10">Sci-tech brand growth partner</span>
                <BorderBeam duration={6} />
              </span>
            </span>
          </Reveal>

          <TextReveal
            as="h1"
            trigger="mount"
            delay={0.2}
            stagger={0.012}
            segments={[
              { text: "Co-creating brand value" },
              { text: "", break: true },
              { text: "for long-term growth.", accent: true },
            ]}
            className="mt-9 max-w-[900px] text-balance text-[2.25rem] font-normal leading-none tracking-[-0.04em] text-white sm:text-[3rem] md:text-[3.625rem] lg:text-display"
          />

          <Reveal offset={80} delay={0.35} trigger="mount">
            <p className="mt-6 max-w-[700px] text-copy-lg font-light text-body">
              We help AI, large-model, Agent, SaaS and hard-tech teams turn complex technology
              into a brand people understand, trust and choose.
            </p>
          </Reveal>

          <Reveal offset={80} delay={0.5} trigger="mount" className="mt-6">
            <a
              href="/contact"
              className={buttonStyles({
                variant: "cta",
                size: "lg",
                className: "h-[46px] w-[222px] px-0",
              })}
            >
              Book a free consultation
            </a>
          </Reveal>
        </div>

        <div className="mt-16 space-y-2 sm:mt-24">
          <HeroGallery images={rowOne} />
          <HeroGallery images={rowTwo} reverse />
        </div>
      </div>
    </section>
  );
}
