import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { workModels } from "@/lib/content/services";
import { cn } from "@/lib/utils";

export function WaysOfWorkingSection() {
  return (
    <section id="ways-of-working" aria-label="Ways of working" className="bg-white py-24 sm:py-28 lg:py-32">
      <div className="mx-auto flex max-w-[900px] flex-col items-center px-6 text-center">
        <Reveal offset={40}>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted">
            Ways of working
          </p>
        </Reveal>

        <TextReveal
          as="h2"
          delay={0.08}
          stagger={0.012}
          segments={[
            { text: "Three ways" },
            { text: "", break: true },
            { text: "to work with us.", accent: true },
          ]}
          className="mt-3 max-w-[760px] text-balance text-[2.5rem] font-medium leading-[1.02] tracking-[-0.03em] text-ink sm:text-[3rem] lg:text-[3.5rem]"
        />

        <Reveal offset={40} delay={0.15}>
          <p className="mt-4 max-w-[560px] text-[15px] font-light text-ink-muted">
            Try us on one project first. A project never turns into a retainer automatically.
          </p>
        </Reveal>
      </div>

      <div className="mx-auto mt-12 grid max-w-[1000px] gap-4 px-5 sm:grid-cols-3 sm:px-0 lg:mt-14">
        {workModels.map((model, index) => (
          <Reveal key={model.title} offset={40} delay={0.05 * index}>
            <article
              className={cn(
                "flex h-full flex-col rounded-[14px] p-6 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none",
                model.core
                  ? "bg-[#05070C] text-white"
                  : "bg-[#F1F3F4] text-ink",
              )}
            >
              <p
                className={cn(
                  "text-[11px] font-medium tabular-nums",
                  model.core ? "text-mist/50" : "text-ink-muted",
                )}
              >
                {model.index}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <h3 className="text-[20px] font-medium leading-snug">{model.title}</h3>
                {model.core ? (
                  <span className="inline-flex h-5 items-center rounded-full border border-accent/40 bg-accent/10 px-2 text-[10px] font-medium uppercase tracking-[0.08em] text-accent">
                    Core
                  </span>
                ) : null}
              </div>
              <p
                className={cn(
                  "mt-3 text-[13px] font-light leading-relaxed",
                  model.core ? "text-mist/70" : "text-ink-muted",
                )}
              >
                {model.description}
              </p>
              <p
                className={cn(
                  "mt-auto border-t pt-4 text-[12px] font-light leading-relaxed",
                  model.core ? "border-white/10 text-mist/50" : "border-line text-ink-muted",
                )}
              >
                {model.note}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal offset={30} className="mt-10 flex justify-center">
        <Link
          href="#ways-of-working"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0A8FE8] transition-colors hover:text-ink"
        >
          See plans, team and process <ArrowUpRight className="size-3.5" />
        </Link>
      </Reveal>
    </section>
  );
}
