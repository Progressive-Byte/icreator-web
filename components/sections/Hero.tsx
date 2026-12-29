import { BorderBeam } from "@/components/ui/BorderBeam";
import { HeroGallery } from "@/components/sections/HeroGallery";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { EASE_APPEAR, EASE_OVERLAY } from "@/lib/motion";
import type { TextSegment } from "@/lib/split-text";
import type { HomepageContent } from "@/types";

export function Hero({ content }: { content: HomepageContent["hero"] }) {
  const segments: TextSegment[] = [{ text: content.heading }];

  if (content.accent.trim()) {
    segments.push({ text: "", break: true }, { text: content.accent, accent: true });
  }

  const hasGallery = content.gallery.rowOne.length > 0 || content.gallery.rowTwo.length > 0;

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
            <span className="eyebrow-pill-gradient relative inline-flex min-h-8 min-w-[241px] max-w-full items-center justify-center rounded-full border border-white/[0.16] bg-[#0B1A26] px-5 py-1.5 text-[12px] font-semibold uppercase sm:text-[14px] tracking-[0.1em] text-mist shadow-[0_0_20px_-6px_rgba(1,156,254,0.45)]">
              <span className="relative z-10">{content.eyebrow}</span>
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
            segments={segments}
            className="mt-9 max-w-[900px] text-balance text-[2.25rem] font-normal leading-none tracking-[-0.04em] text-white sm:text-[3rem] md:text-[3.625rem] lg:text-display"
          />

          <Reveal trigger="mount" offset={150} delay={0.35} ease={EASE_APPEAR}>
            <p className="mt-6 max-w-[700px] text-copy-lg font-light text-body">
              {content.paragraph}
            </p>
          </Reveal>

          <Reveal trigger="mount" offset={150} delay={0.45} ease={EASE_APPEAR}>
            <a
              href={content.buttonHref}
              className="hero-cta mt-6 inline-flex h-[46px] w-[222px] items-center justify-center rounded-lg text-nav font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {content.buttonLabel}
            </a>
          </Reveal>
        </div>

        {hasGallery ? (
          <Reveal
            trigger="mount"
            offset={150}
            delay={0.55}
            ease={EASE_APPEAR}
            className="mt-16 space-y-2 sm:mt-24"
          >
            {content.gallery.rowOne.length > 0 ? (
              <HeroGallery images={content.gallery.rowOne} />
            ) : null}
            {content.gallery.rowTwo.length > 0 ? (
              <HeroGallery images={content.gallery.rowTwo} reverse />
            ) : null}
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
