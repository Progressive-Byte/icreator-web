"use client";

import { Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AboutContent } from "@/types";

export type PreviewSection = "hero" | "whoWeAre" | "team";

const tabs: Array<{ id: PreviewSection; label: string }> = [
  { id: "hero", label: "Hero" },
  { id: "whoWeAre", label: "Who we are" },
  { id: "team", label: "Team" },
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

function HeroPreviewBody({ content }: { content: AboutContent["hero"] }) {
  return (
    <div className="bg-hero-sweep relative isolate overflow-hidden rounded-xl border border-white/[0.08] px-3 py-5 text-center">
      <span className="eyebrow-pill-gradient inline-flex min-h-5 min-w-[120px] max-w-full items-center justify-center rounded-full border border-white/[0.16] bg-[#0B1A26] px-2.5 py-0.5 text-[7px] font-semibold uppercase tracking-[0.1em] text-mist">
        {content.eyebrow || "Eyebrow"}
      </span>
      <PreviewTitle
        heading={content.heading}
        accent={content.accent}
        className="mt-2.5 text-[17px] text-white"
        accentClassName="italic text-accent"
      />
      <p className="mx-auto mt-2 max-w-[280px] text-[9px] font-light leading-[1.5] text-body">
        {content.paragraph || "Hero paragraph"}
      </p>
      <div className="relative mt-3 aspect-[16/7] w-full overflow-hidden rounded-lg bg-white/[0.06]">
        {content.image.src.trim() ? (
          <PreviewImage
            src={content.image.src}
            alt={content.image.alt}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[10px] text-white/40">
            Add a hero image to preview it here.
          </div>
        )}
      </div>
    </div>
  );
}

function WhoWeArePreviewBody({ content }: { content: AboutContent["whoWeAre"] }) {
  return (
    <div className="rounded-xl bg-white px-3 py-4">
      <p className="text-[7px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
        {content.eyebrow || "Eyebrow"}
      </p>
      <PreviewTitle
        heading={content.heading}
        accent={content.accent}
        className="mt-1.5 text-ink"
        accentClassName="text-ink"
      />
      <div className="mt-3 grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-start gap-3">
        <div className="flex flex-col gap-1.5">
          {content.paragraphs.filter((paragraph) => paragraph.trim()).length > 0 ? (
            content.paragraphs
              .filter((paragraph) => paragraph.trim())
              .slice(0, 2)
              .map((paragraph, index) => (
                <p key={index} className="text-[8px] font-light leading-[1.5] text-ink-soft">
                  {paragraph}
                </p>
              ))
          ) : (
            <p className="text-[8px] text-ink-muted">Add a paragraph to preview it here.</p>
          )}
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[#f3f6f9]">
          {content.image.src.trim() ? (
            <PreviewImage
              src={content.image.src}
              alt={content.image.alt}
              className="h-full w-full object-cover"
            />
          ) : null}
        </div>
      </div>
      {content.stats.filter((stat) => stat.value.trim() || stat.label.trim()).length > 0 ? (
        <dl className="mt-3 grid grid-cols-2 gap-2">
          {content.stats
            .filter((stat) => stat.value.trim() || stat.label.trim())
            .slice(0, 4)
            .map((stat, index) => (
              <div key={index} className="border-t border-navy/10 pt-1.5">
                <dt className="text-[16px] font-light leading-none text-navy">
                  {stat.value || "0"}
                </dt>
                <dd className="mt-0.5 text-[7px] leading-[1.4] text-ink-soft">
                  {stat.label || "Stat label"}
                </dd>
              </div>
            ))}
        </dl>
      ) : null}
    </div>
  );
}

function TeamPreviewBody({ content }: { content: AboutContent["team"] }) {
  const members = content.members.filter(
    (member) => member.role.trim() || member.tag.trim() || member.bio.trim() || member.image.src.trim(),
  );

  return (
    <div className="rounded-xl bg-white px-3 py-4">
      <p className="text-[7px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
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

      {members.length > 0 ? (
        <div className="mt-3 grid grid-cols-3 gap-2">
          {members.slice(0, 6).map((member, index) => (
            <div key={index} className="flex flex-col gap-1">
              <div
                className="relative aspect-[230/368] overflow-hidden rounded-md"
                style={{ backgroundColor: member.color || "#1872f8" }}
              >
                {member.image.src.trim() ? (
                  <PreviewImage
                    src={member.image.src}
                    alt={member.image.alt || member.role}
                    className="h-full w-full object-cover"
                  />
                ) : null}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{ backgroundColor: member.color || "#1872f8", opacity: 0.2 }}
                />
              </div>
              <p className="text-[8px] font-medium leading-[1.2] text-navy">
                {member.role || "Role"}
              </p>
              <p className="text-[7px] leading-[1.2] text-[#0071d6]">{member.tag || "Tag"}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-3 text-[9px] text-ink-muted">Add team members to preview them here.</p>
      )}
    </div>
  );
}

export function AboutPreviewPanel({
  content,
  active,
  onActiveChange,
}: {
  content: AboutContent;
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
        <div className="flex gap-1 rounded-lg bg-white/[0.04] p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active === tab.id}
              onClick={() => onActiveChange(tab.id)}
              className={cn(
                "flex-1 rounded-md px-2 py-1.5 text-[11px] font-medium transition-colors",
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
          <HeroPreviewBody content={content.hero} />
        ) : active === "whoWeAre" ? (
          <WhoWeArePreviewBody content={content.whoWeAre} />
        ) : (
          <TeamPreviewBody content={content.team} />
        )}
      </div>
    </div>
  );
}
