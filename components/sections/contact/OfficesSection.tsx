import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { offices } from "@/lib/content/contact";
import { cn } from "@/lib/utils";

function directionsHref(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function OfficesSection({ className }: { className?: string }) {
  return (
    <section id="offices" aria-label="Where we work" className={cn("relative isolate mt-6", className)}>
      <div className="bg-sweep mx-auto flex w-[calc(100%-2rem)] flex-col gap-12 rounded-[24px] px-4 py-20 sm:w-[97%] sm:px-8 sm:py-24 lg:gap-16 lg:px-[max(72px,calc((100%_-_1250px)/2))] lg:py-[112px]">
        <div className="flex flex-col gap-6 px-2 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-5">
            <Reveal offset={40}>
              <p className="text-[12px] font-medium uppercase leading-none tracking-[0.16em] text-mist">
                Where we work
              </p>
            </Reveal>
            <TextReveal
              as="h2"
              delay={0.1}
              stagger={0.012}
              segments={[
                { text: "Two offices," },
                { text: "", break: true },
                { text: "no single market.", accent: true },
              ]}
              className="text-[2.5rem] font-normal leading-none tracking-[-0.025em] text-white sm:text-[3.25rem] lg:text-heading lg:tracking-[-0.025em]"
            />
          </div>
          <Reveal offset={40} delay={0.15}>
            <p className="max-w-[400px] text-copy-lg font-light text-[#dce3ea]">
              We work with teams wherever they are. Visits by appointment, meetings online by
              default.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {offices.map((office, index) => (
            <Reveal key={office.id} offset={60} delay={0.06 * index}>
              <article className="group flex h-full flex-col gap-6 rounded-[18px] border border-white/[0.12] bg-white/[0.04] px-3 pt-3 pb-8 backdrop-blur-[12px] transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] hover:shadow-[0_28px_70px_-50px_rgba(1,162,255,0.7)]">
                <div className="relative h-[220px] overflow-hidden rounded-[10px] sm:h-[300px]">
                  <Image
                    src={`/images/offices/${office.id}.png`}
                    alt={`${office.city} skyline`}
                    fill
                    sizes="(min-width: 768px) 46vw, 92vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                </div>
                <div className="flex flex-col gap-4 px-3 sm:flex-row sm:items-end sm:justify-between sm:px-5">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-[2rem] font-normal leading-[1.1] tracking-[-0.015em] text-white sm:text-card-title">
                      {office.city}
                    </h3>
                    <p className="max-w-[300px] text-copy font-light text-[#dce3ea]">{office.address}</p>
                  </div>
                  <div className="flex flex-col gap-2 sm:items-end">
                    <a
                      href={office.phoneHref}
                      className="whitespace-nowrap text-copy text-white decoration-accent/50 underline-offset-4 transition-colors hover:text-accent hover:underline"
                    >
                      {office.phone}
                    </a>
                    <a
                      href={directionsHref(office.address)}
                      target="_blank"
                      rel="noreferrer"
                      className="group/directions inline-flex items-center gap-1.5 whitespace-nowrap text-[14px] font-medium leading-[1.45] text-[#9ad6ff] transition-colors hover:text-white"
                    >
                      Get directions
                      <span
                        aria-hidden
                        className="transition-transform duration-300 group-hover/directions:translate-x-1"
                      >
                        →
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
