import { BorderBeam } from "@/components/ui/BorderBeam";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import type { TextSegment } from "@/lib/split-text";
import type { ShowcasesContent } from "@/types";

const stats = [
  { value: "6", label: "case categories" },
  { value: "5+1", label: "service areas" },
  { value: "Verified", label: "every figure sourced and approved" },
];

export function WorkHero({ content }: { content: ShowcasesContent }) {
  const segments: TextSegment[] = [{ text: content.heading }];

  if (content.accent.trim()) {
    segments.push({ text: "", break: true }, { text: content.accent, accent: true });
  }

  return (
    <section className="relative isolate mx-auto mt-4 w-shell overflow-hidden rounded-[24px] bg-hero-sweep sm:mt-7">

      <div className="mx-auto flex max-w-[900px] flex-col items-center px-6 pt-40 pb-16 text-center sm:pt-44 lg:pt-[172px] lg:pb-20">
        <Reveal offset={60} trigger="mount">
          <span className="relative inline-flex">
            <span className="eyebrow-pill-gradient relative inline-flex min-h-6 min-w-[130px] items-center justify-center rounded-full border border-white/[0.16] bg-[#0B1A26] px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-mist shadow-[0_0_20px_-6px_rgba(1,156,254,0.45)]">
              <span className="relative z-10">{content.eyebrow}</span>
              <BorderBeam duration={6} />
            </span>
          </span>
        </Reveal>

        <TextReveal
          as="h1"
          trigger="mount"
          delay={0.15}
          stagger={0.012}
          segments={segments}
          className="mt-8 text-balance text-[2.75rem] font-normal leading-[0.98] tracking-[-0.035em] text-white sm:text-[3.5rem] lg:text-[4.5rem]"
        />

        <Reveal offset={60} delay={0.3} trigger="mount">
          <p className="mt-6 max-w-[760px] text-balance text-[16px] font-light leading-[1.5] text-body sm:text-[18px]">
            {content.paragraph}
          </p>
        </Reveal>

        <Reveal offset={40} delay={0.4} trigger="mount" className="mt-12 w-full">
          <dl className="flex flex-wrap items-start justify-center gap-x-16 gap-y-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-[1.75rem] leading-none tracking-[-0.02em] text-white">
                  {stat.value}
                </dd>
                <dd className="mt-2 text-[12px] leading-[1.3] text-[#dce3ea]">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
