import Link from "next/link";
import { SectionIntro, twoLine } from "@/components/sections/shared/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { workModels } from "@/lib/content/services";
import { cn } from "@/lib/utils";

export function WaysOfWorkingSection() {
  return (
    <section id="ways-of-working" aria-label="Ways of working" className="bg-white">
      <div className="mx-auto flex w-shell flex-col items-center gap-12 px-5 py-24 sm:px-8 lg:gap-16 lg:px-[max(72px,calc((100%_-_1296px)/2))] lg:py-32">
        <SectionIntro
          eyebrow="Ways of working"
          title={twoLine("Three ways", "to work with us.")}
          copy="Try us on one project first. A project never turns into a retainer automatically."
          align="center"
        />

        <ul className="grid w-full gap-4 md:grid-cols-3">
          {workModels.map((model, index) => (
            <li key={model.title}>
              <Reveal offset={40} delay={0.05 * index} className="h-full">
                <article
                  className={cn(
                    "flex h-full flex-col gap-4 rounded-[16px] px-6 py-8 sm:px-8 sm:py-9",
                    model.core ? "bg-sweep text-white" : "bg-[#f3f6f9] text-navy",
                  )}
                >
                  <p
                    className={cn(
                      "text-[14px] font-medium leading-[1.45]",
                      model.core ? "text-accent" : "text-[#0071d6]",
                    )}
                  >
                    {model.index}
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-[24px] font-normal leading-[1.2] tracking-[-0.01em] sm:text-[28px]">
                      {model.title}
                    </h3>
                    {model.core ? (
                      <span className="rounded-full bg-accent/[0.16] px-2.5 py-1 text-[12px] font-medium leading-[1.4] text-accent">
                        Core
                      </span>
                    ) : null}
                  </div>
                  <p className="text-[16px] font-normal leading-[1.5]">{model.description}</p>
                  <p
                    className={cn(
                      "mt-auto border-t pt-4 text-[14px] font-normal leading-[1.45]",
                      model.core ? "border-white/[0.12] text-[#dce3ea]" : "border-navy/10 text-[#4d555b]",
                    )}
                  >
                    {model.note}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal offset={30}>
          <Link
            href="/how-we-work"
            className="group inline-flex items-center gap-2 text-[16px] font-medium leading-[1.5] text-[#0071d6] transition-colors hover:text-navy"
          >
            See plans, team and process
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
