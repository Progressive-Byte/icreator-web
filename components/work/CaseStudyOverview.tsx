import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

type CaseStudyOverviewProps = {
  project: Project;
};

export function CaseStudyOverview({ project }: CaseStudyOverviewProps) {
  return (
    <section
      aria-label="Facts and results"
      className="mx-auto w-full max-w-[1296px] px-6 pt-16 pb-16 lg:pt-[72px] lg:pb-[72px]"
    >
      <div className="grid items-start gap-x-[72px] gap-y-14 lg:grid-cols-[440px_minmax(0,1fr)]">
        <Reveal offset={40}>
          <dl>
            {project.facts.map((fact) => (
              <div
                key={fact.label}
                className="flex min-h-[49px] items-center justify-between gap-6 py-[14px]"
              >
                <dt className="shrink-0 text-[14px] leading-[1.45] text-[#6b7378]">{fact.label}</dt>
                <dd className="text-right text-[14px] font-medium leading-[1.45] text-ink">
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
              <div className="flex h-full min-h-[152px] flex-col rounded-[14px] bg-[#f3f6f9] px-7 py-8">
                <p
                  className={cn(
                    "text-[40px] font-light leading-none tracking-[-0.025em]",
                    index % 2 === 1 ? "text-[#0a8fe8]" : "text-[#0071d6]",
                  )}
                >
                  {highlight.value}
                </p>
                <p className="text-[16px] leading-[1.5] text-[#4d555b]">{highlight.caption}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
