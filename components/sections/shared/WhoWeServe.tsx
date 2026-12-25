import { getT } from "@/lib/i18n/server";
import Image from "next/image";
import Link from "@/components/i18n/LocaleLink";
import { FIGMA_CTA_CLASS, buttonStyles } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { logoRows } from "@/lib/content/client-logos";
import { cn } from "@/lib/utils";
import type { ClientLogo } from "@/types";
import { SectionIntro, twoLine } from "./primitives";

/**
 * Logos are sized to a common visual area rather than a common height, so wide wordmarks and
 * square marks carry similar weight: height = sqrt(area / aspect), capped for tall marks.
 * Rendered size follows --logo-scale (set per breakpoint below).
 */
const LOGO_AREA = 3400;
const LOGO_MAX_HEIGHT = 56;

async function ClientLogoMark({ name, src, aspect }: ClientLogo) {
  const t = await getT();
  const height = Math.min(Math.sqrt(LOGO_AREA / aspect), LOGO_MAX_HEIGHT);
  const width = height * aspect;

  return (
    <Image
      src={src}
      alt={!name || name === "Client" ? t("Client logo") : name}
      width={Math.round(width)}
      height={Math.round(height)}
      unoptimized
      draggable={false}
      className="block shrink-0 select-none object-contain"
      style={{
        width: `calc(${width.toFixed(1)}px * var(--logo-scale))`,
        height: `calc(${height.toFixed(1)}px * var(--logo-scale))`,
      }}
    />
  );
}

/** Rows of equal height that move in alternating directions. */
async function LogoTicker({
  rows,
  gap,
  fade,
  className,
}: {
  rows: ClientLogo[][];
  gap: number;
  fade: number;
  className: string;
}) {
  const t = await getT();
  return (
    <div aria-label={t("Teams we have worked with")} className={cn("w-full flex-col", className)}>
      {rows.map((row, index) => (
        <Marquee
          key={index}
          speed={30}
          gap={gap}
          fade={fade}
          pauseOnHover={false}
          direction={index % 2 === 1 ? "right" : "left"}
          className="flex h-[calc(72px*var(--logo-scale))] items-center"
        >
          {row.map((logo) => (
            <ClientLogoMark key={logo.src} {...logo} />
          ))}
        </Marquee>
      ))}
    </div>
  );
}

type WhoWeServeProps = {
  title: [string, string];
  /** Short labels under the heading; none by default. */
  tags?: string[];
  logos: ClientLogo[];
  ctaLabel: string;
  ctaHref?: string;
  variant?: "default" | "about";
  className?: string;
};

export async function WhoWeServe({
  title,
  tags = [],
  logos,
  ctaLabel,
  ctaHref = "/contact",
  variant = "default",
  className,
}: WhoWeServeProps) {
  const t = await getT();
  const about = variant === "about";
  const rows = logoRows(logos);

  return (
    <section aria-label={t("Who we serve")} className={cn("bg-white", className)}>
      <div
        className={cn(
          "flex flex-col items-center",
          about ? "gap-14 py-32" : "gap-12 py-16 sm:py-24 lg:gap-14 lg:py-[160px]",
        )}
      >
        <div className="px-5 sm:px-8">
          <SectionIntro title={twoLine(...title)} align="center" />
        </div>

        {tags.length > 0 ? (
          <Reveal offset={40} delay={0.1} className="px-5 sm:px-8">
            <ul className="flex max-w-[900px] flex-wrap justify-center gap-2.5">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-[#f3f6f9] px-[18px] py-2.5 text-[15px] font-medium leading-none text-navy"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}

        {/* Logo ticker: every brand is in exactly one row, so all of them pass by quickly. */}
        {rows.length > 0 ? (
          <Reveal offset={40} delay={0.15} className="w-full">
            <LogoTicker
              rows={rows}
              gap={64}
              fade={12}
              className="hidden gap-3 [--logo-scale:1] md:flex 2xl:mx-auto 2xl:w-[85%]"
            />
            <LogoTicker
              rows={rows}
              gap={36}
              fade={10}
              className="flex gap-1.5 [--logo-scale:0.72] md:hidden"
            />
          </Reveal>
        ) : null}

        <Reveal offset={30} delay={0.2}>
          <Link
            href={ctaHref}
            className={buttonStyles({
              variant: "cta",
              className: cn(
                "h-[46px] px-[22px] text-[15px] font-semibold",
                about && FIGMA_CTA_CLASS,
              ),
            })}
          >
            {ctaLabel}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
