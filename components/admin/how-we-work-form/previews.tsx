"use client";

import { Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import type { HowWeWorkContent } from "@/types";

export type PreviewSection =
  | "hero"
  | "plans"
  | "alliance"
  | "process"
  | "growCare"
  | "response"
  | "languages"
  | "faq"
  | "consult";

const tabs: Array<{ id: PreviewSection; label: string }> = [
  { id: "hero", label: "Hero" },
  { id: "plans", label: "Plans" },
  { id: "alliance", label: "Alliance" },
  { id: "process", label: "Process" },
  { id: "growCare", label: "Grow-care" },
  { id: "response", label: "Response" },
  { id: "languages", label: "Languages" },
  { id: "faq", label: "FAQ" },
  { id: "consult", label: "Consult" },
];

function PreviewImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  if (!src.trim()) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" className={className} />
  );
}

function PreviewTitle({
  heading,
  accent,
  className,
  accentClassName,
}: {
  heading: string;
  accent: string;
  className?: string;
  accentClassName?: string;
}) {
  return (
    <h4 className={cn("text-[16px] font-normal leading-[1.1] tracking-[-0.02em]", className)}>
      {heading || "Heading"}
      {accent.trim() ? (
        <>
          <br />
          <span className={accentClassName}>{accent}</span>
        </>
      ) : null}
    </h4>
  );
}

function HeroPreviewBody({ content }: { content: HowWeWorkContent }) {
  const chips = [
    content.plans.navLabel,
    content.alliance.navLabel,
    content.process.navLabel,
    content.growCare.navLabel,
    content.response.navLabel,
    content.languages.navLabel,
  ];

  return (
    <div className="bg-hero-sweep relative isolate overflow-hidden rounded-xl border border-white/[0.08] px-3 py-5 text-center">
      <PreviewTitle
        heading={content.hero.heading}
        accent={content.hero.accent}
        className="text-[17px] text-white"
        accentClassName="italic text-accent"
      />
      <p className="mt-2 text-[9px] font-light leading-[1.5] text-body">
        {content.hero.copy || "Hero paragraph"}
      </p>

      <div className="mt-3 flex flex-wrap justify-center gap-1">
        {chips.map((label, index) => (
          <span
            key={index}
            className="inline-flex items-center gap-1 rounded-full border border-white/[0.12] bg-white/[0.06] px-1.5 py-0.5 text-[7px] text-white"
          >
            <span className="text-[#9ad6ff]">{String(index + 1).padStart(2, "0")}</span>
            {label || "Chip"}
          </span>
        ))}
      </div>

      <span className="mt-3 inline-flex rounded-md border border-white/[0.24] px-2.5 py-1 text-[8px] font-medium text-white">
        {content.hero.linkLabel || "Link label"}
      </span>

      {content.hero.artLeft.src.trim() || content.hero.artRight.src.trim() ? (
        <div className="mt-4 flex items-center justify-center gap-4">
          <PreviewImage
            src={content.hero.artLeft.src}
            alt={content.hero.artLeft.alt}
            className="size-10 object-contain mix-blend-screen"
          />
          <PreviewImage
            src={content.hero.artRight.src}
            alt={content.hero.artRight.alt}
            className="size-10 object-contain mix-blend-screen"
          />
        </div>
      ) : null}
    </div>
  );
}

function PlansPreviewBody({ content }: { content: HowWeWorkContent["plans"] }) {
  return (
    <div className="rounded-xl bg-white px-3 py-4">
      <p className="text-[7px] font-semibold uppercase tracking-[0.14em] text-[#0071d6]">
        {content.eyebrow || "Eyebrow"}
      </p>
      <PreviewTitle
        heading={content.heading}
        accent={content.accent}
        className="mt-1.5 text-ink"
        accentClassName="italic text-[#0b63b5]"
      />
      <p className="mt-1.5 text-[8px] leading-[1.5] text-ink-soft">
        {content.copy || "Section copy"}
      </p>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {content.items.slice(0, 4).map((plan, index) => (
          <div
            key={index}
            className={cn(
              "flex flex-col rounded-lg p-2.5",
              plan.core ? "bg-[#03131f] text-white" : "bg-[#f3f6f9] text-navy",
            )}
          >
            <div className="flex items-start justify-between gap-1">
              <p className="text-[10px] font-medium leading-tight">{plan.name || "Plan name"}</p>
              {plan.badge?.trim() ? (
                <span className="rounded-full bg-accent/[0.16] px-1 py-0.5 text-[6px] text-accent">
                  {plan.badge}
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-[11px] leading-tight">{plan.price || "Price"}</p>
            <p className={cn("text-[7px]", plan.core ? "text-body" : "text-ink-muted")}>
              {plan.priceNote || "Price note"}
            </p>
            <p className={cn("mt-1.5 text-[7px] leading-[1.4]", plan.core ? "text-body" : "text-ink-soft")}>
              {plan.description || "Plan description"}
            </p>
            <ul className="mt-1.5 flex flex-col gap-0.5">
              {plan.includes.slice(0, 3).map((line, lineIndex) => (
                <li key={lineIndex} className="flex gap-1 text-[7px] leading-tight">
                  <span className={plan.core ? "text-[#9ad6ff]" : "text-[#0071d6]"}>✓</span>
                  {line}
                </li>
              ))}
            </ul>
            <span
              className={cn(
                "mt-2 inline-flex self-start rounded px-1.5 py-0.5 text-[7px] font-medium",
                plan.core ? "bg-accent text-white" : "bg-[#03131f] text-white",
              )}
            >
              {plan.cta || "CTA"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AlliancePreviewBody({ content }: { content: HowWeWorkContent["alliance"] }) {
  return (
    <div className="rounded-xl bg-white px-3 py-4">
      <p className="text-center text-[7px] font-semibold uppercase tracking-[0.14em] text-[#0071d6]">
        {content.eyebrow || "Eyebrow"}
      </p>
      <PreviewTitle
        heading={content.heading}
        accent={content.accent}
        className="mt-1.5 text-center text-ink"
        accentClassName="italic text-[#0b63b5]"
      />

      <div className="mt-3 grid grid-cols-2 gap-2">
        {content.sides.slice(0, 2).map((side, index) => (
          <div key={index} className="overflow-hidden rounded-lg bg-[#f3f6f9]">
            <div className="h-16 w-full bg-navy/5">
              <PreviewImage
                src={side.image.src}
                alt={side.image.alt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-2">
              <p className="text-[9px] font-medium leading-tight text-navy">
                {side.title || "Side title"}
              </p>
              <p className="mt-0.5 text-[7px] leading-[1.4] text-ink-soft">
                {side.caption || "Side caption"}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {side.tags.slice(0, 4).map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="rounded-full bg-white px-1.5 py-0.5 text-[6px] text-navy"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {content.stats.slice(0, 3).map((stat, index) => (
          <div key={index} className="flex flex-col gap-0.5">
            <p className="text-[11px] font-light leading-none text-navy">{stat.value || "Value"}</p>
            <p className="text-[7px] leading-tight text-ink-muted">{stat.label || "Label"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProcessPreviewBody({ content }: { content: HowWeWorkContent["process"] }) {
  return (
    <div className="bg-sweep overflow-hidden rounded-xl px-3 py-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[7px] font-semibold uppercase tracking-[0.14em] text-[#9ad6ff]">
            {content.eyebrow || "Eyebrow"}
          </p>
          <PreviewTitle
            heading={content.heading}
            accent={content.accent}
            className="mt-1.5 text-white"
            accentClassName="text-accent"
          />
        </div>
        {content.pill.trim() ? (
          <span className="max-w-[100px] rounded-full border border-white/[0.12] bg-white/[0.07] px-1.5 py-1 text-[6px] leading-tight text-white">
            {content.pill}
          </span>
        ) : null}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-1.5">
        {content.steps.slice(0, 8).map((step, index) => (
          <div key={index} className="flex flex-col gap-1 border-t border-white/[0.1] pt-1.5">
            <p
              className={cn(
                "text-[7px] font-medium",
                index < 4 ? "text-accent" : "text-[#9ad6ff]",
              )}
            >
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="text-[8px] font-medium leading-tight text-white">
              {step.title || "Step title"}
            </p>
            <p className="text-[7px] leading-[1.4] text-white/55">
              {step.description || "Step description"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function GrowCarePreviewBody({ content }: { content: HowWeWorkContent["growCare"] }) {
  return (
    <div className="rounded-xl bg-white px-3 py-4">
      <p className="text-[7px] font-semibold uppercase tracking-[0.14em] text-[#0071d6]">
        {content.eyebrow || "Eyebrow"}
      </p>
      <PreviewTitle
        heading={content.heading}
        accent={content.accent}
        className="mt-1.5 text-ink"
      />

      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {content.stats.slice(0, 3).map((stat, index) => (
          <div key={index} className="flex flex-col gap-0.5">
            <p className="text-[11px] font-light leading-none text-navy">{stat.value || "Value"}</p>
            <p className="text-[7px] leading-tight text-ink-muted">{stat.label || "Label"}</p>
          </div>
        ))}
      </div>

      <div className="mt-2.5 h-20 overflow-hidden rounded-lg bg-[#f3f6f9]">
        <PreviewImage
          src={content.image.src}
          alt={content.image.alt}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-1.5">
        {content.steps.slice(0, 6).map((step, index) => (
          <div key={index} className="rounded-lg bg-[#f3f6f9] p-2">
            <p className="text-[7px] font-medium text-[#0071d6]">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="mt-0.5 text-[8px] font-medium leading-tight text-navy">
              {step.title || "Step title"}
            </p>
            <p className="mt-0.5 text-[7px] leading-[1.4] text-ink-soft">
              {step.description || "Step description"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResponsePreviewBody({ content }: { content: HowWeWorkContent["response"] }) {
  return (
    <div className="rounded-xl bg-white px-3 py-4">
      <p className="text-[13px] font-normal leading-[1.18] tracking-[-0.015em] text-navy">
        {content.statement || "Statement"}{" "}
        <span className="text-navy/45">{content.muted || "Muted copy"}</span>
      </p>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {content.points.slice(0, 3).map((point, index) => (
          <div key={index} className="flex flex-col gap-1">
            {point.image?.src.trim() ? (
              <div className="h-16 overflow-hidden rounded-lg bg-[#f3f6f9]">
                <PreviewImage
                  src={point.image.src}
                  alt={point.image.alt}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}
            <p className="text-[7px] font-medium text-[#0071d6]">
              {point.label?.trim() || String(index + 1).padStart(2, "0")}
            </p>
            <p className="text-[9px] font-medium leading-tight text-navy">
              {point.title || "Point title"}
            </p>
            <p className="text-[7px] leading-[1.4] text-ink-soft">
              {point.description || "Point description"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function LanguagesPreviewBody({ content }: { content: HowWeWorkContent["languages"] }) {
  return (
    <div className="rounded-xl bg-white px-3 py-4 text-center">
      <PreviewTitle
        heading={content.heading}
        accent={content.accent}
        className="text-ink"
        accentClassName="italic text-[#0b63b5]"
      />

      <div className="mx-auto mt-2.5 h-20 w-full overflow-hidden rounded-lg bg-[#f3f6f9]">
        <PreviewImage
          src={content.image.src}
          alt={content.image.alt}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="mt-2.5 flex flex-wrap justify-center gap-1">
        {content.items.slice(0, 12).map((language, index) => (
          <span
            key={index}
            className="rounded-full bg-[#f3f6f9] px-1.5 py-1 text-[7px] font-medium text-navy"
          >
            {language}
          </span>
        ))}
      </div>

      <span className="mt-3 inline-flex rounded-md bg-[#0071d6] px-2.5 py-1 text-[8px] font-medium text-white">
        {content.ctaLabel || "CTA label"}
      </span>
    </div>
  );
}

function FaqPreviewBody({ content }: { content: HowWeWorkContent["faq"] }) {
  return (
    <div className="rounded-xl bg-white px-3 py-4">
      <p className="text-[7px] font-semibold uppercase tracking-[0.14em] text-[#0071d6]">
        {content.eyebrow || "Eyebrow"}
      </p>
      <PreviewTitle
        heading={content.heading}
        accent={content.accent}
        className="mt-1.5 text-ink"
        accentClassName="italic text-[#0b63b5]"
      />
      <p className="mt-1.5 text-[8px] leading-[1.5] text-ink-soft">
        {content.copy || "Section copy"}
      </p>

      <div className="mt-3 flex flex-col">
        {content.items.slice(0, 4).map((faq, index) => (
          <div key={index} className="border-t border-navy/[0.1] py-2">
            <p className="text-[8px] font-medium leading-tight text-navy">
              {faq.question || "Question"}
            </p>
            <p className="mt-1 text-[7px] leading-[1.45] text-ink-soft">
              {faq.answer || "Answer"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ConsultPreviewBody({ content }: { content: HowWeWorkContent["consult"] }) {
  return (
    <div className="bg-sweep rounded-xl px-3 py-5 text-center">
      <PreviewTitle
        heading={content.heading}
        accent={content.accent}
        className="text-white"
        accentClassName="text-accent"
      />
      <p className="mx-auto mt-2 max-w-[210px] text-[8px] leading-[1.5] text-body">
        {content.copy || "Consult copy"}
      </p>

      <div className="mt-3 flex flex-col gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] p-2 text-left">
        <span className="rounded border border-white/[0.08] bg-[#03131f] px-1.5 py-1 text-[7px] text-white/45">
          Service: {content.service || "Not sure yet"}
        </span>
        <span className="inline-flex justify-center rounded bg-accent px-2 py-1 text-[8px] font-medium text-white">
          {content.button || "Book a call"}
        </span>
      </div>
    </div>
  );
}

export function HowWeWorkPreviewPanel({
  content,
  active,
  onActiveChange,
}: {
  content: HowWeWorkContent;
  active: PreviewSection;
  onActiveChange: (section: PreviewSection) => void;
}) {
  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02]">
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-3 py-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white/45">
          <Eye size={12} strokeWidth={1.75} />
          Live preview
        </span>
        <span className="text-[10px] text-white/30">Updates as you edit</span>
      </div>

      <div className="border-b border-white/[0.06] px-2 py-2">
        <div className="grid grid-cols-3 gap-1 rounded-lg bg-white/[0.04] p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active === tab.id}
              onClick={() => onActiveChange(tab.id)}
              className={cn(
                "rounded-md px-1 py-1.5 text-[10px] font-medium transition-colors",
                active === tab.id
                  ? "bg-white/[0.12] text-white"
                  : "text-white/45 hover:text-white",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3">
        {active === "hero" ? (
          <HeroPreviewBody content={content} />
        ) : active === "plans" ? (
          <PlansPreviewBody content={content.plans} />
        ) : active === "alliance" ? (
          <AlliancePreviewBody content={content.alliance} />
        ) : active === "process" ? (
          <ProcessPreviewBody content={content.process} />
        ) : active === "growCare" ? (
          <GrowCarePreviewBody content={content.growCare} />
        ) : active === "response" ? (
          <ResponsePreviewBody content={content.response} />
        ) : active === "languages" ? (
          <LanguagesPreviewBody content={content.languages} />
        ) : active === "faq" ? (
          <FaqPreviewBody content={content.faq} />
        ) : (
          <ConsultPreviewBody content={content.consult} />
        )}
      </div>
    </div>
  );
}
