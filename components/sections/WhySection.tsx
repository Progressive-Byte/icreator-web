import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { WhyComparisonCard } from "@/components/ui/WhyComparisonCard";

const obstacles = [
  "The product has real value, but the story, audiences and key messages are not aligned.",
  "Launches, fundraising and releases pile up, with no ongoing plan or content in reserve.",
  "PR, events, content and design sit with different vendors, so the message drifts.",
  "When a project ends, little of it becomes reusable brand equity.",
  "The team is small and is not ready to build a full marketing department.",
];

const outcomes = [
  "One positioning, one set of key messages and one external story.",
  "Content and communication built around your key business moments.",
  "One cross-functional team, with far fewer repeated briefings.",
  "Staged delivery and reviews that turn the work into reusable brand assets.",
];

export function WhySection() {
  return (
    <section id="about" aria-label="Why iCreator" className="relative isolate bg-white">
      <div className="mx-auto w-[calc(100%-2rem)] pt-20 pb-24 sm:w-[97%] sm:pt-24 lg:pt-[120px] lg:pb-[128px]">
        <div className="mx-auto flex max-w-[1000px] flex-col items-center px-6 text-center">
          <Reveal offset={40}>
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-ink-muted">
              Why iCreator
            </p>
          </Reveal>

          <TextReveal
            as="h2"
            delay={0.1}
            stagger={0.012}
            segments={[
              { text: "Great technology deserves" },
              { text: "", break: true },
              { text: "a story people trust.", accent: true },
            ]}
            accentClassName="italic text-[#0A8FE8]"
            className="mt-2 text-balance text-[2.5rem] font-normal leading-[1.0] tracking-[-0.03em] text-ink sm:text-[3.5rem] lg:text-[4.5rem]"
          />
        </div>

        <div className="mx-auto mt-12 grid w-full gap-6 px-6 sm:mt-14 lg:grid-cols-2 lg:px-[5.17%]">
          <Reveal amount={0.2} className="h-full">
            <WhyComparisonCard title="What usually gets in the way" items={obstacles} tone="light" className="lg:min-h-[572px]" />
          </Reveal>
          <Reveal delay={0.1} amount={0.2} className="h-full">
            <WhyComparisonCard title="What changes" items={outcomes} tone="dark" className="lg:min-h-[572px]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
