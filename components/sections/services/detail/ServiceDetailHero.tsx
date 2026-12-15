import Link from "next/link";
import { TextReveal } from "@/components/ui/TextReveal";
import {
  Breadcrumbs,
  HeroPill,
  accentDark,
  glassButtonClass,
  h1Class,
} from "@/components/sections/shared/primitives";
import { ServiceVisual } from "@/components/sections/shared/ServiceBlocks";
import { buttonStyles } from "@/components/ui/Button";
import type { ServiceDetail } from "@/lib/content/service-details";
import type { ServiceEntry } from "@/lib/content/services";

function FactChip({
  value,
  label,
  className,
}: {
  value: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`absolute flex flex-col gap-0.5 rounded-[14px] border border-white/[0.12] bg-navy/60 px-[18px] py-[14px] shadow-[0_16px_16px_rgba(0,0,0,0.3)] backdrop-blur-[12px] ${className ?? ""}`}
    >
      <p className="whitespace-nowrap text-[22px] leading-[1.2] tracking-[-0.01em] text-white sm:text-[28px]">
        {value}
      </p>
      <p className="whitespace-nowrap text-[12px] leading-[1.4] text-[#dce3ea]">
        {label}
      </p>
    </div>
  );
}

const heroShellClass =
  "bg-hero-sweep relative isolate mx-auto mt-4 flex w-[calc(100%-2rem)] flex-col gap-12 overflow-hidden rounded-[24px] px-5 pt-32 pb-8 sm:mt-7 sm:w-[97%] sm:px-8 sm:pt-40 lg:flex-row lg:items-center lg:gap-16 lg:pt-[152px] lg:pr-[max(40px,calc((100%_-_1312px)/2))] lg:pb-16 lg:pl-[max(72px,calc((100%_-_1250px)/2))]";

/**
 * Shared shell shown for a moment while a service page streams in: the same hero panel,
 * with quiet placeholders where the breadcrumbs, title, copy and buttons will sit.
 */
export function ServiceDetailHeroSkeleton() {
  return (
    <section aria-hidden className={`${heroShellClass} lg:min-h-[640px]`}>
      <div className="flex min-w-0 flex-1 animate-pulse flex-col items-start gap-7">
        <span className="h-4 w-48 rounded-full bg-white/10" />
        <span className="h-8 w-40 rounded-full bg-white/10" />
        <span className="flex w-full flex-col gap-3">
          <span className="h-12 w-4/5 max-w-[520px] rounded-xl bg-white/10 sm:h-16" />
          <span className="h-12 w-3/5 max-w-[420px] rounded-xl bg-white/[0.07] sm:h-16" />
        </span>
        <span className="h-16 w-full max-w-[500px] rounded-xl bg-white/[0.06]" />
        <span className="flex gap-3 pt-2">
          <span className="h-[46px] w-44 rounded-lg bg-white/10" />
          <span className="h-[46px] w-36 rounded-lg bg-white/[0.06]" />
        </span>
      </div>
      <div className="hidden flex-1 lg:block" />
    </section>
  );
}

export function ServiceDetailHero({
  service,
  detail,
}: {
  service: ServiceEntry;
  detail: ServiceDetail;
}) {
  const { hero } = detail;
  // Art width as a share of the 560px Figma card (360px normally, 450px for events).
  const artWidth = `${(((hero.artSize ?? 360) / 560) * 100).toFixed(2)}%`;

  return (
    <section id="top" aria-label={service.title} className={heroShellClass}>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-7">
        <Breadcrumbs
          className="hero-drop"
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
        />
        <HeroPill className="hero-drop [animation-delay:60ms]">
          {detail.pill}
        </HeroPill>

        <TextReveal
          as="h1"
          trigger="mount"
          delay={0.1}
          stagger={0.016}
          segments={[
            { text: hero.title[0] },
            { text: "", break: true },
            { text: hero.title[1], accent: true },
          ]}
          accentClassName={accentDark}
          className={`${h1Class} lg:text-heading lg:tracking-[-0.04em]`}
        />

        <p className="hero-enter max-w-[500px] text-copy-lg font-light text-[#dce3ea] [animation-delay:300ms]">
          {hero.copy}
        </p>

        <div className="hero-enter flex flex-wrap gap-3 pt-2 [animation-delay:420ms]">
          <Link
            href="#book"
            className={buttonStyles({
              variant: "cta",
              className: "h-[46px] px-[22px] text-[15px] font-semibold",
            })}
          >
            {hero.primary}
          </Link>
          <Link
            href={`/work?category=${encodeURIComponent(detail.workCategory)}`}
            className={glassButtonClass}
          >
            {hero.secondary}
          </Link>
        </div>
      </div>

      <div className="hero-enter group relative w-full [animation-delay:260ms] lg:w-[440px] lg:shrink-0 xl:w-[560px]">
        <ServiceVisual
          service={service}
          className="aspect-[7/8] w-full"
          artClassName="left-[82%] top-[45.6%] h-auto -translate-x-1/2 -translate-y-1/2"
          artStyle={{ width: artWidth }}
        />
        <FactChip
          value={hero.facts[0].value}
          label={hero.facts[0].label}
          className="top-4 left-4 sm:top-6 sm:left-6"
        />
        <FactChip
          value={hero.facts[1].value}
          label={hero.facts[1].label}
          className="bottom-4 left-4 sm:bottom-6 sm:left-6"
        />
      </div>
    </section>
  );
}
