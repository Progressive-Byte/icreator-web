import { Star } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { ProjectTestimonial } from "@/types";

type CaseStudyTestimonialProps = {
  testimonial: ProjectTestimonial;
};

export function CaseStudyTestimonial({ testimonial }: CaseStudyTestimonialProps) {
  const { quote, name, role, rating, avatar } = testimonial;

  return (
    <section className="relative mx-auto w-shell overflow-hidden rounded-[24px] bg-sweep">
      <span
        aria-hidden
        className="bg-glow-line absolute top-0 left-1/2 h-px w-[320px] -translate-x-1/2"
      />
      <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-9 px-6 pt-20 pb-20 text-center lg:pt-[120px] lg:pb-[120px]">
        <Reveal offset={30}>
          <div className="flex h-[27px] items-center gap-1" aria-label={`${rating} out of 5 stars`}>
            {Array.from({ length: rating }).map((_, index) => (
              <Star
                key={index}
                aria-hidden
                strokeWidth={0}
                className="size-[18px] fill-[#FFC83D] text-[#FFC83D]"
              />
            ))}
          </div>
        </Reveal>

        <Reveal offset={40} delay={0.08}>
          <blockquote className="max-w-[920px] text-[1.5rem] font-light leading-[1.25] tracking-[-0.015em] text-[#dce3ea] sm:text-[2rem] lg:text-[2.5rem]">
            “{quote}”
          </blockquote>
        </Reveal>

        <Reveal offset={30} delay={0.16}>
          <div className="flex items-center gap-[14px] pt-2">
            <span
              aria-hidden
              className="size-[52px] shrink-0 rounded-full border-[1.5px] border-white/30"
              style={{
                backgroundImage: `linear-gradient(135deg, ${avatar[0]}, ${avatar[1]})`,
              }}
            />
            <div className="flex flex-col gap-0.5 text-left">
              <p className="text-[16px] font-medium leading-[1.5] text-white">{name}</p>
              <p className="text-[14px] leading-[1.45] text-[#dce3ea]">{role}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
