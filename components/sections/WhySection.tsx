import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { WhyCards } from "@/components/sections/WhyCards";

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
    <section id="about" aria-label="Why iCreator" className="relative isolate overflow-x-clip bg-white">
      <div className="mx-auto w-shell pt-20 pb-24 sm:pt-24 lg:pt-[120px] lg:pb-[128px]">
        <div className="mx-auto flex max-w-[1000px] flex-col items-center px-6 text-center">
          <Reveal offset={40}>
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-ink-muted">
              Why <span className="normal-case">i</span>Creator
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

        <WhyCards obstacles={obstacles} outcomes={outcomes} />
      </div>
    </section>
  );
}
