"use client";

import { PreviewFrame, PreviewIntro } from "@/components/admin/editor/preview";
import { ServiceCover } from "@/components/ui/ServiceCover";
import { artBlend, darkCardStyle } from "@/components/ui/service-surfaces";
import { isSiteImage } from "@/lib/image-crop";
import { cn } from "@/lib/utils";
import type { AboutContent } from "@/types";

export type PreviewSection = keyof AboutContent;

function PreviewImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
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
              <div key={index} className="border-t border-navy/10 pt-1.5 text-center">
                <dt className="text-[16px] font-light leading-none text-accent">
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
    (member) =>
      member.role.trim() ||
      member.tag.trim() ||
      member.bio.trim() ||
      member.image.src.trim() ||
      member.photo.trim(),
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
          {members.map((member, index) => (
            <div key={index} className="flex flex-col gap-1">
              {member.cardStyle === "cover" ? (
                <div className="aspect-[230/368] overflow-hidden rounded-md bg-[#dfe5ea]">
                  {member.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={member.photo}
                      alt=""
                      style={{ objectPosition: `${member.focus.x}% ${member.focus.y}%` }}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
              ) : (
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
              )}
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

function BeliefsPreviewBody({ content }: { content: AboutContent["beliefs"] }) {
  return (
    <div className="bg-sweep rounded-xl px-3 py-6">
      <div className="text-center">
        <PreviewIntro {...content} dark />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {content.items.map((item, index) => {
          const cover = item.cardStyle === "cover";
          return (
            <div
              key={index}
              className="group relative isolate flex min-w-0 flex-col overflow-hidden rounded-lg border border-white/[0.1] wrap-anywhere"
              style={darkCardStyle("belief")}
            >
              {cover && isSiteImage(item.photo) ? (
                <ServiceCover
                  cover={{ src: item.photo, focus: item.focus }}
                  tone="blue"
                  sizes="160px"
                />
              ) : null}
              {cover ? (
                <div className="min-h-16 flex-1" />
              ) : item.image.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.image.src}
                  alt=""
                  className={cn("mx-3 mt-3 size-10 object-contain", artBlend(item.image.src))}
                />
              ) : null}
              <div
                className={cn(
                  "relative px-3 pb-3",
                  cover
                    ? "bg-[linear-gradient(0deg,rgba(2,12,19,0.9)_0%,rgba(2,12,19,0.84)_calc(100%-32px),rgba(2,12,19,0)_100%)] pt-8"
                    : "pt-2",
                )}
              >
                <p className="text-[8px] text-accent">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-0.5 text-[12px] leading-[1.2] text-white">
                  {item.title || "Title"}
                </p>
                <p className="mt-1 text-[8px] leading-[1.45] text-body">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ServiceAreasPreviewBody({ content }: { content: AboutContent["serviceAreas"] }) {
  return (
    <div className="rounded-xl bg-white px-4 py-6">
      <PreviewIntro {...content} text={content.copy} />
      <div className="mt-4 rounded-lg border border-dashed border-navy/20 py-5 text-center text-[10px] text-ink-soft">
        Service cards
      </div>
    </div>
  );
}

function OfficesPreviewBody({ content }: { content: AboutContent["offices"] }) {
  return (
    <div className="bg-sweep rounded-xl px-3 py-6">
      <PreviewIntro {...content} text={content.copy} dark />
      <div className="mt-4 grid grid-cols-2 gap-2">
        {content.items.map((office, index) => (
          <div
            key={index}
            className="min-w-0 rounded-lg border border-white/[0.12] bg-white/[0.04] p-1.5 wrap-anywhere"
          >
            <div className="h-16 overflow-hidden rounded-md bg-white/[0.06]">
              <PreviewImage src={office.image.src} alt="" className="h-full w-full object-cover" />
            </div>
            <p className="mt-2 text-[12px] text-white">{office.city || "City"}</p>
            <p className="mt-0.5 text-[8px] leading-[1.45] text-[#dce3ea]">{office.address}</p>
            <p className="mt-1 text-[8px] text-white">{office.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PartnersPreviewBody({ content }: { content: AboutContent["partners"] }) {
  return (
    <div className="rounded-xl bg-white px-4 py-6 text-center">
      <PreviewIntro heading={content.heading} accent={content.accent} />
      <div className="mt-4 rounded-lg border border-dashed border-navy/20 py-4 text-[10px] text-ink-soft">
        Partner logos
      </div>
      <span className="hero-cta mt-4 inline-flex h-6 items-center rounded-md px-3 text-[9px] font-medium text-white">
        {content.buttonLabel || "Button text"}
      </span>
    </div>
  );
}

export function AboutPreviewPanel({
  content,
  active,
}: {
  content: AboutContent;
  active: PreviewSection;
}) {
  return (
    <PreviewFrame>
      {active === "hero" ? <HeroPreviewBody content={content.hero} /> : null}
      {active === "whoWeAre" ? <WhoWeArePreviewBody content={content.whoWeAre} /> : null}
      {active === "beliefs" ? <BeliefsPreviewBody content={content.beliefs} /> : null}
      {active === "serviceAreas" ? (
        <ServiceAreasPreviewBody content={content.serviceAreas} />
      ) : null}
      {active === "team" ? <TeamPreviewBody content={content.team} /> : null}
      {active === "offices" ? <OfficesPreviewBody content={content.offices} /> : null}
      {active === "partners" ? <PartnersPreviewBody content={content.partners} /> : null}
    </PreviewFrame>
  );
}
