import { getT } from "@/lib/i18n/server";
import Image from "next/image";
import Link from "@/components/i18n/LocaleLink";
import { ArrowUpRight } from "lucide-react";
import {
  HeroPill,
  SectionIntro,
  accentDark,
  eyebrowClass,
  h1Class,
  shellClass,
  twoLine,
} from "@/components/sections/shared/primitives";
import { FigmaImage } from "@/components/ui/FigmaImage";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCover } from "@/components/ui/ServiceCover";
import { artBlend, darkCardStyle, serviceSurfaces } from "@/components/ui/service-surfaces";
import { TextReveal } from "@/components/ui/TextReveal";
import type { TextSegment } from "@/lib/split-text";
import { cn } from "@/lib/utils";
import type { AboutBeliefContent, AboutContent, ServiceEntry } from "@/types";

const inner =
  "mx-auto flex w-shell flex-col px-2 sm:px-8 lg:px-[max(72px,calc((100%_-_1296px)/2))]";

function headingSegments(heading: string, accent: string, accentStyle: boolean): TextSegment[] {
  if (!accent.trim()) return [{ text: heading }];
  return [
    { text: heading },
    { text: "", break: true },
    { text: accent, ...(accentStyle ? { accent: true } : {}) },
  ];
}

export async function AboutHero({ content }: { content: AboutContent["hero"] }) {
  const t = await getT();
  return (
    <section
      id="top"
      aria-label={t("About iCreator")}
      className="bg-hero-sweep relative isolate mx-auto mt-4 flex w-shell flex-col items-center gap-12 overflow-hidden rounded-[24px] px-4 pt-32 pb-4 sm:mt-6 sm:px-8 sm:pt-40 sm:pb-8 lg:gap-[72px] lg:px-[max(40px,calc((100%_-_1360px)/2))] lg:pt-[176px] lg:pb-10"
    >
      <div className="flex flex-col items-center gap-7 px-2 text-center">
        <HeroPill className="hero-drop">{content.eyebrow}</HeroPill>
        <TextReveal
          as="h1"
          trigger="mount"
          delay={0.1}
          stagger={0.016}
          segments={headingSegments(content.heading, content.accent, true)}
          accentClassName={accentDark}
          className={h1Class}
        />
        <p className="hero-enter max-w-[560px] text-copy-lg font-light text-body [animation-delay:300ms]">
          {content.paragraph}
        </p>
      </div>

      <div className="hero-enter relative h-[260px] w-full overflow-hidden rounded-[16px] [animation-delay:450ms] sm:h-[400px] lg:h-[562px]">
        <FigmaImage
          src={content.image.src}
          alt={content.image.alt}
          crop={content.image.crop}
          priority
          sizes="(min-width: 1440px) 1312px, 94vw"
        />
      </div>
    </section>
  );
}

export async function WhoWeAreSection({ content }: { content: AboutContent["whoWeAre"] }) {
  const t = await getT();
  return (
    <section aria-label={t("Who we are")} className="bg-white">
      <div className={cn(inner, "gap-16 py-24 lg:gap-24 lg:py-32")}>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,632fr)_minmax(0,520fr)] lg:gap-24">
          <div className="flex flex-col gap-7">
            <Reveal offset={40}>
              <p className={cn(eyebrowClass, "text-ink-muted")}>{content.eyebrow}</p>
            </Reveal>
            <TextReveal
              as="h2"
              delay={0.1}
              stagger={0.01}
              segments={headingSegments(content.heading, content.accent, false)}
              className="text-balance text-[2rem] font-normal leading-[1.16] tracking-[-0.015em] text-navy sm:text-[2.5rem] lg:text-[44px]"
            />
            <Reveal offset={40} delay={0.15} className="flex flex-col gap-7">
              {content.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-copy-lg font-light text-ink-soft">
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>

          <MediaReveal className="w-full">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] shadow-[0_30px_60px_-20px_rgba(3,13,20,0.14)]">
              <FigmaImage
                src={content.image.src}
                alt={content.image.alt}
                crop={content.image.crop}
                sizes="(min-width: 1440px) 520px, (min-width: 1024px) 42vw, 94vw"
              />
            </div>
          </MediaReveal>
        </div>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {content.stats.map((stat, index) => (
            <Reveal
              key={`${stat.label}-${index}`}
              offset={30}
              delay={0.05 * index}
              className="flex flex-col gap-1.5 border-t border-navy/[0.12] pt-6 text-center"
            >
              <dt className="text-[3.5rem] font-light leading-none tracking-[-0.04em] text-accent lg:text-[80px]">
                {stat.value}
              </dt>
              <dd className="text-copy text-ink-soft">{stat.label}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function BeliefsSection({ content }: { content: AboutContent["beliefs"] }) {
  return (
    <section aria-label={content.eyebrow} className="bg-white">
      <div
        className={cn(
          shellClass,
          "bg-sweep flex flex-col gap-16 overflow-hidden rounded-[24px] px-5 py-20 sm:px-8 sm:py-24 lg:gap-[72px] lg:px-[max(72px,calc((100%_-_1296px)/2))] lg:py-[112px]",
        )}
      >
        <SectionIntro
          eyebrow={content.eyebrow}
          title={twoLine(content.heading, content.accent)}
          tone="dark"
          align="center"
        />
        <ul
          className={cn(
            "grid gap-4 md:gap-6",
            content.items.length === 2 || content.items.length === 4
              ? "md:grid-cols-2"
              : "md:grid-cols-3",
          )}
        >
          {content.items.map((belief, index) => (
            <li key={index}>
              <Reveal offset={50} delay={0.06 * index} className="h-full">
                <BeliefCard
                  belief={belief}
                  index={index}
                  besidePhoto={content.items.some((item) => item.cardStyle === "cover")}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A belief with a floating object above the text, or with the text at the foot of a photo. */
function BeliefCard({
  belief,
  index,
  besidePhoto,
}: {
  belief: AboutBeliefContent;
  index: number;
  /** Photo cards keep their text at the bottom, so the others in the row follow. */
  besidePhoto: boolean;
}) {
  const photo = belief.cardStyle === "cover" ? belief.photo : "";

  return (
    <article
      className="group relative isolate flex h-full flex-col gap-4 overflow-hidden rounded-[14px] border border-white/[0.07] transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none"
      style={darkCardStyle("belief")}
    >
      {photo ? (
        <ServiceCover
          cover={{ src: photo, focus: belief.focus }}
          tone="blue"
          sizes="(min-width: 1280px) 416px, (min-width: 768px) 32vw, 92vw"
        />
      ) : null}
      <span
        aria-hidden
        className="bg-glow-line pointer-events-none absolute top-0 left-8 h-px w-[150px]"
      />
      {photo ? <div aria-hidden className="min-h-[180px] flex-1" /> : null}
      {!photo && belief.image.src ? (
        <Image
          src={belief.image.src}
          alt=""
          width={176}
          height={176}
          className={cn("mx-8 mt-9 size-[88px] object-contain", artBlend(belief.image.src))}
        />
      ) : null}
      {/* The shade is as tall as the text, so any photo keeps it readable. */}
      <div
        className={cn(
          "relative flex flex-col gap-2.5 px-8 pb-9",
          photo
            ? "bg-[linear-gradient(0deg,rgba(2,12,19,0.9)_0%,rgba(2,12,19,0.84)_calc(100%-96px),rgba(2,12,19,0)_100%)] pt-24"
            : cn("pt-2", besidePhoto && "mt-auto"),
        )}
      >
        <p className="text-[14px] font-medium leading-[1.45] text-accent">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="text-[28px] font-normal leading-[1.2] tracking-[-0.01em] text-white">
          {belief.title}
        </h3>
        <p className="text-copy font-light text-body">{belief.description}</p>
      </div>
    </article>
  );
}

export async function ServiceAreasSection({
  content,
  services,
}: {
  content: AboutContent["serviceAreas"];
  services: ServiceEntry[];
}) {
  const t = await getT();
  return (
    <section aria-label={content.eyebrow} className="bg-white">
      <div className={cn(inner, "gap-14 pt-24 pb-12 lg:pt-32 lg:pb-16")}>
        <SectionIntro
          eyebrow={content.eyebrow}
          title={twoLine(content.heading, content.accent)}
          copy={content.copy}
          layout="split"
          headingGapClassName="gap-5"
        />

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6">
          {services.map((service, index) => (
            <li key={service.id} className="min-w-0">
              <Reveal offset={50} delay={0.04 * index} className="h-full">
                <Link
                  href={`/services/${service.id}`}
                  aria-label={t("{service}: view service", { service: service.title })}
                  className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-[#f3f6f9] transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_18px_36px_-20px_rgba(3,13,20,0.35)] focus-visible:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8FE8]"
                >
                  <div
                    className={cn(
                      "relative isolate flex h-[180px] max-w-none shrink-0 items-center justify-center overflow-hidden",
                      service.cover ? "w-full bg-[#dfe5ea]" : "w-[240px] bg-[#05070c]",
                    )}
                    style={
                      service.cover ? undefined : { backgroundImage: serviceSurfaces[service.tone] }
                    }
                  >
                    {service.cover ? (
                      <ServiceCover
                        cover={service.cover}
                        tone={service.tone}
                        sizes="(min-width: 1280px) 220px, (min-width: 768px) 32vw, 48vw"
                      />
                    ) : service.art ? (
                      <Image
                        src={service.art}
                        alt=""
                        width={1024}
                        height={1024}
                        sizes="200px"
                        className={cn(
                          "pointer-events-none absolute max-w-none object-contain",
                          artBlend(service.art),
                        )}
                        style={
                          service.tone === "green"
                            ? { width: 145, height: 145, left: 47.5, top: 14.6 }
                            : { width: 116, height: 116, left: 62, top: 32 }
                        }
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col gap-2 px-[22px] pt-[22px] pb-[26px]">
                    <p className="flex items-center justify-between text-[14px] font-medium leading-[1.45] text-[#0071d6]">
                      {service.index}
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 -translate-x-1 translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                      />
                    </p>
                    <h3 className="whitespace-pre-line text-[21px] font-normal leading-[1.2] tracking-[-0.01em] text-navy">
                      {/* These two break badly in the narrow card on their own. */}
                      {service.title === "Growth co-creation"
                        ? "Growth\nco\u2011creation"
                        : service.title === "Content system"
                          ? "Content\nsystem"
                          : service.title}
                    </h3>
                    <p className="text-[14px] leading-[1.45] text-ink-soft">
                      {service.shortDescription}
                    </p>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function TeamSection({ content }: { content: AboutContent["team"] }) {
  const t = await getT();
  return (
    <section aria-label={t("Alliance Team")} className="bg-white">
      <div className={cn(inner, "gap-14 pt-12 pb-24 lg:pt-24 lg:pb-32")}>
        <SectionIntro
          eyebrow={content.eyebrow}
          title={twoLine(content.heading, content.accent)}
          copy={content.copy}
          layout="split"
          headingGapClassName="gap-5"
        />

        {/* Below lg the roles become a swipeable row of portrait cards that bleeds to the screen
            edges (the next card peeks in), instead of five full-width portraits stacked on top of
            each other. From lg up they sit in one row of five. */}
        <ul className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
          {content.members.map((member, index) => (
            <li
              key={`${member.role}-${index}`}
              className="w-[64%] max-w-[260px] shrink-0 snap-start sm:w-[36%] lg:w-auto lg:max-w-none"
            >
              <Reveal offset={50} delay={0.05 * index} className="group flex flex-col gap-4">
                {member.cardStyle === "cover" && member.photo ? (
                  <div className="relative aspect-[230.4/368] w-full overflow-hidden rounded-[14px] bg-[#dfe5ea]">
                    <Image
                      src={member.photo}
                      alt={member.role}
                      fill
                      sizes="(min-width: 1024px) 231px, (min-width: 640px) 36vw, 64vw"
                      style={{ objectPosition: `${member.focus.x}% ${member.focus.y}%` }}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                ) : (
                  <div
                    className="relative aspect-[230.4/368] w-full overflow-hidden rounded-[14px]"
                    style={{ backgroundColor: member.color }}
                  >
                    {member.image.src ? (
                      <FigmaImage
                        src={member.image.src}
                        alt={member.image.alt || member.role}
                        crop={member.image.crop}
                        sizes="(min-width: 1024px) 231px, (min-width: 640px) 36vw, 64vw"
                        className="transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                    ) : null}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0"
                      style={{ backgroundColor: member.color, opacity: 0.2 }}
                    />
                  </div>
                )}
                <div className="flex flex-col gap-1">
                  <h3 className="text-[19px] leading-[1.2] tracking-[-0.01em] text-navy sm:text-[22px]">
                    {member.role}
                  </h3>
                  <p className="text-[14px] leading-[1.45] text-[#0071d6]">{member.tag}</p>
                  <div className="pt-1.5">
                    <p className="text-[14px] leading-[1.45] text-ink-soft">{member.bio}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
