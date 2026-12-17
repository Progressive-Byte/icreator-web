import { Reveal } from "@/components/ui/Reveal";
import { CaseStudyHeader } from "@/components/work/CaseStudySection";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

type CaseStudyResultsProps = {
  project: Project;
  className?: string;
};

export function CaseStudyResults({ project, className }: CaseStudyResultsProps) {
  const { results } = project;

  return (
    <section className={cn("mx-auto w-full max-w-[1296px] px-6", className)}>
      <div className="flex flex-col gap-14 lg:gap-[56px]">
        <CaseStudyHeader
          eyebrow={results.eyebrow}
          title={results.title}
          description={results.description}
        />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {results.metrics.map((metric, index) => (
            <Reveal key={metric.title} offset={30} delay={index * 0.06} amount={0.2}>
              <div className="flex flex-col gap-1.5 border-t border-ink/[0.12] pt-6">
                <p className="text-[2rem] font-light leading-none tracking-[-0.025em] text-ink sm:text-[3rem] lg:text-[3.5rem]">
                  {metric.title}
                </p>
                <p className="text-[16px] leading-[1.5] text-[#4d555b]">{metric.caption}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
