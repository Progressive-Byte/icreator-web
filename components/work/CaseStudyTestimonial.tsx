import { Star } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { ProjectTestimonial } from "@/types";

type CaseStudyTestimonialProps = {
  testimonial: ProjectTestimonial;
};

export function CaseStudyTestimonial({ testimonial }: CaseStudyTestimonialProps) {
  const { quote, name, role, rating, avatar } = testimonial;

  return (
    <section className="mx-auto mt-24 w-[calc(100%-2rem)] rounded-[24px] bg-[linear-gradient(180deg,#020C13_0%,#0B2A44_62%,#1B4D7D_100%)] sm:w-[97%] lg:mt-[120px]">
      <div className="mx-auto flex max-w-[1000px] flex-col items-center px-6 py-20 text-center lg:py-24">
        <Reveal offset={30}>
          <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
            {Array.from({ length: rating }).map((_, index) => (
              <Star
                key={index}
                aria-hidden
                strokeWidth={0}
                className="size-4 fill-[#FFC83D] text-[#FFC83D]"
              />
            ))}
          </div>
        </Reveal>

        <Reveal offset={40} delay={0.08}>
          <blockquote className="mt-8 text-balance text-[1.75rem] font-light leading-[1.3] text-mist/90 sm:text-[2rem] lg:text-[2.125rem]">
            “{quote}”
          </blockquote>
        </Reveal>

        <Reveal offset={30} delay={0.16} className="mt-8">
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="size-14 shrink-0 rounded-full"
              style={{
                backgroundImage: `linear-gradient(135deg, ${avatar[0]}, ${avatar[1]})`,
              }}
            />
            <div className="text-left">
              <p className="text-[16px] font-semibold leading-tight text-white">{name}</p>
              <p className="mt-0.5 text-[13px] text-body">{role}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
