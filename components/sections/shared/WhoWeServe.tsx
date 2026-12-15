import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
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
 * Each logo is cut out of the shared 1192×31 logo-row SVG by its horizontal extent, so one
 * asset feeds the tickers. Rendered size follows --logo-scale (set per breakpoint below).
 */
const LOGO_ROW = {
  src: "/images/clients/logo-row.svg",
  width: 1192,
  height: 31,
};

const logos = [
  { name: "Harbourline", x: 0, w: 147 },
  { name: "Lumen Labs", x: 199, w: 157 },
  { name: "Northpeak", x: 410, w: 133 },
  { name: "Meridian", x: 596, w: 119 },
  { name: "Quantica", x: 768, w: 122 },
  { name: "Kernelworks", x: 942, w: 131 },
  { name: "Vista", x: 1124, w: 67 },
];

function ClientLogo({ name, x, w }: (typeof logos)[number]) {
  return (
    <span
      role="img"
      aria-label={name}
      className="block shrink-0 bg-no-repeat"
      style={{
        width: `calc(${w}px * var(--logo-scale))`,
        height: `calc(${LOGO_ROW.height}px * var(--logo-scale))`,
        backgroundImage: `url("${LOGO_ROW.src}")`,
        backgroundSize: `calc(${LOGO_ROW.width}px * var(--logo-scale)) auto`,
        backgroundPosition: `calc(${-x}px * var(--logo-scale)) 0`,
      }}
    />
  );
}

const firstHalf = logos.slice(0, 4);
const secondHalf = logos.slice(4);

type WhoWeServeProps = {
  title?: [string, string];
  showSegments?: boolean;
  ctaLabel: string;
  ctaHref?: string;
  className?: string;
};

export function WhoWeServe({
  title = ["Built for sci-tech teams", "at every stage of growth."],
  showSegments = true,
  ctaLabel,
  ctaHref = "/contact",
  className,
}: WhoWeServeProps) {
  return (
    <section aria-label="Who we serve" className={cn("bg-white", className)}>
      <div className="flex flex-col items-center gap-12 py-16 sm:py-24 lg:gap-14 lg:py-[160px]">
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

        {/* Logo ticker, sized like the reference: 85% wide on large screens, 160px tall,
            58px gaps, edges faded, keeps moving under the pointer. Phones get two rows. */}
        <Reveal offset={40} delay={0.15} className="w-full">
          <div
            aria-label="Teams we have worked with"
            className="mx-auto hidden h-[160px] w-full items-center [--logo-scale:1.2] md:flex 2xl:w-[85%]"
          >
            <Marquee
              speed={30}
              gap={58}
              fade={28}
              pauseOnHover={false}
              className="w-full"
            >
              {logos.map((logo) => (
                <ClientLogo key={logo.name} {...logo} />
              ))}
            </Marquee>
          </div>

          <div
            aria-label="Teams we have worked with"
            className="flex flex-col gap-2 [--logo-scale:0.8] md:hidden"
          >
            <Marquee
              speed={30}
              gap={36}
              fade={25}
              pauseOnHover={false}
              className="py-1.5"
            >
              {firstHalf.map((logo) => (
                <ClientLogo key={logo.name} {...logo} />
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
                <ClientLogo key={logo.name} {...logo} />
              ))}
            </Marquee>
          </div>
        </Reveal>

        <Reveal offset={30} delay={0.2}>
          <Link
            href={ctaHref}
            className={buttonStyles({
              variant: "cta",
              className: "h-[46px] px-[22px] text-[15px] font-semibold",
            })}
          >
            {ctaLabel}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
