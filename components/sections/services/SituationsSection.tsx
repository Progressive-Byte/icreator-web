import { GlowLine, SectionIntro, darkCardBackground, twoLine } from "@/components/sections/shared/primitives";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { Reveal } from "@/components/ui/Reveal";
import { situations } from "@/lib/content/services";

export function SituationsSection() {
  return (
    <section id="situations" aria-label="Where we come in" className="relative isolate">
      <div className="bg-sweep mx-auto flex w-[calc(100%-2rem)] flex-col gap-12 overflow-hidden rounded-[24px] px-4 py-20 sm:w-[97%] sm:px-8 sm:py-24 lg:gap-[72px] lg:py-32">
        <SectionIntro
          eyebrow="Where we come in"
          title={twoLine("Not sure what you need?", "Start with your situation.")}
          tone="dark"
          align="center"
        />

        <ul className="mx-auto grid w-full max-w-[1144px] gap-4 md:grid-cols-2 lg:gap-6">
          {situations.map((situation, index) => (
            <li key={situation.title}>
              <Reveal offset={40} delay={0.04 * index} className="h-full">
                <article
                  className="group relative flex h-full flex-col gap-5 rounded-[14px] border border-white/[0.12] bg-clip-padding p-6 shadow-[0_20px_40px_rgba(0,0,0,0.3)] transition-[translate,border-color,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:border-white/[0.2] hover:shadow-[0_30px_60px_-24px_rgba(1,156,254,0.35)] motion-reduce:transition-none sm:p-9"
                  style={{ backgroundImage: darkCardBackground(0.3) }}
                >
                  <BorderBeam soft duration={11} delay={index * 2.9} />
                  <GlowLine className="edge-drift left-[calc(50%-85px)] w-[170px]" />
                  <h3 className="text-[22px] font-normal leading-[1.2] tracking-[-0.01em] text-white sm:text-[28px]">
                    {situation.title}
                  </h3>
                  <p className="max-w-[486px] text-[15px] font-light leading-[1.5] text-[#b5bbbf] sm:text-[16px]">
                    {situation.description}
                  </p>
                  <div className="mt-auto flex flex-col gap-3 border-t border-white/10 pt-5">
                    <p className="text-[12px] font-medium uppercase leading-none tracking-[0.16em] text-[#eaeaea]">
                      We&apos;d suggest
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {situation.suggest.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-white/70 px-3 py-1.5 text-[13px] leading-none text-white"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
