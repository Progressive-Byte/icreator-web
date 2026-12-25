import { getT } from "@/lib/i18n/server";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "@/components/i18n/LocaleLink";
import {
  SectionIntro,
  Tag,
  darkButtonClass,
  twoLine,
} from "@/components/sections/shared/primitives";
import { FIGMA_CTA_CLASS, buttonStyles } from "@/components/ui/Button";
import { FigmaImage } from "@/components/ui/FigmaImage";
import { Reveal } from "@/components/ui/Reveal";
import { darkCardStyle } from "@/components/ui/service-surfaces";
import type { ServiceFeature } from "@/lib/content/service-details";
import { cn } from "@/lib/utils";

const sectionInner =
  "mx-auto flex w-shell flex-col gap-12 px-2 py-24 sm:px-8 lg:gap-16 lg:px-[max(72px,calc((100%_-_1296px)/2))] lg:py-32";

const num = (index: number) => String(index + 1).padStart(2, "0");

function StatRow({
  stats,
  size,
}: {
  stats: { value: string; label: string }[];
  size: "lg" | "sm";
}) {
  if (size === "sm") {
    return (
      <dl className="flex flex-wrap gap-x-16 gap-y-6">
        {stats.map((stat, index) => (
          <Reveal key={stat.value} offset={30} delay={0.05 * index} className="flex w-[240px] flex-col gap-1">
            <dt className="text-[32px] font-light leading-none tracking-[-0.025em] text-navy">
              {stat.value}
            </dt>
            <dd className="text-[14px] leading-[1.45] text-ink-muted">{stat.label}</dd>
          </Reveal>
        ))}
      </dl>
    );
  }

  return (
    <dl className="grid gap-4 md:grid-cols-3">
      {stats.map((stat, index) => (
        <Reveal
          key={stat.value}
          offset={30}
          delay={0.05 * index}
          className="flex flex-col gap-1.5 border-t border-navy/[0.12] pt-6"
        >
          <dt className="text-[2.5rem] font-light leading-none tracking-[-0.025em] text-navy lg:text-[56px]">
            {stat.value}
          </dt>
          <dd className="text-copy text-ink-soft">{stat.label}</dd>
        </Reveal>
      ))}
    </dl>
  );
}

function Moments({ feature }: { feature: Extract<ServiceFeature, { kind: "moments" }> }) {
  return (
    // The design runs these four cards wider than the text column: 48px side margins.
    <div className={cn(sectionInner, "lg:px-[max(48px,calc((100%_-_1344px)/2))]")}>
      <SectionIntro eyebrow={feature.eyebrow} title={twoLine(...feature.title)} align="center" />
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {feature.items.map((item, index) => (
          <li key={item.title}>
            <Reveal offset={50} delay={0.06 * index} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-[#f3f6f9] xl:min-h-[393px]">
                <div className="relative h-[200px] overflow-hidden">
                  <FigmaImage
                    src={item.image}
                    alt=""
                    crop={item.crop}
                    sizes="(min-width: 1280px) 312px, (min-width: 640px) 46vw, 92vw"
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                </div>
                <div className="flex flex-col gap-2.5 px-6 pt-6 pb-7">
                  <p className="text-[14px] font-medium leading-[1.45] text-[#0071d6]">{num(index)}</p>
                  <h3 className="text-[24px] leading-[1.2] tracking-[-0.01em] text-navy">{item.title}</h3>
                  <p className="text-copy text-ink-soft">{item.description}</p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Channels({ feature }: { feature: Extract<ServiceFeature, { kind: "channels" }> }) {
  return (
    <div className={sectionInner}>
      <SectionIntro eyebrow={feature.eyebrow} title={twoLine(...feature.title)} align="center" />
      <div className="grid gap-4 md:grid-cols-2">
        {feature.groups.map((group, index) => (
          <Reveal key={group.title} offset={50} delay={0.06 * index} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-[#f3f6f9]">
              {group.image ? (
                <div className="relative h-[220px] overflow-hidden sm:h-[280px]">
                  <FigmaImage
                    src={group.image}
                    alt=""
                    sizes="(min-width: 1440px) 640px, (min-width: 768px) 46vw, 92vw"
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                </div>
              ) : null}
              <div className="flex flex-col gap-6 p-7 sm:p-10">
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-[28px] leading-[1.1] tracking-[-0.015em] text-navy sm:text-[36px]">
                    {group.title}
                  </h3>
                  <p className="text-[14px] leading-[1.45] text-ink-soft">{group.caption}</p>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.tags.map((tag) => (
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
      <StatRow stats={feature.stats} size="lg" />
    </div>
  );
}

function Types({ feature }: { feature: Extract<ServiceFeature, { kind: "types" }> }) {
  return (
    <div className={sectionInner}>
      <div className="flex flex-col gap-10">
        {/* Figma sets this heading without the italic accent line. */}
        <SectionIntro
          eyebrow={feature.eyebrow}
          title={twoLine(...feature.title)}
          accentClassName="text-navy"
          headingGapClassName="gap-5"
        />
        <StatRow stats={feature.stats} size="sm" />
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {feature.items.map((item, index) => (
          <li key={item.title}>
            <Reveal offset={40} delay={0.04 * index} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-[#f3f6f9] transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none">
                {item.image ? (
                  <div className="relative h-[220px] overflow-hidden">
                    <FigmaImage
                      src={item.image}
                      alt=""
                      crop={item.crop}
                      sizes="(min-width: 1440px) 416px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                ) : null}
                <div className="flex flex-col gap-3 p-8">
                  <p className="text-[14px] font-medium leading-[1.45] text-[#0071d6]">{num(index)}</p>
                  <h3 className="text-[24px] leading-[1.2] tracking-[-0.01em] text-navy">{item.title}</h3>
                  <p className="text-copy text-ink-soft">{item.description}</p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

const swatches = ["#020c13", "#1b4d7d", "#01a2ff", "#00e0ff", "#eaeaea"];

function SystemTile({
  label,
  caption,
  children,
  visualClassName,
}: {
  label: string;
  caption: string;
  children: ReactNode;
  visualClassName?: string;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-[#f3f6f9]">
      <div className={cn("relative flex h-[200px] items-center justify-center overflow-hidden sm:h-[240px]", visualClassName)}>
        {children}
      </div>
      <div className="flex items-center justify-between gap-4 px-6 pt-5 pb-[22px]">
        <h3 className="text-[22px] leading-[1.2] tracking-[-0.01em] text-navy">{label}</h3>
        <p className="text-right text-[14px] leading-[1.45] text-ink-soft">{caption}</p>
      </div>
    </article>
  );
}

async function System({ feature }: { feature: Extract<ServiceFeature, { kind: "system" }> }) {
  const t = await getT();
  const tiles = [
    {
      label: t("Identity"),
      caption: t("Logo, VI extension, templates"),
      visualClassName: "bg-navy",
      content: (
        <Image src="/footer-logo.svg" alt="" width={1200} height={148} className="h-auto w-[96.22%]" />
      ),
    },
    {
      label: t("Type"),
      caption: t("Latin + Chinese pairing"),
      content: (
        <p className="flex items-baseline gap-7 text-navy">
          <span className="text-[72px] font-normal leading-none tracking-[-0.04em] sm:text-[96px]">Aa</span>
          <span className="text-[60px] font-medium leading-none sm:text-[80px]">品牌</span>
        </p>
      ),
    },
    {
      label: t("Colour"),
      caption: t("Core and support palette"),
      content: (
        <div className="flex">
          {swatches.map((colour, index) => (
            <span
              key={colour}
              className={cn(
                "size-14 rounded-full border-4 border-[#f3f6f9] sm:size-[76px]",
                index > 0 && "-ml-3 sm:-ml-[18px]",
              )}
              style={{ backgroundColor: colour }}
            />
          ))}
        </div>
      ),
    },
    {
      label: t("Animation"),
      caption: t("Logo, product, tech motion"),
      visualClassName: "bg-[linear-gradient(180deg,#020c13_0%,#1b4d7d_100%)]",
      content: (
        <div className="flex flex-col items-center gap-2.5">
          {[0.15, 0.35, 0.6, 1].map((opacity) => (
            <Image
              key={opacity}
              src="/footer-logo.svg"
              alt=""
              width={1200}
              height={148}
              className="h-[22px] w-auto transition-transform duration-500 group-hover:translate-x-1"
              style={{ opacity }}
            />
          ))}
        </div>
      ),
    },
    {
      label: t("Stage visuals"),
      caption: t("Key visuals, stage screens"),
      content: (
        <FigmaImage
          src="/images/services/visual-motion/stage-visuals.png"
          alt=""
          crop={{ m00: 0.84, m11: 0.89, m02: 0.08, m12: 0.06 }}
          sizes="(min-width: 1024px) 405px, 92vw"
          className="transition-transform duration-700 group-hover:scale-[1.04]"
        />
      ),
    },
    {
      label: t("Pitch decks"),
      caption: t("Decks, investor materials"),
      content: (
        <FigmaImage
          src="/images/services/visual-motion/pitch-decks.png"
          alt=""
          crop={{ m00: 1, m11: 0.79, m02: 0, m12: 0.11 }}
          sizes="(min-width: 1024px) 405px, 92vw"
          className="transition-transform duration-700 group-hover:scale-[1.04]"
        />
      ),
    },
  ];

  return (
    <div className={sectionInner}>
      <SectionIntro eyebrow={feature.eyebrow} title={twoLine(...feature.title)} align="center" />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((tile, index) => (
          <li key={tile.label}>
            <Reveal offset={40} delay={0.04 * index} className="h-full">
              <SystemTile label={tile.label} caption={tile.caption} visualClassName={tile.visualClassName}>
                {tile.content}
              </SystemTile>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

async function Situations({ feature }: { feature: Extract<ServiceFeature, { kind: "situations" }> }) {
  const t = await getT();
  return (
    <div className={sectionInner}>
      <SectionIntro
        eyebrow={feature.eyebrow}
        title={twoLine(...feature.title)}
        copy={feature.copy}
        align="center"
      />
      <ul className="grid gap-4 md:grid-cols-3 md:items-end">
        {feature.items.map((item, index) => (
          <li key={item.title}>
            <Reveal offset={50} delay={0.06 * index}>
              <article
                className={cn(
                  "relative isolate flex flex-col gap-7 overflow-hidden rounded-[14px] px-7 py-10 sm:px-9",
                  item.featured
                    ? "border border-white/[0.07] pt-14 text-white shadow-[0_30px_60px_-20px_rgba(3,13,20,0.25)]"
                    : "bg-[#f3f6f9] text-navy",
                )}
                style={item.featured ? darkCardStyle("growth") : undefined}
              >
                {item.featured ? (
                  <span
                    aria-hidden
                    className="bg-glow-line pointer-events-none absolute top-0 left-9 h-px w-[200px]"
                  />
                ) : null}
                <h3 className="text-[28px] font-normal leading-[1.1] tracking-[-0.015em] sm:text-[32px]">
                  {item.title}
                </h3>
                <p className={cn("text-copy", item.featured ? "text-body" : "text-ink-soft")}>
                  {item.description}
                </p>
                <ul
                  className={cn(
                    "flex flex-col gap-3.5 border-t pt-6",
                    item.featured ? "border-white/[0.12]" : "border-navy/10",
                  )}
                >
                  {item.includes.map((line) => (
                    <li key={line} className="flex items-center gap-2.5 text-copy">
                      <span
                        aria-hidden
                        className={cn(
                          "text-[14px] font-semibold",
                          item.featured ? "text-accent" : "text-[#0071d6]",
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
                  className={
                    item.featured
                      ? buttonStyles({
                          variant: "cta",
                          className: `h-[46px] self-start px-[22px] text-[15px] font-semibold ${FIGMA_CTA_CLASS}`,
                        })
                      : cn(darkButtonClass, "self-start")
                  }
                >
                  {t("Discuss this")}
                </Link>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ServiceFeatureSection({ feature }: { feature: ServiceFeature }) {
  return (
    <section aria-label={feature.eyebrow} className="bg-white">
      {feature.kind === "moments" ? <Moments feature={feature} /> : null}
      {feature.kind === "channels" ? <Channels feature={feature} /> : null}
      {feature.kind === "types" ? <Types feature={feature} /> : null}
      {feature.kind === "system" ? <System feature={feature} /> : null}
      {feature.kind === "situations" ? <Situations feature={feature} /> : null}
    </section>
  );
}
