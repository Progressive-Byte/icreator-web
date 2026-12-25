import { getT } from "@/lib/i18n/server";
import Link from "@/components/i18n/LocaleLink";
import { TextReveal } from "@/components/ui/TextReveal";
import {
  Breadcrumbs,
  HeroPill,
  accentDark,
  glassButtonClass,
  h1Class,
} from "@/components/sections/shared/primitives";
import { ServiceVisual } from "@/components/sections/shared/ServiceBlocks";
import { FIGMA_CTA_CLASS, buttonStyles } from "@/components/ui/Button";
import { LoadingLabel, Skeleton, SkeletonText } from "@/components/ui/Skeleton";
import type { ServiceDetail } from "@/lib/content/service-details";
import type { ServiceEntry } from "@/lib/content/services";

function FactChip({
  value,
  label,
  labelTone = "text-[#b5bbbf]",
  onPhoto = false,
  className,
}: {
  value: string;
  label: string;
  labelTone?: string;
  /** Darker, so it reads over any picture. */
  onPhoto?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`absolute flex flex-col gap-0.5 rounded-[14px] border border-white/[0.12] ${onPhoto ? "bg-navy/80" : "bg-navy/60"} px-[18px] py-[14px] shadow-[0_16px_32px_-8px_rgba(0,0,0,0.3)] backdrop-blur-[24px] ${className ?? ""}`}
    >
      <p className="whitespace-nowrap text-[22px] font-normal leading-[1.2] tracking-[-0.01em] text-white sm:text-[28px]">
        {value}
      </p>
      <p className={`whitespace-nowrap text-[12px] leading-[1.4] ${labelTone}`}>
        {label}
      </p>
    </div>
  );
}

const heroShellClass =
  "bg-hero-sweep relative isolate mx-auto mt-4 flex w-shell flex-col gap-12 overflow-hidden rounded-[24px] px-5 pt-32 pb-8 sm:mt-6 sm:px-8 sm:pt-40 lg:flex-row lg:items-center lg:gap-16 lg:pt-[152px] lg:pr-[max(40px,calc((100%_-_1360px)/2))] lg:pb-16 lg:pl-[max(72px,calc((100%_-_1296px)/2))]";

/**
 * Shared shell shown for a moment while a service page streams in: the same hero panel,
 * with quiet placeholders where the breadcrumbs, title, copy and buttons will sit.
 */
export function ServiceDetailHeroSkeleton() {
  return (
    <section aria-busy="true" className={`${heroShellClass} lg:min-h-[640px]`}>
      <LoadingLabel>Loading service</LoadingLabel>
      <div aria-hidden className="flex min-w-0 flex-1 flex-col items-start gap-7">
        <Skeleton tone="dark" className="h-4 w-48 rounded-full" />
        <Skeleton tone="dark" className="h-8 w-40 rounded-full" />
        <span className="flex w-full flex-col gap-3">
          <Skeleton tone="dark" className="h-12 w-4/5 max-w-[520px] rounded-xl sm:h-16" />
          <Skeleton tone="dark" className="h-12 w-3/5 max-w-[420px] rounded-xl sm:h-16" />
        </span>
        <SkeletonText tone="dark" lines={3} className="max-w-[500px]" lineClassName="h-5" />
        <span className="flex flex-wrap gap-3 pt-2">
          <Skeleton tone="dark" className="h-[46px] w-44 rounded-lg" />
          <Skeleton tone="dark" className="h-[46px] w-36 rounded-lg" />
        </span>
      </div>
      <Skeleton
        tone="dark"
        className="aspect-[7/8] w-full rounded-[20px] lg:w-[440px] lg:shrink-0 xl:w-[560px]"
      />
    </section>
  );
}

export async function ServiceDetailHero({
  service,
  detail,
}: {
  service: ServiceEntry;
  detail: ServiceDetail;
}) {
  const t = await getT();
  const { hero } = detail;
  // Art width as a share of the 560px Figma card (360px normally, 450px for events).
  const artWidth = `${(((hero.artSize ?? 360) / 560) * 100).toFixed(2)}%`;
  const artTop = hero.artSize === 450 ? "top-[42.81%]" : "top-[45.63%]";

  return (
    <section id="top" aria-label={service.title} className={heroShellClass}>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-7">
        <Breadcrumbs
          className="hero-drop"
          items={[
            { label: t("Home"), href: "/" },
            { label: t("Services"), href: "/services" },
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
          className={`${h1Class} lg:text-heading lg:tracking-[-0.04em] min-[1400px]:whitespace-nowrap`}
        />

        <p className="hero-enter max-w-[500px] text-copy-lg font-light text-[#dce3ea] [animation-delay:300ms]">
          {hero.copy}
        </p>

        <div className="hero-enter flex flex-wrap gap-3 pt-2 [animation-delay:420ms]">
          <Link
            href="#book"
            className={buttonStyles({
              variant: "cta",
              className: `h-[46px] px-[22px] text-[15px] font-semibold ${FIGMA_CTA_CLASS}`,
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
          bordered={false}
          sizes="(min-width: 1280px) 560px, (min-width: 1024px) 440px, 92vw"
          className="aspect-[7/8] w-full"
          artClassName={`left-[82.14%] ${artTop} h-auto -translate-x-1/2 -translate-y-1/2`}
          artStyle={{ width: artWidth }}
        />
        <FactChip
          value={hero.facts[0].value}
          label={hero.facts[0].label}
          onPhoto={Boolean(service.cover)}
          className="top-4 left-4 sm:top-6 sm:left-6"
        />
        <FactChip
          value={hero.facts[1].value}
          label={hero.facts[1].label}
          onPhoto={Boolean(service.cover)}
          labelTone="text-[#dce3ea]"
          className="bottom-4 left-4 sm:bottom-[15px] sm:left-6"
        />
      </div>
    </section>
  );
}
