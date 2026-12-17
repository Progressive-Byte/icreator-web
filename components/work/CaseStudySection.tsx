import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type CaseStudyHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  lead?: boolean;
};

export function CaseStudyHeader({ eyebrow, title, description, lead = false }: CaseStudyHeaderProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-[440px_minmax(0,1fr)] lg:gap-x-[72px]">
      <div className="flex flex-col gap-3">
        <Reveal offset={30}>
          <p className="text-[12px] font-medium uppercase leading-none tracking-[0.16em] text-[#6b7378]">
            {eyebrow}
          </p>
        </Reveal>
        <Reveal offset={40} delay={0.05}>
          {/* In the design longer titles run past the 440px column into the gap. */}
          <h2 className="text-[2rem] font-normal leading-[1.1] tracking-[-0.015em] text-ink sm:text-[2.5rem] lg:-mr-[72px]">
            {title}
          </h2>
        </Reveal>
      </div>

      {description ? (
        <Reveal offset={40} delay={0.1}>
          <p
            className={cn(
              "max-w-[736px]",
              lead
                ? "text-[1.5rem] font-normal leading-[1.3] tracking-[-0.01em] text-ink sm:text-[2rem]"
                : "text-[17px] font-light leading-[1.4] text-ink-soft sm:text-[18px]",
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

type CaseStudySectionProps = CaseStudyHeaderProps & {
  children?: ReactNode;
  className?: string;
};

export function CaseStudySection({
  eyebrow,
  title,
  description,
  lead,
  children,
  className,
}: CaseStudySectionProps) {
  return (
    <section className={cn("mx-auto w-full max-w-[1296px] px-6", className)}>
      <CaseStudyHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        lead={lead}
      />
      {children ? <div className="mt-12">{children}</div> : null}
    </section>
  );
}
