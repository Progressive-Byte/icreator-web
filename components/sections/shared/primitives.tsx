import { Labelled } from "@/components/i18n/Labelled";
import Link from "@/components/i18n/LocaleLink";
import type { ReactNode } from "react";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import type { TextSegment } from "@/lib/split-text";
import { cn } from "@/lib/utils";

/** Outer width of every full-bleed panel: 24px gutters on desktop, as in the 1440 Figma frame. */
export const shellClass = "mx-auto w-shell";

/** Horizontal padding that matches the 72px Figma section inset. */
export const insetClass = "px-5 sm:px-8 lg:px-[max(72px,calc((100%_-_1296px)/2))]";

export const eyebrowClass = "text-[12px] font-medium uppercase leading-none tracking-[0.16em]";

export const h2Class =
  "text-balance text-[2.5rem] font-normal leading-none tracking-[-0.025em] sm:text-[3.25rem] lg:text-heading lg:tracking-[-0.025em]";

export const h1Class =
  "text-balance text-[2.5rem] font-normal leading-none tracking-[-0.04em] text-white sm:text-[3.5rem] lg:text-display";

/** Accent colour of italic heading lines on light (#0A8FE8) and dark (#01A2FF) backgrounds. */
export const accentLight = "italic text-[#0A8FE8]";
export const accentDark = "italic text-accent";

/** Builds the common two-line heading: plain first line, italic accent second line. */
export function twoLine(first: string, accent?: string): TextSegment[] {
  if (!accent) return [{ text: first }];
  return [{ text: first }, { text: "", break: true }, { text: accent, accent: true }];
}

type Tone = "light" | "dark";

type SectionIntroProps = {
  eyebrow?: ReactNode;
  title: TextSegment[];
  copy?: ReactNode;
  tone?: Tone;
  align?: "left" | "center";
  /** "split" puts the copy on the right of the heading from lg up. */
  layout?: "stack" | "split";
  as?: "h1" | "h2";
  className?: string;
  copyClassName?: string;
  /** Vertical gap between children (eyebrow, title, copy). */
  gapClassName?: string;
  /** Vertical gap between the eyebrow and the title. */
  headingGapClassName?: string;
  /** Accent class override, e.g. when a dark heading should not be italic blue. */
  accentClassName?: string;
};

export function SectionIntro({
  eyebrow,
  title,
  copy,
  tone = "light",
  align = "left",
  layout = "stack",
  as = "h2",
  className,
  copyClassName,
  gapClassName = "gap-5",
  headingGapClassName = "gap-4",
  accentClassName,
}: SectionIntroProps) {
  const dark = tone === "dark";
  const centered = align === "center";

  const heading = (
    <div className={cn("flex flex-col", headingGapClassName, centered && "items-center text-center")}>
      {eyebrow ? (
        <Reveal offset={40}>
          <p className={cn(eyebrowClass, dark ? "text-mist" : "text-ink-muted")}>{eyebrow}</p>
        </Reveal>
      ) : null}
      <TextReveal
        as={as}
        delay={0.1}
        stagger={0.012}
        segments={title}
        accentClassName={accentClassName ?? (dark ? accentDark : accentLight)}
        className={cn(h2Class, dark ? "text-white" : "text-navy")}
      />
    </div>
  );

  const copyNode = copy ? (
    <Reveal offset={40} delay={0.15}>
      <div
        className={cn(
          "text-copy-lg font-light",
          dark ? "text-[#dce3ea]" : "text-ink-soft",
          layout === "split" ? "max-w-[420px]" : "max-w-[760px]",
          centered && "mx-auto",
          copyClassName,
        )}
      >
        {copy}
      </div>
    </Reveal>
  ) : null;

  if (layout === "split") {
    return (
      <div
        className={cn(
          "flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12",
          className,
        )}
      >
        {heading}
        {copyNode}
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col", gapClassName, centered && "items-center text-center", className)}>
      {heading}
      {copyNode}
    </div>
  );
}

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <Labelled as="nav" label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-2 text-[14px] leading-[1.45]">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              {item.href && !last ? (
                <Link href={item.href} className="text-body transition-colors hover:text-white">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={last ? "page" : undefined} className="text-white">
                  {item.label}
                </span>
              )}
              {last ? null : (
                <span aria-hidden className="text-ink-muted">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </Labelled>
  );
}

/** The dark eyebrow pill with the travelling border beam, as used in page heroes. */
export function HeroPill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-flex items-start rounded-full border border-white/[0.16] bg-navy-deep px-[14px] py-[6px]",
        className,
      )}
    >
      <span className="text-[11px] font-medium uppercase leading-none tracking-[0.16em] text-mist">
        {children}
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-px w-[96px] -translate-x-1/2 bg-glow-line"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-[2px] left-1/2 h-[10px] w-[60px] -translate-x-1/2 rounded-full bg-[#019cfe]/55 blur-[10px]"
      />
      <BorderBeam duration={6} />
    </span>
  );
}

/** A thin glowing line used on the top edge of dark cards. */
export function GlowLine({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute top-[-1px] h-px bg-glow-line", className)}
    />
  );
}

/** Outline tag (13px) used on light cards. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full border border-navy/20 px-3 py-1.5 text-[13px] leading-none text-ink-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Dark-on-light button from the Figma kit ("HF / Button — Dark"). */
export const darkButtonClass =
  "btn-fx inline-flex h-[46px] items-center justify-center whitespace-nowrap rounded-lg bg-navy px-[22px] text-[15px] font-semibold leading-none text-white hover:bg-[#0B1A26]";

/** Light grey button used next to a dark one (e.g. WeChat). */
export const greyButtonClass =
  "btn-fx inline-flex h-[46px] items-center justify-center whitespace-nowrap rounded-lg bg-[#f3f6f9] px-[22px] text-[15px] font-semibold leading-none text-navy hover:bg-[#e7ecf1]";

/** Glass secondary button used on dark heroes. */
export const glassButtonClass =
  "btn-fx inline-flex h-[46px] items-center justify-center whitespace-nowrap rounded-lg border border-white/[0.16] bg-white/[0.07] px-[22px] text-[15px] font-semibold leading-none text-white backdrop-blur-[24px] hover:bg-white/[0.12]";

/** Background of dark gradient cards (beliefs, custom plan, consult form). */
export function darkCardBackground(strength = 0.19) {
  return `radial-gradient(60% 55% at 2% 0%, rgba(18,12,106,0.75) 0%, rgba(18,12,106,0.35) 60%, transparent 100%), radial-gradient(70% 60% at 12% 100%, rgba(31,91,255,0.75) 0%, transparent 100%), linear-gradient(0deg, rgba(25,200,255,${strength}) 0%, rgba(31,91,255,${strength}) 16%, rgba(42,31,214,${strength / 2}) 42%, rgba(42,31,214,0) 68%), linear-gradient(#05070C, #05070C)`;
}
