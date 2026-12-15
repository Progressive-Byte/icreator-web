import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  HeroPill,
  SectionIntro,
  accentDark,
  darkCardBackground,
  eyebrowClass,
  h1Class,
  shellClass,
  twoLine,
} from "@/components/sections/shared/primitives";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { beliefs, serviceAreaNotes, team, whoWeAreStats } from "@/lib/content/about";
import { services } from "@/lib/content/services";
import { cn } from "@/lib/utils";

const inner =
  "mx-auto flex w-[calc(100%-2rem)] flex-col gap-12 px-2 sm:w-[97%] sm:px-8 lg:gap-14 lg:px-[max(72px,calc((100%_-_1250px)/2))]";

export function AboutHero() {
  return (
    <section
      id="top"
      aria-label="About iCreator"
      className="bg-hero-sweep relative isolate mx-auto mt-4 flex w-[calc(100%-2rem)] flex-col items-center gap-12 overflow-hidden rounded-[24px] px-4 pt-32 pb-4 sm:mt-7 sm:w-[97%] sm:px-8 sm:pt-40 sm:pb-8 lg:gap-[72px] lg:px-[max(40px,calc((100%_-_1312px)/2))] lg:pt-[176px] lg:pb-10"
    >
      <div className="flex flex-col items-center gap-7 px-2 text-center">
        <HeroPill className="hero-drop">About iCreator</HeroPill>
        <TextReveal
          as="h1"
          trigger="mount"
          delay={0.1}
          stagger={0.016}
          segments={[{ text: "Strategic growth partner" }, { text: "", break: true }, { text: "for sci-tech brands.", accent: true }]}
          accentClassName={accentDark}
          className={h1Class}
        />
        <p className="hero-enter max-w-[560px] text-copy-lg font-light text-[#dce3ea] [animation-delay:300ms]">
          We help technology and innovation companies turn complex technology, products and
          commercial value into a brand people understand, trust and choose.
        </p>
      </div>

      <div className="hero-enter relative h-[260px] w-full overflow-hidden rounded-[16px] [animation-delay:450ms] sm:h-[400px] lg:h-[562px]">
        <Image
          src="/images/about/hero-team.png"
          alt="The iCreator team in a working session"
          fill
          priority
          sizes="(min-width: 1440px) 1312px, 94vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}

export function WhoWeAreSection() {
  return (
    <section aria-label="Who we are" className="bg-white">
      <div className={cn(inner, "py-24 lg:gap-20 lg:py-32")}>
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="flex max-w-[600px] flex-col gap-6">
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
              className="text-balance text-[2rem] font-normal leading-[1.1] tracking-[-0.02em] text-navy sm:text-[2.5rem] lg:text-[44px]"
            />
            <Reveal offset={40} delay={0.15} className="flex flex-col gap-5">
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

          <MediaReveal className="w-full lg:w-[440px] lg:shrink-0 xl:w-[520px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] shadow-[0_30px_60px_-20px_rgba(3,13,20,0.14)]">
              <Image
                src="/images/about/who-we-are.png"
                alt="An iCreator project lead in a client review"
                fill
                sizes="(min-width: 1280px) 520px, (min-width: 1024px) 440px, 94vw"
                className="object-cover"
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
              className="flex flex-col gap-2 border-t border-navy/[0.12] pt-6"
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
          "bg-sweep flex flex-col gap-12 overflow-hidden rounded-[24px] px-5 py-20 sm:px-8 sm:py-24 lg:gap-16 lg:px-[max(72px,calc((100%_-_1250px)/2))] lg:py-[112px]",
        )}
      >
        <SectionIntro
          eyebrow="What we believe"
          title={twoLine("Three things", "we hold on to.")}
          tone="dark"
          align="center"
        />
        <ul className="grid gap-4 md:grid-cols-3">
          {beliefs.map((belief, index) => (
            <li key={belief.title}>
              <Reveal offset={50} delay={0.06 * index} className="h-full">
                <article
                  className="relative flex h-full flex-col gap-5 overflow-hidden rounded-[14px] px-8 py-9 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none"
                  style={{ backgroundImage: darkCardBackground() }}
                >
                  <span
                    aria-hidden
                    className="bg-glow-line pointer-events-none absolute top-[-1px] left-8 h-px w-[160px]"
                  />
                  <Image
                    src={belief.icon}
                    alt=""
                    width={176}
                    height={176}
                    className="size-[88px] object-contain mix-blend-screen"
                  />
                  <p className="text-[14px] font-medium leading-[1.45] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="text-[24px] leading-[1.2] tracking-[-0.01em] text-white lg:text-[28px]">
                    {belief.title}
                  </h3>
                  <p className="text-copy font-light text-[#dce3ea]">{belief.description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ServiceAreasSection() {
  return (
    <section aria-label="What we do" className="bg-white">
      <div className={cn(inner, "pt-24 pb-12 lg:pt-32 lg:pb-16")}>
        <SectionIntro
          eyebrow="What we do"
          title={twoLine("One team,", "six service areas.")}
          copy="Five specialist areas plus custom growth co-creation, all coordinated by one project lead."
          layout="split"
        />

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6">
          {services.map((service, index) => (
            <li key={service.id}>
              <Reveal offset={50} delay={0.04 * index} className="h-full">
                <Link
                  href={`/services/${service.id}`}
                  aria-label={`${service.title}: view service`}
                  className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-[#f3f6f9] transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_18px_36px_-20px_rgba(3,13,20,0.35)] focus-visible:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8FE8]"
                >
                  <div className="relative aspect-[13/12] overflow-hidden">
                    <Image
                      src={`/images/about/services/${service.id}.jpg`}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 200px, (min-width: 768px) 33vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 px-4 pt-5 pb-6 sm:px-[22px] sm:pt-[22px] sm:pb-[26px]">
                    <p className="flex items-center justify-between text-[14px] font-medium leading-[1.45] text-[#0071d6]">
                      {service.index}
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 -translate-x-1 translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                      />
                    </p>
                    <h3 className="text-[18px] leading-[1.2] tracking-[-0.01em] text-navy sm:text-[21px]">
                      {service.title}
                    </h3>
                    <p className="text-[13px] leading-[1.45] text-ink-soft sm:text-[14px]">
                      {serviceAreaNotes[service.id]}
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
      <div className={cn(inner, "pt-12 pb-24 lg:pt-24 lg:pb-32")}>
        <SectionIntro
          eyebrow="Alliance Team"
          title={twoLine("The roles", "you will work with.")}
          copy="One overall lead and a fixed cross-functional team stay with you, so you never re-brief from scratch."
          layout="split"
        />

        <ul className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, index) => (
            <li key={member.role}>
              <Reveal offset={50} delay={0.05 * index} className="group flex flex-col gap-5">
                <div className="relative h-[340px] overflow-hidden rounded-[14px] bg-[#f3f6f9] lg:h-[368px]">
                  <Image
                    src={member.image}
                    alt={member.role}
                    fill
                    sizes="(min-width: 1024px) 300px, (min-width: 640px) 46vw, 92vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-[22px] leading-[1.2] tracking-[-0.01em] text-navy">{member.role}</h3>
                  <p className="text-[14px] leading-[1.45] text-[#0071d6]">{member.tag}</p>
                  <p className="text-[14px] leading-[1.45] text-ink-soft">{member.bio}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
