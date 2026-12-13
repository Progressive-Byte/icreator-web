import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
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
        "mx-auto w-[calc(100%-2rem)] rounded-[24px] bg-[linear-gradient(180deg,#020C13_0%,#1B4D7D_100%)] sm:w-[97%]",
        className,
      )}
    >
      <div className="mx-auto grid max-w-[1298px] gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-10 lg:py-24">
        <div>
          <Reveal offset={30}>
            <Eyebrow tone="dark">{idea.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal offset={50} delay={0.08}>
            <blockquote className="mt-6 text-balance text-[2.5rem] font-normal leading-[1.06] tracking-[-0.02em] text-white sm:text-[3rem] lg:text-[3.5rem]">
              {idea.quote}
            </blockquote>
          </Reveal>
        </div>

        <div>
          <Reveal offset={40} delay={0.12}>
            <p className="text-[17px] font-light leading-[1.6] text-body">{idea.description}</p>
          </Reveal>

          <Reveal offset={40} delay={0.18}>
            <ol className="mt-8 border-t border-white/10">
              {idea.steps.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-5 border-b border-white/10 py-4"
                >
                  <span className="w-6 shrink-0 text-[13px] leading-[1.6] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[17px] leading-[1.5] text-mist/90">{step}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
