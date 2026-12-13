import { Star } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function TestimonialSection() {
  return (
    <section aria-label="Client testimonial" className="bg-white pb-24 sm:pb-28 lg:pb-32">
      <div className="mx-auto w-[97%]">
        <div className="relative isolate overflow-hidden rounded-[24px] bg-navy px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              backgroundImage:
                "radial-gradient(520px 300px at 50% 10%, rgba(27, 77, 125, 0.4), transparent 100%)",
            }}
          />

          <div className="mx-auto flex max-w-[860px] flex-col items-center text-center">
            <Reveal offset={30}>
              <div className="flex items-center gap-1.5" aria-label="Rated 5 out of 5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="size-3.5 fill-star text-star" />
                ))}
              </div>
            </Reveal>

            <Reveal offset={40} delay={0.08}>
              <blockquote className="mt-7 text-balance text-[1.5rem] font-light leading-[1.35] tracking-[-0.01em] text-mist sm:text-[1.75rem] lg:text-[2rem]">
                &ldquo;We started with one launch and stayed for the long run. They plan, write,
                design and run our events, and{" "}
                <strong className="font-medium text-white">keep the story consistent.</strong>
                &rdquo;
              </blockquote>
            </Reveal>

            <Reveal offset={30} delay={0.16}>
              <div className="mt-8 flex items-center gap-3">
                <span
                  aria-hidden
                  className="flex size-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,#2A6BA8_0%,#7A3CFF_100%)] text-[11px] font-semibold tracking-wide text-white"
                >
                  MC
                </span>
                <div className="text-left">
                  <p className="text-[13px] font-medium text-white">Mandy Chan</p>
                  <p className="text-[11px] text-mist/60">Head of Brand · AI hardware company</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
