import { getT } from "@/lib/i18n/server";
import Link from "@/components/i18n/LocaleLink";
import { SectionIntro, twoLine } from "@/components/sections/shared/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { ServicesPageContent } from "@/types";

export async function WaysOfWorkingSection({ content }: { content: ServicesPageContent["ways"] }) {
  const t = await getT();
  return (
    <section id="ways-of-working" aria-label={content.eyebrow} className="bg-white">
      <div className="mx-auto flex w-shell flex-col items-center gap-12 px-5 py-24 sm:px-8 lg:gap-16 lg:px-[max(72px,calc((100%_-_1296px)/2))] lg:py-32">
        <SectionIntro
          eyebrow={content.eyebrow}
          title={twoLine(content.heading, content.accent)}
          copy={content.paragraph}
          align="center"
        />

        <ul
          className={cn(
            "grid w-full gap-4",
            content.items.length === 2 || content.items.length === 4
              ? "md:grid-cols-2"
              : "md:grid-cols-3",
          )}
        >
          {content.items.map((model, index) => (
            <li key={index}>
              <Reveal offset={40} delay={0.05 * index} className="h-full">
                <article
                  className={cn(
                    "flex h-full flex-col gap-4 rounded-[16px] px-6 py-8 sm:px-8 sm:py-9",
                    model.highlight ? "bg-sweep text-white" : "bg-[#f3f6f9] text-navy",
                  )}
                >
                  <p
                    className={cn(
                      "text-[14px] font-medium leading-[1.45]",
                      model.highlight ? "text-accent" : "text-[#0071d6]",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-[24px] font-normal leading-[1.2] tracking-[-0.01em] sm:text-[28px]">
                      {model.title}
                    </h3>
                    {model.highlight ? (
                      <span className="rounded-full bg-accent/[0.16] px-2.5 py-1 text-[12px] font-medium leading-[1.4] text-accent">
                        {t("Core")}
                      </span>
                    ) : null}
                  </div>
                  <p className="text-[16px] font-normal leading-[1.5]">{model.description}</p>
                  {model.note ? (
                    <p
                      className={cn(
                        "mt-auto border-t pt-4 text-[14px] font-normal leading-[1.45]",
                        model.highlight
                          ? "border-white/[0.12] text-[#dce3ea]"
                          : "border-navy/10 text-[#4d555b]",
                      )}
                    >
                      {model.note}
                    </p>
                  ) : null}
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        {content.linkLabel && content.linkHref ? (
          <Reveal offset={30}>
            <Link
              href={content.linkHref}
              className="group inline-flex items-center gap-2 text-[16px] font-medium leading-[1.5] text-[#0071d6] transition-colors hover:text-navy"
            >
              {content.linkLabel}
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
