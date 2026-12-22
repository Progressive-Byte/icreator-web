import Image from "next/image";
import Link from "next/link";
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
import { darkCardStyle, serviceSurfaces } from "@/components/ui/service-surfaces";
import { TextReveal } from "@/components/ui/TextReveal";
import { beliefs, serviceAreaNotes, team, whoWeAreStats } from "@/lib/content/about";
import { cn } from "@/lib/utils";
import type { ServiceEntry } from "@/types";

const inner =
  "mx-auto flex w-shell flex-col px-2 sm:px-8 lg:px-[max(72px,calc((100%_-_1296px)/2))]";

export function AboutHero() {
  return (
    <section
      id="top"
      aria-label="About iCreator"
      className="bg-hero-sweep relative isolate mx-auto mt-4 flex w-shell flex-col items-center gap-12 overflow-hidden rounded-[24px] px-4 pt-32 pb-4 sm:mt-6 sm:px-8 sm:pt-40 sm:pb-8 lg:gap-[72px] lg:px-[max(40px,calc((100%_-_1360px)/2))] lg:pt-[176px] lg:pb-10"
    >
      <div className="flex flex-col items-center gap-7 px-2 text-center">
        <HeroPill className="hero-drop">
          About <span className="normal-case">i</span>Creator
        </HeroPill>
        <TextReveal
          as="h1"
          trigger="mount"
          delay={0.1}
          stagger={0.016}
          segments={[{ text: "Strategic growth partner" }, { text: "", break: true }, { text: "for sci-tech brands.", accent: true }]}
          accentClassName={accentDark}
          className={h1Class}
        />
        <p className="hero-enter max-w-[560px] text-copy-lg font-light text-body [animation-delay:300ms]">
          We help technology and innovation companies turn complex technology, products and
          commercial value into a brand people understand, trust and choose.
        </p>
      </div>

      <div className="hero-enter relative h-[260px] w-full overflow-hidden rounded-[16px] [animation-delay:450ms] sm:h-[400px] lg:h-[562px]">
        <FigmaImage
          src="/images/about/hero-team.jpg"
          alt="The iCreator team in a working session"
          priority
          sizes="(min-width: 1440px) 1312px, 94vw"
        />
      </div>
    </section>
  );
}

export function WhoWeAreSection() {
  return (
    <section aria-label="Who we are" className="bg-white">
      <div className={cn(inner, "gap-16 py-24 lg:gap-24 lg:py-32")}>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,632fr)_minmax(0,520fr)] lg:gap-24">
          <div className="flex flex-col gap-7">
            <Reveal offset={40}>
              <p className={cn(eyebrowClass, "text-ink-muted")}>Who we are</p>
            </Reveal>
            <TextReveal
              as="h2"
              delay={0.1}
              stagger={0.01}
              segments={[
                { text: "We set the direction with you," },
                { text: "", break: true },
                { text: "then build it together." },
              ]}
              className="text-balance text-[2rem] font-normal leading-[1.16] tracking-[-0.015em] text-navy sm:text-[2.5rem] lg:text-[44px]"
            />
            <Reveal offset={40} delay={0.15} className="flex flex-col gap-7">
              <p className="text-copy-lg font-light text-ink-soft">
                We define the brand direction together with our clients, turn strategy into
                content and communication action, and keep building brand equity through staged
                reviews.
              </p>
              <p className="text-copy-lg font-light text-ink-soft">
                One project lead coordinates strategy, PR, content and visual work. We do not stop
                at delivering a plan, and we do not treat growth as exposure alone.
              </p>
            </Reveal>
          </div>

          <MediaReveal className="w-full">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] shadow-[0_30px_60px_-20px_rgba(3,13,20,0.14)]">
              <FigmaImage
                src="/images/about/founders.jpg"
                alt="The iCreator founders"
                sizes="(min-width: 1440px) 520px, (min-width: 1024px) 42vw, 94vw"
              />
            </div>
          </MediaReveal>
        </div>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {whoWeAreStats.map((stat, index) => (
            <Reveal
              key={stat.label}
              offset={30}
              delay={0.05 * index}
              className="flex flex-col gap-1.5 border-t border-navy/[0.12] pt-6"
            >
              <dt className="text-[3.5rem] font-light leading-none tracking-[-0.04em] text-navy lg:text-[80px]">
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

export function BeliefsSection() {
  return (
    <section aria-label="What we believe" className="bg-white">
      <div
        className={cn(
          shellClass,
          "bg-sweep flex flex-col gap-16 overflow-hidden rounded-[24px] px-5 py-20 sm:px-8 sm:py-24 lg:gap-[72px] lg:px-[max(72px,calc((100%_-_1296px)/2))] lg:py-[112px]",
        )}
      >
        <SectionIntro
          eyebrow="What we believe"
          title={twoLine("Three things", "we hold on to.")}
          tone="dark"
          align="center"
        />
        <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
          {beliefs.map((belief, index) => (
            <li key={belief.title}>
              <Reveal offset={50} delay={0.06 * index} className="h-full">
                <article
                  className="relative isolate flex h-full flex-col gap-4 overflow-hidden rounded-[14px] border border-white/[0.07] px-8 py-9 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none"
                  style={darkCardStyle("belief")}
                >
                  <span
                    aria-hidden
                    className="bg-glow-line pointer-events-none absolute top-0 left-8 h-px w-[150px]"
                  />
                  <Image
                    src={belief.icon}
                    alt=""
                    width={176}
                    height={176}
                    className="size-[88px] object-contain mix-blend-screen"
                  />
                  <div className="flex flex-col gap-2.5 pt-2">
                    <p className="text-[14px] font-medium leading-[1.45] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="text-[28px] font-normal leading-[1.2] tracking-[-0.01em] text-white">
                      {belief.title}
                    </h3>
                    <p className="text-copy font-light text-body">{belief.description}</p>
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

export function ServiceAreasSection({ services }: { services: ServiceEntry[] }) {
  return (
    <section aria-label="What we do" className="bg-white">
      <div className={cn(inner, "gap-14 pt-24 pb-12 lg:pt-32 lg:pb-16")}>
        <SectionIntro
          eyebrow="What we do"
          title={twoLine("One team,", "six service areas.")}
          copy="Five specialist areas plus custom growth co-creation, all coordinated by one project lead."
          layout="split"
          headingGapClassName="gap-5"
        />

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6">
          {services.map((service, index) => (
            <li key={service.id} className="min-w-0">
              <Reveal offset={50} delay={0.04 * index} className="h-full">
                <Link
                  href={`/services/${service.id}`}
                  aria-label={`${service.title}: view service`}
                  className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-[#f3f6f9] transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_18px_36px_-20px_rgba(3,13,20,0.35)] focus-visible:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8FE8]"
                >
                  <div
                    className="relative isolate flex h-[180px] w-[240px] max-w-none shrink-0 items-center justify-center overflow-hidden bg-[#05070c]"
                    style={{ backgroundImage: serviceSurfaces[service.tone] }}
                  >
                    <Image
                      src={service.art}
                      alt=""
                      width={1024}
                      height={1024}
                      sizes="200px"
                      className="pointer-events-none absolute max-w-none object-contain mix-blend-screen"
                      style={
                        service.tone === "green"
                          ? { width: 145, height: 145, left: 47.5, top: 14.6 }
                          : { width: 116, height: 116, left: 62, top: 32 }
                      }
                    />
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
                      {service.id === "growth-co-creation"
                        ? "Growth\nco\u2011creation"
                        : service.id === "content-system"
                          ? "Content\nsystem"
                          : service.title}
                    </h3>
                    <p className="text-[14px] leading-[1.45] text-ink-soft">
                      {serviceAreaNotes[service.id] ?? service.description}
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

export function TeamSection() {
  return (
    <section aria-label="Alliance Team" className="bg-white">
      <div className={cn(inner, "gap-14 pt-12 pb-24 lg:pt-24 lg:pb-32")}>
        <SectionIntro
          eyebrow="Alliance Team"
          title={twoLine("The roles", "you will work with.")}
          copy="One overall lead and a fixed cross-functional team stay with you, so you never re-brief from scratch."
          layout="split"
          headingGapClassName="gap-5"
        />

        {/* Below lg the roles become a swipeable row of portrait cards that bleeds to the screen
            edges (the next card peeks in), instead of five full-width portraits stacked on top of
            each other. From lg up they sit in one row of five. */}
        <ul className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
          {team.map((member, index) => (
            <li key={member.role} className="w-[64%] max-w-[260px] shrink-0 snap-start sm:w-[36%] lg:w-auto lg:max-w-none">
              <Reveal offset={50} delay={0.05 * index} className="group flex flex-col gap-4">
                <div
                  className="relative aspect-[230.4/368] w-full overflow-hidden rounded-[14px]"
                  style={{ backgroundColor: member.color }}
                >
                  <FigmaImage
                    src={member.image}
                    alt={member.role}
                    crop={member.crop}
                    sizes="(min-width: 1024px) 231px, (min-width: 640px) 36vw, 64vw"
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0"
                    style={{ backgroundColor: member.color, opacity: 0.2 }}
                  />
                </div>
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
