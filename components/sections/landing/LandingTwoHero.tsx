import { getLocale, getT } from "@/lib/i18n/server";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { HeroRise } from "@/components/ui/HeroMotion";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import { dmSans, firaCode } from "./fonts";

const H = "/images/landing/lp2/hero";

/** Position in Figma pixels, read by .lp2-at (frame units) or .lp2-k (cluster units). */
function at(x: number, y: number, w: number, h?: number): CSSProperties {
  return { "--x": x, "--y": y, "--w": w, ...(h === undefined ? {} : { "--h": h }) } as CSSProperties;
}

/** A length in cluster units (one Figma pixel of the 609px-wide stat cluster). */
const k = (n: number) => `calc(${n} * var(--k))`;

const labelStyle = (size = 17.395, lineHeight = 19.625): CSSProperties => ({
  fontSize: k(size),
  lineHeight: k(lineHeight),
  letterSpacing: "-0.06em",
  fontWeight: 450,
});

const plusStyle: CSSProperties = {
  fontSize: k(30.965),
  lineHeight: k(18.589),
  letterSpacing: "-0.06em",
};

/** Absolutely placed image filling a .lp2-k box. */
function Art({
  src,
  box,
  className,
  imgClassName,
  style,
}: {
  src: string;
  box: CSSProperties;
  className?: string;
  imgClassName?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={cn("lp2-k block", className)} style={{ ...box, ...style }}>
      <Image src={src} alt="" fill sizes="160px" className={cn("object-cover", imgClassName)} />
    </span>
  );
}

function StatCard({
  box,
  delay,
  className,
  children,
  label,
}: {
  box: CSSProperties;
  delay: number;
  className: string;
  children: ReactNode;
  label: string;
}) {
  return (
    <div className="lp2-k" style={box}>
      <HeroRise delay={delay} className="size-full">
        <div
          role="img"
          aria-label={label}
          className={cn(
            "group relative size-full overflow-hidden transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-1.5 motion-reduce:transition-none",
            className,
          )}
          style={{ borderRadius: k(19.353) }}
        >
          {children}
        </div>
      </HeroRise>
    </div>
  );
}

const pillRadius = `${k(29.675)} ${k(11.612)} 0 ${k(29.675)}`;

/** The four stat cards (1000+, 12 years, 50+, nearly 200), 609 × 375 in Figma. */
async function StatCluster() {
  const t = await getT();
  return (
    <div className="lp2-cluster">
      <div className={cn("lp2-cluster-inner", firaCode.className)}>
        {/* 1000+ Commercial Animations */}
        <StatCard
          box={at(0, 0, 390.93, 178.05)}
          delay={0.35}
          label={t("1000+ commercial animations")}
          className="bg-[#171717] hover:shadow-[0_22px_40px_-22px_rgba(1,97,242,0.65)]"
        >
          <p className="lp2-k text-white" style={{ ...at(39.35, 114.18, 145.15), ...labelStyle() }}>
            {t("Commercial Animations")}
          </p>
          <Art
            src={`${H}/ellipse-75.png`}
            box={at(258.69, 149.66, 71.607, 71.607)}
            className="transition-transform duration-700 ease-out group-hover:rotate-[24deg]"
          />
          <Art src={`${H}/num-1000.svg`} box={at(39.37, 32.26, 151.57, 57.26)} imgClassName="object-fill" />
          <span
            className="lp2-k bg-[#ff5400] transition-transform duration-500 ease-out group-hover:-translate-y-1"
            style={{ ...at(336.1, 94.83, 76.77, 88.38), borderRadius: k(9.677) }}
          />
          <Art
            src={`${H}/tile-car.jpg`}
            box={at(245.78, 47.09, 76.77, 88.38)}
            className="overflow-hidden bg-[#0161f2] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:-rotate-3"
            style={{ borderRadius: k(9.677) }}
          />
          <span
            className="lp2-k bg-[#f730ff] transition-transform duration-500 ease-out group-hover:-translate-x-1.5"
            style={{ ...at(336.1, 59.35, 40, 27.74), borderRadius: pillRadius }}
          />
          <span
            className="lp2-k bg-[#0161f2] transition-transform duration-500 ease-out group-hover:translate-x-1.5"
            style={{ ...at(184.5, 135.47, 61.285, 27.74), borderRadius: pillRadius }}
          />
          <Art
            src={`${H}/tile-statue.png`}
            box={at(338.68, 94.83, 109.67, 136.12)}
            className="-scale-x-100 transition-[translate] duration-500 ease-out group-hover:-translate-y-1"
          />
          <p
            aria-hidden
            className="lp2-k font-bold text-[#eee]"
            style={{ ...at(195.5, 69.46, 20), ...plusStyle }}
          >
            +
          </p>
        </StatCard>

        {/* 12 Years of Industry Expertise */}
        <StatCard
          box={at(410.93, 0, 198.05, 178.05)}
          delay={0.45}
          label={t("12 years of industry expertise")}
          className="bg-[#fcf8ea] hover:shadow-[0_22px_40px_-22px_rgba(252,248,234,0.45)]"
        >
          <Art src={`${H}/num-12.svg`} box={at(21.92, 25.16, 69.04, 53.36)} imgClassName="object-fill" />
          <p className="lp2-k text-[#171717]" style={{ ...at(100.77, 64.1, 60), ...labelStyle(16.477, 18.589) }}>
            {t("Years")}
          </p>
          <p className="lp2-k text-[#171717]" style={{ ...at(31.61, 114.18, 145.15), ...labelStyle() }}>
            {t("of Industry Expertise")}
          </p>
          <span className="lp2-k block" style={at(138.7, 96.12, 99.1, 99.59)}>
            <span className="float-soft absolute inset-0 block">
              <Image src={`${H}/arrow-3d.png`} alt="" fill sizes="120px" className="object-cover" />
            </span>
          </span>
        </StatCard>

        {/* 50+ Creative & Production Professionals */}
        <StatCard
          box={at(0, 196.11, 270.94, 178.05)}
          delay={0.55}
          label={t("50+ creative and production professionals")}
          className="bg-[#fcf8ea] hover:shadow-[0_22px_40px_-22px_rgba(252,248,234,0.45)] hover:[--spread:calc(4*var(--k))]"
        >
          <Art src={`${H}/num-50.svg`} box={at(13.61, 32.28, 78.62, 50.32)} imgClassName="object-fill" />
          <p
            aria-hidden
            className="lp2-k font-bold text-[#171717]"
            style={{ ...at(95.48, 61.93, 20), ...plusStyle }}
          >
            +
          </p>
          <p className="lp2-k text-[#171717]" style={{ ...at(13.55, 116.76, 234.17), ...labelStyle() }}>
            {t("Creative & Production Professionals")}
          </p>
          {[150.31, 170.95, 191.6, 212.24].map((x, index) => (
            <Art
              key={x}
              src={`${H}/avatar-${index + 1}.png`}
              box={at(x, 49.67, 32.9, 32.9)}
              className="rounded-full transition-transform duration-500 ease-out"
              style={{ translate: `calc(${index - 1.5} * var(--spread, 0px)) 0` }}
            />
          ))}
        </StatCard>

        {/* Nearly 200 Videos for Leading Brands */}
        <StatCard
          box={at(285.14, 196.52, 323.84, 178.05)}
          delay={0.65}
          label={t("Nearly 200 videos for leading brands")}
          className="bg-[#171717] hover:shadow-[0_22px_40px_-22px_rgba(247,48,255,0.55)]"
        >
          <p className="lp2-k text-white" style={{ ...at(39.35, 114.18, 154.83), ...labelStyle() }}>
            {t("Videos for Leading Brands")}
          </p>
          <Art src={`${H}/num-200.svg`} box={at(39.35, 37.42, 132.25, 57.41)} imgClassName="object-fill" />
          <p className="lp2-k text-white" style={{ ...at(39.35, 11.61, 60), ...labelStyle(16.477, 18.589) }}>
            {t("Nearly")}
          </p>

          {/* Brand bubbles pop one after another on hover. */}
          <span className="lp2-k block transition-transform duration-300 ease-out group-hover:scale-110" style={at(226.43, 36.77, 49.03, 49.03)}>
            <Image src={`${H}/ellipse-83.svg`} alt="" fill className="object-fill" />
          </span>
          <span className="lp2-k block overflow-hidden" style={at(236.11, 44.51, 75.79, 33.19)}>
            <span className="absolute top-0 left-0 block h-[104.96%] w-[45.11%] overflow-hidden">
              <span className="absolute top-0 left-0 block h-full w-[232.64%]">
                <Image src={`${H}/huawei-sprite.png`} alt="" fill sizes="120px" className="object-fill" />
              </span>
            </span>
          </span>
          <span className="lp2-k block transition-transform delay-75 duration-300 ease-out group-hover:scale-110" style={at(284.49, 70.32, 49.03, 49.03)}>
            <Image src={`${H}/ellipse-84.svg`} alt="" fill className="object-fill" />
          </span>
          <span className="lp2-k block transition-transform delay-100 duration-300 ease-out group-hover:scale-110" style={at(214.18, 100.64, 49.03, 49.03)}>
            <Image src={`${H}/ellipse-85.svg`} alt="" fill className="object-fill" />
          </span>
          <Art src={`${H}/icon-2.svg`} box={at(223.85, 111.6, 29.03, 27.09)} imgClassName="object-fill" />
          <Art src={`${H}/icon-3.svg`} box={at(298.04, 83.22, 21.93, 22.58)} imgClassName="object-fill" />
          <span className="lp2-k block transition-transform delay-150 duration-300 ease-out group-hover:scale-110" style={at(275.46, 138.7, 49.03, 49.03)}>
            <Image src={`${H}/ellipse-86.svg`} alt="" fill className="object-fill" />
          </span>
          <Art src={`${H}/icon-group.svg`} box={at(289.01, 155.47, 21.42, 15.22)} imgClassName="object-fill" />
        </StatCard>
      </div>
    </div>
  );
}

function PixelChart({ x, className }: { x: number; className?: string }) {
  return (
    <span className={cn("lp2-at block", className)} style={at(x, 108.42, 422.42, 412.88)}>
      <Image src={`${H}/pixel-chart.svg`} alt="" fill className="object-fill" />
    </span>
  );
}

/** A soft black ellipse that fades the pixel charts; its blur spills past the box by `spill`. */
function Shade({ name, box, spill }: { name: string; box: CSSProperties; spill?: string }) {
  return (
    <span className="lp2-at block" style={box}>
      <span className="absolute block" style={{ inset: spill ?? 0 }}>
        <Image src={`${H}/${name}.svg`} alt="" fill className="object-fill" />
      </span>
    </span>
  );
}

/** Landing page 2 hero: "Your Creative Animation Partner." beside the stat cards. */
export async function LandingTwoHero() {
  const t = await getT();
  // The English title is a drawing; other languages set it as text.
  const drawnTitle = (await getLocale()) === "en";
  return (
    <section
      id="top"
      aria-label={t("Your creative animation partner")}
      className="relative isolate overflow-hidden bg-[#010101] lg:pt-6"
    >
      {/* Below lg: a strip of pixel charts glowing up from the bottom edge. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center lg:hidden">
        {[0, 1, 2, 3].map((index) => (
          <span key={index} className="relative block aspect-[422.42/412.88] w-[300px] shrink-0 sm:w-[380px]">
            <Image src={`${H}/pixel-chart.svg`} alt="" fill className="object-fill" />
          </span>
        ))}
        <span className="absolute inset-0 bg-[linear-gradient(180deg,#010101_0%,rgba(1,1,1,0.6)_55%,rgba(1,1,1,0)_100%)]" />
      </div>

      {/* The stage caps the frame at 1440px; frame units are measured against it. */}
      <div className="lp2-stage relative mx-auto w-full max-w-[1440px]">
        <div className="lp2-frame relative flex w-full flex-col items-center gap-6 px-5 pt-28 pb-14 sm:pt-32 lg:block lg:p-0">
          {/* From lg: the Figma background, in its layer order. */}
          <Reveal trigger="mount" offset={0} duration={1.5} className="pointer-events-none absolute inset-0 hidden lg:block">
            <div aria-hidden>
              <PixelChart x={-426.14} />
              <PixelChart x={1111.34} />
              <PixelChart x={1533.76} />
              <Shade name="ellipse-81" box={at(-516.14, 176.19, 657.32, 345.04)} spill="-29.62% -15.55%" />
              <Shade name="ellipse-82" box={at(321.88, 92.61, 1120.38, 345.04)} />
              <Shade name="ellipse-80" box={at(-15, 47, 1164, 611)} spill="-29.62% -15.55%" />
              <PixelChart x={-3.72} />
              <PixelChart x={418.7} />
              <PixelChart x={817.55} />
            </div>
          </Reveal>

          <div className="lp2-at max-lg:relative max-lg:w-[min(100%,420px)]" style={at(108.19, 144.59, 471.81, 128.68)}>
            <Reveal trigger="mount" blur offset={40} delay={0.1} className="size-full">
              {drawnTitle ? (
                <h1 className="relative size-full">
                  <span className="sr-only">Your Creative Animation Partner.</span>
                  <Image
                    src={`${H}/title.svg`}
                    alt=""
                    width={472}
                    height={129}
                    priority
                    className="h-auto w-full lg:h-full"
                  />
                </h1>
              ) : (
                <h1 className="lp2-title text-center font-bold text-white max-lg:text-[56px] max-lg:leading-[1.15]">
                  {t("Your")}
                  <span className="text-[#ff5400]">{t("Creative")}</span>
                  <br />
                  {t("Animation Partner.")}
                </h1>
              )}
            </Reveal>
          </div>

          <div className="lp2-at max-lg:relative" style={at(149.09, 308.22, 420.71)}>
            <HeroRise delay={0.25}>
              <p
                className={cn(
                  "lp2-subtitle text-center text-white max-lg:text-[20px] max-lg:leading-[1.25] sm:max-lg:text-[24px]",
                  dmSans.className,
                )}
              >
                {t("Make complex ideas clear.")}
                <br />
                {t("Make your brand stand out.")}
              </p>
            </HeroRise>
          </div>

          <div className="lp2-at max-lg:relative max-lg:mt-4 max-lg:w-full max-lg:max-w-[609px]" style={at(682.05, 81.32, 608.98, 374.56)}>
            <StatCluster />
          </div>
        </div>
      </div>
    </section>
  );
}

