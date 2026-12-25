import { getLocale, getT } from "@/lib/i18n/server";
import { FigmaImage } from "@/components/ui/FigmaImage";
import { Reveal } from "@/components/ui/Reveal";
import type { ImageCrop } from "@/lib/image-crop";
import { cn } from "@/lib/utils";
import { ProcessSteps } from "./ProcessSteps";
import { SectionIntro, shellClass, twoLine } from "./primitives";

/* ------------------------------------------------------------------ */
/* Testimonial (sweep panel)                                           */
/* ------------------------------------------------------------------ */

export type Quote = {
  /** Lead-in shown in the softer body colour. */
  lead: string;
  /** Closing sentence shown in white. */
  highlight: string;
  name: string;
  role: string;
};

export async function TestimonialPanel({
  quote,
  className,
}: {
  quote: Quote;
  className?: string;
}) {
  const t = await getT();
  const quoted = (await getLocale()) !== "en";
  return (
    <section
      aria-label={t("Client testimonial")}
      className={cn("bg-white", className)}
    >
      <div
        className={cn(
          shellClass,
          "bg-sweep relative isolate flex flex-col items-center gap-9 overflow-hidden rounded-[24px] px-5 py-20 text-center sm:px-10 lg:py-[120px]",
        )}
      >
        <span
          aria-hidden
          className="bg-glow-line pointer-events-none absolute top-0 left-1/2 h-px w-[320px] -translate-x-1/2"
        />
        <Reveal offset={30}>
          <p
            aria-label={t("Rated 5 out of 5")}
            className="text-[18px] leading-[1.5] tracking-[0.14em] text-star"
          >
            ★★★★★
          </p>
        </Reveal>

        <Reveal offset={40} delay={0.08}>
          <blockquote className="max-w-[860px] text-balance text-[1.625rem] font-light leading-[1.25] tracking-[-0.015em] text-body sm:text-[2rem] lg:text-[2.5rem]">
            {quoted ? "「" : "“"}
            {quote.lead}
            {quoted ? null : " "}
            <span className="font-normal text-white">{quote.highlight}</span>
            {quoted ? "」" : "”"}
          </blockquote>
        </Reveal>

        <Reveal offset={30} delay={0.16}>
          <div className="flex items-center gap-[14px] pt-2 text-left">
            <span
              aria-hidden
              className="size-[52px] shrink-0 rounded-full border-[1.5px] border-white/30 bg-[linear-gradient(135deg,#3b5e7d_0%,#9eb5c7_100%)]"
            />
            <div className="flex flex-col gap-0.5">
              <p className="text-[16px] font-medium leading-[1.5] text-white">
                {quote.name}
              </p>
              <p className="text-[14px] leading-[1.45] text-[#dce3ea]">
                {quote.role}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Process steps (sweep panel)                                         */
/* ------------------------------------------------------------------ */

export type Step = { title: string; description: string };

type ProcessPanelProps = {
  id?: string;
  eyebrow?: string;
  title: [string, string];
  pill?: string;
  steps: Step[];
  /** Steps per row on large screens. Defaults to all steps in one row (max 4 for 7+). */
  perRow?: number;
  /** Number of leading steps shown with the bright accent (others use the soft blue). */
  accentCount?: number;
  className?: string;
};

const colsClass: Record<number, string> = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-3 xl:grid-cols-6",
};

export async function ProcessPanel({
  id,
  eyebrow = "Process",
  title,
  pill,
  steps,
  perRow,
  accentCount = 0,
  className,
}: ProcessPanelProps) {
  const t = await getT();
  const columns = perRow ?? (steps.length > 6 ? 4 : steps.length);

  return (
    <section id={id} aria-label={t(eyebrow)} className={cn("bg-white", className)}>
      <div
        className={cn(
          shellClass,
          "bg-sweep flex flex-col gap-14 overflow-hidden rounded-[24px] px-5 py-20 sm:px-8 sm:py-24 lg:gap-[72px] lg:px-[max(72px,calc((100%_-_1296px)/2))] lg:py-[112px]",
        )}
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro
            eyebrow={t(eyebrow)}
            title={twoLine(t(title[0]), t(title[1]))}
            tone="dark"
            headingGapClassName="gap-5"
          />
          {pill ? (
            <Reveal offset={30} delay={0.15}>
              <span className="inline-flex rounded-full border border-white/[0.12] bg-white/[0.07] px-4 py-2.5 text-[14px] font-medium leading-[1.45] text-white">
                {pill}
              </span>
            </Reveal>
          ) : null}
        </div>

        <ProcessSteps
          steps={steps}
          columns={columns}
          accentCount={accentCount}
          colsClass={colsClass[columns] ?? "lg:grid-cols-4"}
        />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* What's included checklist (sweep panel)                             */
/* ------------------------------------------------------------------ */

type ChecklistPanelProps = {
  copy: string;
  items: string[];
  eyebrow?: string;
  title?: [string, string];
  className?: string;
};

export async function ChecklistPanel({
  copy,
  items,
  eyebrow = "What’s included",
  title = ["What you get", "at the end."],
  className,
}: ChecklistPanelProps) {
  const t = await getT();
  return (
    <section aria-label={t(eyebrow)} className={cn("bg-white", className)}>
      <div
        className={cn(
          shellClass,
          "bg-sweep flex flex-col gap-12 overflow-hidden rounded-[24px] px-5 py-20 sm:px-8 sm:py-24 lg:flex-row lg:gap-24 lg:px-[max(72px,calc((100%_-_1296px)/2))] lg:py-[112px]",
        )}
      >
        <SectionIntro
          eyebrow={t(eyebrow)}
          title={twoLine(t(title[0]), t(title[1]))}
          copy={copy}
          tone="dark"
          gapClassName="gap-6"
          headingGapClassName="gap-6"
          className="lg:w-[440px] lg:shrink-0"
        />

        <ul className="grid min-w-0 flex-1 grid-cols-1 gap-x-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item, index) => (
            <li key={item} className="border-b border-white/[0.12]">
              <Reveal
                offset={24}
                delay={0.03 * index}
                className="flex items-start gap-3 py-[22px]"
              >
                <span
                  aria-hidden
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/[0.16] text-[12px] font-semibold leading-none",
                    index < 3 ? "text-accent" : "text-[#9ad6ff]",
                  )}
                >
                  ✓
                </span>
                <span className="max-w-[190px] text-copy text-white xl:max-w-[190px]">
                  {item}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Statement + three points (light)                                    */
/* ------------------------------------------------------------------ */

export type PointImage = string | { src: string; alt: string; crop?: ImageCrop };

/** `image` adds the 240px photo the service pages show above each point. */
export type Point = {
  label?: string;
  title: string;
  description: string;
  image?: PointImage;
};

type StatementPointsProps = {
  id?: string;
  statement: string;
  muted: string;
  points: Point[];
  statementMaxWidth?: number;
  className?: string;
};

export function StatementPoints({
  id,
  statement,
  muted,
  points,
  statementMaxWidth,
  className,
}: StatementPointsProps) {
  return (
    <section
      id={id}
      aria-label={statement}
      className={cn("bg-white", className)}
    >
      <div className="mx-auto flex w-shell flex-col gap-14 px-2 pt-24 pb-24 sm:px-8 lg:gap-[72px] lg:px-[max(72px,calc((100%_-_1296px)/2))] lg:pt-32 lg:pb-24">
        <Reveal offset={40}>
          <p
            className="max-w-[1000px] text-[1.75rem] font-normal leading-[1.18] tracking-[-0.015em] text-navy sm:text-[2.25rem] lg:text-[2.75rem]"
            style={statementMaxWidth ? { maxWidth: statementMaxWidth } : undefined}
          >
            {statement} <span className="text-navy/45">{muted}</span>
          </p>
        </Reveal>

        <ul className="grid gap-10 md:grid-cols-3 md:gap-12">
          {points.map((point, index) => (
            <li key={point.title}>
              <Reveal offset={40} delay={0.06 * index} className="flex flex-col gap-6">
                {point.image ? (
                  <div className="group relative h-[240px] overflow-hidden rounded-[14px] bg-[#f3f6f9]">
                    <FigmaImage
                      src={typeof point.image === "string" ? point.image : point.image.src}
                      alt={typeof point.image === "string" ? "" : point.image.alt}
                      crop={typeof point.image === "string" ? undefined : point.image.crop}
                      sizes="(min-width: 1440px) 400px, (min-width: 768px) 30vw, 92vw"
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                ) : null}
                <div className="flex flex-col gap-3 border-t border-navy/[0.12] pt-6">
                  <p className="text-[14px] font-medium leading-[1.45] text-[#0071d6]">
                    {point.label ?? String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="text-[24px] font-normal leading-[1.2] tracking-[-0.01em] text-navy">
                    {point.title}
                  </h3>
                  <p className="text-copy text-ink-soft">{point.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
