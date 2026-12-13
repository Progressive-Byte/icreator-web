import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type CaseStudySectionProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
};

export function CaseStudySection({
  eyebrow,
  title,
  description,
  children,
  className,
}: CaseStudySectionProps) {
  return (
    <section className={cn("mx-auto w-full max-w-[1298px] px-6", className)}>
      <div className="grid gap-6 lg:grid-cols-[440px_minmax(0,1fr)] lg:gap-x-[72px]">
        <div>
          <Reveal offset={30}>
            <Eyebrow tone="light">{eyebrow}</Eyebrow>
          </Reveal>
          <Reveal offset={40} delay={0.05}>
            <h2 className="mt-4 text-balance text-[2rem] font-normal leading-[1.05] tracking-[-0.025em] text-ink sm:text-[2.5rem]">
              {title}
            </h2>
          </Reveal>
        </div>

        {description ? (
          <Reveal offset={40} delay={0.1}>
            <p className="max-w-[720px] text-[20px] font-light leading-[1.45] text-ink-soft sm:text-[22px]">
              {description}
            </p>
          </Reveal>
        ) : null}
      </div>

      {children ? <div className="mt-12">{children}</div> : null}
    </section>
  );
}
