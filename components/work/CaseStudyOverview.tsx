import { Reveal } from "@/components/ui/Reveal";
import type { Project } from "@/types";

type CaseStudyOverviewProps = {
  project: Project;
};

export function CaseStudyOverview({ project }: CaseStudyOverviewProps) {
  return (
    <div className="mx-auto grid w-full max-w-[1298px] items-start gap-x-[72px] gap-y-14 px-6 lg:grid-cols-[440px_minmax(0,1fr)]">
      <Reveal offset={40} className="lg:pt-1">
        <dl>
          {project.facts.map((fact) => (
            <div
              key={fact.label}
              className="flex items-baseline justify-between gap-6 border-b border-ink/10 py-2"
            >
              <dt className="shrink-0 text-[16px] text-ink-muted">{fact.label}</dt>
              <dd className="text-right text-[16px] font-medium leading-[1.35] text-ink">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-3">
        {project.highlights.map((highlight, index) => (
          <Reveal
            key={highlight.caption}
            offset={40}
            delay={index * 0.06}
            amount={0.2}
            className="h-full"
          >
            <div className="flex h-full min-h-[146px] flex-col rounded-[14px] bg-[#F1F4F7] p-7">
              <p className="text-[2.5rem] leading-[1.05] tracking-[-0.02em] text-[#0A8FE8]">
                {highlight.value}
              </p>
              <p className="mt-3 text-[16px] leading-[1.4] text-ink-soft">{highlight.caption}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
