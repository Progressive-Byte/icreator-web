import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

type CaseStudyIdeaProps = {
  project: Project;
  className?: string;
};

export function CaseStudyIdea({ project, className }: CaseStudyIdeaProps) {
  const { idea } = project;

  return (
    <section
      className={cn(
        "mx-auto w-shell rounded-[24px] bg-sweep",
        className,
      )}
    >
      <div className="mx-auto grid w-full max-w-[1392px] gap-10 px-4 py-16 sm:px-8 lg:grid-cols-[minmax(0,560fr)_minmax(0,616fr)] lg:gap-x-[72px] lg:px-[72px] lg:py-[112px]">
        <div>
          <Reveal offset={30}>
            <p className="text-[12px] font-medium uppercase leading-none tracking-[0.16em] text-[#eaeaea]">
              {idea.eyebrow}
            </p>
          </Reveal>
          <Reveal offset={50} delay={0.08}>
            <blockquote className="mt-6 whitespace-pre-line text-[2.5rem] font-normal leading-[1] tracking-[-0.04em] text-white sm:text-[3.5rem] lg:text-[4.5rem]">
              {idea.quote}
            </blockquote>
          </Reveal>
        </div>

        <div className="flex flex-col gap-7">
          <Reveal offset={40} delay={0.12}>
            <p className="text-[17px] font-light leading-[1.4] text-body sm:text-[18px]">
              {idea.description}
            </p>
          </Reveal>

          <Reveal offset={40} delay={0.18}>
            <ol>
              {idea.steps.map((step, index) => (
                <li
                  key={step}
                  className="flex items-center gap-4 py-[18px] first:border-y first:border-white/[0.12]"
                >
                  <span className="shrink-0 text-[14px] font-medium leading-[1.45] text-[#9ad6ff]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[16px] leading-[1.5] text-white">{step}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
