import { getT } from "@/lib/i18n/server";
import { FigmaImage } from "@/components/ui/FigmaImage";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { phoneLink } from "@/lib/content/prefooter-content";
import { cn } from "@/lib/utils";
import type { AboutContent } from "@/types";
import { twoLine } from "../shared/primitives";

/** Amap, not Google Maps: Google is blocked in mainland China. */
function directionsHref(address: string) {
  return `https://uri.amap.com/search?keyword=${encodeURIComponent(address)}`;
}

/** Shown on About and Contact; edited with the About page. */
export async function OfficesSection({
  content,
  className,
}: {
  content: AboutContent["offices"];
  className?: string;
}) {
  const t = await getT();
  return (
    <section
      id="offices"
      aria-label={content.eyebrow}
      className={cn("relative isolate mt-6", className)}
    >
      <div className="bg-sweep mx-auto flex w-shell flex-col gap-12 rounded-[24px] px-4 py-20 sm:px-8 sm:py-24 lg:gap-16 lg:px-[max(72px,calc((100%_-_1296px)/2))] lg:py-[112px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-5">
            <Reveal offset={40}>
              <p className="text-[12px] font-medium uppercase leading-none tracking-[0.16em] text-mist">
                {content.eyebrow}
              </p>
            </Reveal>
            <TextReveal
              as="h2"
              delay={0.1}
              stagger={0.012}
              segments={twoLine(content.heading, content.accent)}
              className="text-[2.5rem] font-normal leading-none tracking-[-0.025em] text-white sm:text-[3.25rem] lg:text-heading lg:tracking-[-0.025em]"
            />
          </div>
          {content.copy ? (
            <Reveal offset={40} delay={0.15}>
              <p className="max-w-[400px] text-copy-lg font-light text-body">{content.copy}</p>
            </Reveal>
          ) : null}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {content.items.map((office, index) => (
            <Reveal key={index} offset={60} delay={0.06 * index}>
              <article className="group flex h-full flex-col gap-6 rounded-[18px] border border-white/[0.12] bg-white/[0.04] px-3 pt-3 pb-8 backdrop-blur-[24px] transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] hover:shadow-[0_28px_70px_-50px_rgba(1,162,255,0.7)]">
                <div className="relative h-[220px] overflow-hidden rounded-[10px] sm:h-[300px]">
                  {office.image.src ? (
                    <FigmaImage
                      src={office.image.src}
                      alt={office.image.alt || office.city}
                      crop={office.image.crop}
                      sizes="(min-width: 768px) 46vw, 92vw"
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  ) : null}
                </div>
                <div className="flex flex-col gap-4 px-3 sm:flex-row sm:items-end sm:justify-between sm:px-5">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-[2rem] font-normal leading-[1.1] tracking-[-0.015em] text-white sm:text-card-title">
                      {office.city}
                    </h3>
                    <p className="max-w-[300px] text-copy font-light text-[#dce3ea]">
                      {office.address}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 sm:items-end">
                    {office.phone ? (
                      <a
                        href={phoneLink(office.phone)}
                        className="whitespace-nowrap text-copy text-white decoration-accent/50 underline-offset-4 transition-colors hover:text-accent hover:underline"
                      >
                        {office.phone}
                      </a>
                    ) : null}
                    <a
                      href={directionsHref(office.address)}
                      target="_blank"
                      rel="noreferrer"
                      className="group/directions inline-flex items-center gap-1.5 whitespace-nowrap text-[14px] font-medium leading-[1.45] text-[#9ad6ff] transition-colors hover:text-white"
                    >
                      {t("Get directions")}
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
