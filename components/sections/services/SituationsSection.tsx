import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { situations } from "@/lib/content/services";

export function SituationsSection() {
  return (
    <section id="situations" aria-label="Where we come in" className="relative isolate">
      <div className="mx-auto w-[97%] overflow-hidden rounded-[24px] bg-[linear-gradient(180deg,#020C13_0%,#020C13_72%,#1F5E92_100%)] px-5 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-[104px]">
        <div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
          <Reveal offset={40}>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-mist/60">
              Where we come in
            </p>
          </Reveal>

          <TextReveal
            as="h2"
            delay={0.1}
            stagger={0.012}
            segments={[
              { text: "Not sure what you need?" },
              { text: "", break: true },
              { text: "Start with your situation.", accent: true },
            ]}
            className="mt-4 max-w-[760px] text-balance text-[2.25rem] font-normal leading-[1.05] tracking-[-0.03em] text-white sm:text-[2.75rem] lg:text-[3.5rem]"
          />
        </div>

        <div className="mx-auto mt-12 grid max-w-[1000px] gap-4 sm:grid-cols-2 lg:mt-14">
          {situations.map((situation, index) => (
            <Reveal key={situation.title} offset={40} delay={0.04 * index}>
              <article className="flex h-full flex-col rounded-[14px] border border-white/[0.08] bg-white/[0.035] p-6 sm:p-7">
                <h3 className="text-[19px] font-medium leading-snug text-white sm:text-[21px]">
                  {situation.title}
                </h3>
                <p className="mt-2 max-w-[420px] text-[13px] font-light leading-relaxed text-mist/70">
                  {situation.description}
                </p>
                <div className="mt-auto pt-7">
                  <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-mist/45">
                    We&apos;d suggest
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {situation.suggest.map((item) => (
                      <li key={item}>
                        <Chip tone="dark" className="h-[26px] px-2.5 text-[11px]">
                          {item}
                        </Chip>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
