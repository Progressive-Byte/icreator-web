import { Reveal } from "@/components/ui/Reveal";
import { WhyComparisonCard } from "@/components/ui/WhyComparisonCard";
import type { HomepageContent } from "@/types";

/** The two comparison cards, with the same quiet fade-up as the other sections. */
export function WhyCards({ content }: { content: HomepageContent["why"] }) {
  return (
    <div className="mx-auto mt-12 grid w-full gap-6 px-6 sm:mt-14 lg:grid-cols-2 lg:px-[5.17%]">
      <Reveal offset={32} blur amount={0.2} duration={0.9} className="h-full">
        <WhyComparisonCard
          title={content.problemsTitle}
          items={content.problems}
          tone="light"
          className="h-full lg:min-h-[572px]"
        />
      </Reveal>
      <Reveal offset={32} blur delay={0.12} amount={0.2} duration={0.9} className="h-full">
        <WhyComparisonCard
          title={content.resultsTitle}
          items={content.results}
          tone="dark"
          className="h-full lg:min-h-[572px]"
        />
      </Reveal>
    </div>
  );
}
