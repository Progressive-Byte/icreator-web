import { Reveal } from "@/components/ui/Reveal";
import { WhyComparisonCard } from "@/components/ui/WhyComparisonCard";

type WhyCardsProps = {
  obstacles: string[];
  outcomes: string[];
};

/** The two comparison cards, with the same quiet fade-up as the other sections. */
export function WhyCards({ obstacles, outcomes }: WhyCardsProps) {
  return (
    <div className="mx-auto mt-12 grid w-full gap-6 px-6 sm:mt-14 lg:grid-cols-2 lg:px-[5.17%]">
      <Reveal offset={32} blur amount={0.2} duration={0.9} className="h-full">
        <WhyComparisonCard
          title="What usually gets in the way"
          items={obstacles}
          tone="light"
          className="h-full lg:min-h-[572px]"
        />
      </Reveal>
      <Reveal offset={32} blur delay={0.12} amount={0.2} duration={0.9} className="h-full">
        <WhyComparisonCard
          title="What changes"
          items={outcomes}
          tone="dark"
          className="h-full lg:min-h-[572px]"
        />
      </Reveal>
    </div>
  );
}
