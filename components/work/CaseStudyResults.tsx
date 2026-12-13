import { Reveal } from "@/components/ui/Reveal";
import { CaseStudySection } from "@/components/work/CaseStudySection";
import type { Project } from "@/types";

type CaseStudyResultsProps = {
  project: Project;
  className?: string;
};

export function CaseStudyResults({ project, className }: CaseStudyResultsProps) {
  const { results } = project;

  return (
    <CaseStudySection
      eyebrow={results.eyebrow}
      title={results.title}
      description={results.description}
      className={className}
    >
      <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
        {results.metrics.map((metric, index) => (
          <Reveal key={metric.title} offset={30} delay={index * 0.06} amount={0.2}>
            <div className="border-t border-ink/10 pt-6">
              <p className="text-[1.75rem] leading-none tracking-[-0.02em] text-ink sm:text-[2rem] lg:text-[2.5rem]">
                {metric.title}
              </p>
              <p className="mt-2 text-[15px] leading-[1.4] text-ink-muted">{metric.caption}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </CaseStudySection>
  );
}
