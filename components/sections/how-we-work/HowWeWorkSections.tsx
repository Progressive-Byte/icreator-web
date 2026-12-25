import { getT } from "@/lib/i18n/server";
import Image from "next/image";
import Link from "@/components/i18n/LocaleLink";
import {
  SectionIntro,
  Tag,
  darkButtonClass,
  darkCardBackground,
  twoLine,
} from "@/components/sections/shared/primitives";
import { buttonStyles } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { HowWeWorkContent } from "@/types";

const inner =
  "mx-auto flex w-shell flex-col gap-12 px-2 py-24 sm:px-8 lg:gap-16 lg:px-[max(72px,calc((100%_-_1250px)/2))] lg:py-32";

export async function PlansSection({ content }: { content: HowWeWorkContent["plans"] }) {
  const t = await getT();
  return (
    <section id="plans" aria-label={t("Plans")} className="scroll-mt-28 bg-white">
      <div className={inner}>
        <SectionIntro
          eyebrow={content.eyebrow}
          title={twoLine(content.heading, content.accent)}
          copy={content.copy}
          align="center"
        />

        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {content.items.map((plan, index) => (
            <li key={plan.name}>
              <Reveal offset={50} delay={0.05 * index} className="h-full">
                <article
                  className={cn(
                    "relative flex h-full flex-col gap-7 rounded-[14px] px-7 pt-10 pb-10 sm:px-9",
                    plan.core
                      ? "pt-14 text-white shadow-[0_30px_30px_rgba(3,13,20,0.25)]"
                      : "bg-[#f3f6f9] text-navy",
                  )}
                  style={plan.core ? { backgroundImage: darkCardBackground(0.55) } : undefined}
                >
                  {plan.core ? (
                    <span
                      aria-hidden
                      className="bg-glow-line pointer-events-none absolute top-[-1px] left-9 h-px w-[200px]"
                    />
                  ) : null}

                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-[26px] leading-[1.1] tracking-[-0.01em]">{plan.name}</h3>
                    {plan.badge ? (
                      <span className="rounded-full bg-accent/[0.16] px-2.5 py-1 text-[12px] font-medium whitespace-nowrap text-accent">
                        {plan.badge}
                      </span>
                    ) : null}
                  </div>

                  <div className="flex flex-col">
                    <p className="text-[30px] font-normal leading-[1.3] tracking-[-0.02em]">
                      {plan.price}
                    </p>
                    <p
                      className={cn(
                        "text-[14px] leading-[1.3]",
                        plan.core ? "text-body" : "text-ink-muted",
                      )}
                    >
                      {plan.priceNote}
                    </p>
                  </div>

                  <p className={cn("text-copy", plan.core ? "text-body" : "text-ink-soft")}>
                    {plan.description}
                  </p>

                  <ul
                    className={cn(
                      "flex flex-col gap-3.5 border-t pt-6",
                      plan.core ? "border-white/[0.12]" : "border-navy/10",
                    )}
                  >
                    {plan.includes.map((line) => (
                      <li key={line} className="flex items-start gap-2.5 text-copy">
                        <span
                          aria-hidden
                          className={cn(
                            "text-[14px] font-semibold leading-[1.6]",
                            plan.core ? "text-[#9ad6ff]" : "text-[#0071d6]",
                          )}
                        >
                          ✓
                        </span>
                        {line}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="#book"
                    className={cn(
                      "mt-auto self-start",
                      plan.core
                        ? buttonStyles({
                            variant: "cta",
                            className: "h-[46px] px-[22px] text-[15px] font-semibold",
                          })
                        : darkButtonClass,
                    )}
                  >
                    {plan.cta}
                  </Link>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function BigStats({
  stats,
  size = "lg",
}: {
  stats: { value: string; label: string }[];
  size?: "lg" | "md";
}) {
  return (
    <dl className="grid gap-6 md:grid-cols-3 md:gap-4">
      {stats.map((stat, index) => (
        <Reveal
          key={stat.value}
          offset={30}
          delay={0.05 * index}
          className={cn(
            "flex flex-col gap-1.5",
            size === "lg" && "border-t border-navy/[0.12] pt-6",
          )}
        >
          <dt
            className={cn(
              "font-light leading-none tracking-[-0.025em] text-navy",
              size === "lg" ? "text-[2.5rem] lg:text-[56px]" : "text-[32px]",
            )}
          >
            {stat.value}
          </dt>
          <dd
            className={cn(size === "lg" ? "text-copy text-ink-soft" : "text-[14px] text-ink-muted")}
          >
            {stat.label}
          </dd>
        </Reveal>
      ))}
    </dl>
  );
}

export async function AllianceTeamSection({ content }: { content: HowWeWorkContent["alliance"] }) {
  const t = await getT();
  return (
    <section id="alliance-team" aria-label={t("Alliance Team")} className="scroll-mt-28 bg-white">
      <div className={cn(inner, "pt-0 lg:pt-8")}>
        <SectionIntro
          eyebrow={content.eyebrow}
          title={twoLine(content.heading, content.accent)}
          align="center"
        />

        <div className="grid gap-4 md:grid-cols-2">
          {content.sides.map((side, index) => (
            <Reveal key={side.title} offset={50} delay={0.06 * index} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[14px] bg-[#f3f6f9]">
                <div className="relative h-[220px] w-full shrink-0 sm:h-[280px]">
                  <Image
                    src={side.image.src}
                    alt={side.image.alt}
                    fill
                    sizes="(min-width: 1440px) 616px, (min-width: 768px) 46vw, 94vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-6 p-7 sm:p-10">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-[28px] leading-[1.1] tracking-[-0.015em] text-navy sm:text-[36px]">
                      {side.title}
                    </h3>
                    <p className="text-[14px] leading-[1.45] text-ink-soft">{side.caption}</p>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {side.tags.map((tag) => (
                      <li key={tag}>
                        <Tag>{tag}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <BigStats stats={content.stats} />
      </div>
    </section>
  );
}

export async function GrowCareSection({ content }: { content: HowWeWorkContent["growCare"] }) {
  const t = await getT();
  return (
    <section id="grow-care" aria-label={t("GROW-CARE delivery loop")} className="scroll-mt-28 bg-white">
      <div className={inner}>
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-12">
          <div className="flex min-w-0 flex-1 flex-col gap-10">
            <SectionIntro
              eyebrow={content.eyebrow}
              title={twoLine(content.heading, content.accent)}
              accentClassName="text-navy"
            />
            <BigStats stats={content.stats} size="md" />
          </div>
          <Reveal
            offset={40}
            delay={0.1}
            className="relative h-[240px] shrink-0 overflow-hidden rounded-[14px] sm:h-[320px] lg:h-auto lg:w-[352px]"
          >
            <Image
              src={content.image.src}
              alt={content.image.alt}
              fill
              sizes="(min-width: 1024px) 352px, 94vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.steps.map((step, index) => (
            <li key={step.title}>
              <Reveal offset={40} delay={0.04 * index} className="h-full">
                <article className="flex h-full flex-col gap-3 rounded-[14px] bg-[#f3f6f9] p-8 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none">
                  <p className="text-[14px] font-medium leading-[1.45] text-[#0071d6]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="text-[24px] leading-[1.2] tracking-[-0.01em] text-navy">
                    {step.title}
                  </h3>
                  <p className="text-copy text-ink-soft">{step.description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function LanguagesSection({ content }: { content: HowWeWorkContent["languages"] }) {
  const t = await getT();
  return (
    <section id="languages" aria-label={t("Languages")} className="scroll-mt-28 bg-white">
      <div className={cn(inner, "items-center pt-8 lg:gap-14 lg:pt-8")}>
        <SectionIntro
          title={twoLine(content.heading, content.accent)}
          align="center"
        />
        <Reveal
          offset={50}
          delay={0.1}
          className="relative h-[260px] w-full overflow-hidden rounded-[14px] sm:h-[360px] lg:h-[480px]"
        >
          <Image
            src={content.image.src}
            alt={content.image.alt}
            fill
            sizes="(min-width: 1440px) 1248px, 94vw"
            className="object-cover"
          />
        </Reveal>
        <Reveal offset={40} delay={0.1}>
          <ul className="flex max-w-[820px] flex-wrap justify-center gap-2.5">
            {content.items.map((language) => (
              <li
                key={language}
                className="rounded-full bg-[#f3f6f9] px-[18px] py-2.5 text-[15px] font-medium leading-none text-navy"
              >
                {language}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal offset={30} delay={0.2}>
          <Link
            href={content.ctaHref}
            className={buttonStyles({
              variant: "cta",
              className: "h-[46px] px-[22px] text-[15px] font-semibold",
            })}
          >
            {content.ctaLabel}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
