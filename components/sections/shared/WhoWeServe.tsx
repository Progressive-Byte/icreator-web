import Image from "next/image";
import Link from "next/link";
import { FIGMA_CTA_CLASS, buttonStyles } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { clientLogos, type ClientLogo } from "@/lib/content/client-logos";
import { cn } from "@/lib/utils";
import { SectionIntro, twoLine } from "./primitives";

const segments = [
  "AI",
  "Large models",
  "AI Agents",
  "SaaS",
  "Hard tech",
  "One-person AI companies",
];

/**
 * Logos are sized to a common visual area rather than a common height, so wide wordmarks and
 * square marks carry similar weight: height = sqrt(area / aspect), capped for tall marks.
 * Rendered size follows --logo-scale (set per breakpoint below).
 */
const LOGO_AREA = 3400;
const LOGO_MAX_HEIGHT = 56;

function ClientLogoMark({ name, src, aspect }: ClientLogo) {
  const height = Math.min(Math.sqrt(LOGO_AREA / aspect), LOGO_MAX_HEIGHT);
  const width = height * aspect;

  return (
    <Image
      src={src}
      alt={name === "Client" ? "Client logo" : name}
      width={Math.round(width)}
      height={Math.round(height)}
      unoptimized
      draggable={false}
      className="block shrink-0 select-none object-contain grayscale opacity-70 transition duration-300 hover:opacity-100 hover:grayscale-0"
      style={{
        width: `calc(${width.toFixed(1)}px * var(--logo-scale))`,
        height: `calc(${height.toFixed(1)}px * var(--logo-scale))`,
      }}
    />
  );
}

const logos = clientLogos;
const firstHalf = logos.slice(0, Math.ceil(logos.length / 2));
const secondHalf = logos.slice(Math.ceil(logos.length / 2));

type WhoWeServeProps = {
  title?: [string, string];
  showSegments?: boolean;
  ctaLabel: string;
  ctaHref?: string;
  variant?: "default" | "about";
  className?: string;
};

export function WhoWeServe({
  title = ["Built for sci-tech teams", "at every stage of growth."],
  showSegments = true,
  ctaLabel,
  ctaHref = "/contact",
  variant = "default",
  className,
}: WhoWeServeProps) {
  const about = variant === "about";

  return (
    <section aria-label="Who we serve" className={cn("bg-white", className)}>
      <div
        className={cn(
          "flex flex-col items-center",
          about ? "gap-14 py-32" : "gap-12 py-16 sm:py-24 lg:gap-14 lg:py-[160px]",
        )}
      >
        <div className="px-5 sm:px-8">
          <SectionIntro title={twoLine(...title)} align="center" />
        </div>

        {showSegments ? (
          <Reveal offset={40} delay={0.1} className="px-5 sm:px-8">
            <ul className="flex max-w-[900px] flex-wrap justify-center gap-2.5">
              {segments.map((segment) => (
                <li
                  key={segment}
                  className="rounded-full bg-[#f3f6f9] px-[18px] py-2.5 text-[15px] font-medium leading-none text-navy"
                >
                  {segment}
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}

        {/* Logo ticker, sized like the reference: 85% wide on large screens, 58px gaps, edges
            faded, keeps moving under the pointer. Two rows so the full logo set reads easily. */}
        <Reveal offset={40} delay={0.15} className="w-full">
          <div
            aria-label="Teams we have worked with"
            className="mx-auto hidden w-full flex-col gap-4 [--logo-scale:1] md:flex 2xl:w-[85%]"
          >
            <Marquee speed={30} gap={58} fade={28} pauseOnHover={false} className="py-2">
              {firstHalf.map((logo) => (
                <ClientLogoMark key={logo.src} {...logo} />
              ))}
            </Marquee>
            <Marquee
              speed={30}
              gap={58}
              fade={28}
              pauseOnHover={false}
              direction="right"
              className="py-2"
            >
              {secondHalf.map((logo) => (
                <ClientLogoMark key={logo.src} {...logo} />
              ))}
            </Marquee>
          </div>

          <div
            aria-label="Teams we have worked with"
            className="flex flex-col gap-2 [--logo-scale:0.72] md:hidden"
          >
            <Marquee
              speed={30}
              gap={36}
              fade={25}
              pauseOnHover={false}
              className="py-1.5"
            >
              {firstHalf.map((logo) => (
                <ClientLogoMark key={logo.src} {...logo} />
              ))}
            </Marquee>
            <Marquee
              speed={30}
              gap={36}
              fade={25}
              pauseOnHover={false}
              direction="right"
              className="py-1.5"
            >
              {secondHalf.map((logo) => (
                <ClientLogoMark key={logo.src} {...logo} />
              ))}
            </Marquee>
          </div>
        </Reveal>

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
