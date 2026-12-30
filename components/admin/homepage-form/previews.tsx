"use client";

import { Eye, Play, Star } from "lucide-react";
import { Marquee } from "@/components/ui/Marquee";
import { reviewAvatarPalette, reviewInitials } from "@/components/ui/ReviewCard";
import { cn } from "@/lib/utils";
import { splitVideoParagraph } from "@/lib/content/homepage";
import type { HomepageContent, HomepageReview, ProjectMedia } from "@/types";

export type PreviewSection = keyof HomepageContent;

function PreviewImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  if (!src.trim()) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" className={className} />
  );
}

function PreviewGalleryRow({ images, reverse }: { images: ProjectMedia[]; reverse?: boolean }) {
  if (images.length === 0) return null;

  return (
    <Marquee
      direction={reverse ? "right" : "left"}
      speed={reverse ? 30 : 35}
      gap={8}
      fade={10}
      pauseOnHover={false}
    >
      {images.map((image, index) => (
        <span
          key={`${image.src}-${index}`}
          className="relative block size-10 shrink-0 overflow-hidden rounded-md border border-white/[0.12] sm:size-12"
        >
          <PreviewImage src={image.src} alt={image.alt} className="h-full w-full object-cover" />
        </span>
      ))}
    </Marquee>
  );
}

function HeroPreviewBody({ content }: { content: HomepageContent["hero"] }) {
  const rowOne = content.gallery.rowOne.filter((image) => image.src.trim());
  const rowTwo = content.gallery.rowTwo.filter((image) => image.src.trim());
  const hasGallery = rowOne.length > 0 || rowTwo.length > 0;

  return (
    <div className="bg-hero-sweep relative isolate overflow-hidden rounded-xl border border-white/[0.08] px-4 py-6 text-center">
      <div className="mx-auto flex max-w-[560px] flex-col items-center">
        <span className="eyebrow-pill-gradient inline-flex min-h-5 min-w-[150px] max-w-full items-center justify-center rounded-full border border-white/[0.16] bg-[#0B1A26] px-2.5 py-0.5 text-[7px] font-semibold uppercase tracking-[0.1em] text-mist">
          {content.eyebrow || "Eyebrow"}
        </span>

        <h3 className="mt-2.5 text-balance text-[18px] font-normal leading-[1.05] tracking-[-0.03em] text-white sm:text-[22px]">
          {content.heading || "Heading"}
          {content.accent.trim() ? (
            <>
              <br />
              <span className="italic text-accent">{content.accent}</span>
            </>
          ) : null}
        </h3>

        <p className="mt-2 max-w-[460px] text-[10px] font-light leading-[1.5] text-body sm:text-[11px]">
          {content.paragraph || "Paragraph"}
        </p>

        <span className="hero-cta mt-2.5 inline-flex h-6 max-w-full items-center justify-center rounded-md px-3 text-[9px] font-medium text-white">
          {content.buttonLabel || "Button label"}
        </span>
      </div>

      {hasGallery ? (
        <div className="mt-4 space-y-1.5">
          <PreviewGalleryRow images={rowOne} />
          <PreviewGalleryRow images={rowTwo} reverse />
        </div>
      ) : (
        <p className="mt-4 text-[10px] text-white/35">Add marquee images to preview them here.</p>
      )}
    </div>
  );
}

function VideoPreviewBody({ content }: { content: HomepageContent["video"] }) {
  const { lead, accent, rest } = splitVideoParagraph(content.paragraph);

  return (
    <div className="rounded-xl bg-white px-3 py-4 text-center sm:px-4 sm:py-5">
      <p className="text-[8px] font-medium uppercase tracking-[0.16em] text-ink-muted">
        {content.eyebrow || "Subheading"}
      </p>

      <h3 className="mx-auto mt-2 max-w-[520px] text-balance text-[16px] font-medium leading-none tracking-normal text-ink sm:text-[20px]">
        {content.heading || "Heading"}
        {content.accent.trim() ? (
          <>
            <br />
            <span className="italic text-[#0A8FE8]">{content.accent}</span>
          </>
        ) : null}
      </h3>

      <div className="relative mx-auto mt-3 aspect-video w-full max-w-[430px] overflow-hidden rounded-lg bg-[#011621] shadow-[0_18px_24px_-18px_rgba(3,13,20,0.35)]">
        {content.cover.src.trim() ? (
          <PreviewImage
            src={content.cover.src}
            alt={content.cover.alt}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[10px] text-white/40">
            Add a cover image to preview it here.
          </div>
        )}

        <span className="absolute bottom-2 left-2 flex h-6 items-center gap-1.5 rounded-md bg-[#011621]/85 px-2 text-white">
          <Play className="size-3 fill-white" />
          <span className="max-w-[140px] truncate text-[9px] font-medium">
            {content.videoUrl.trim() ? "Showreel" : "No video link"}
          </span>
        </span>
      </div>

      {lead ? (
        <div className="mx-auto mt-4 grid max-w-[430px] grid-cols-[7fr_5fr] gap-4 text-left">
          <p className="text-[13px] leading-[1.16] text-ink">
            {lead}
            <span className="italic text-[#0A8FE8]">{accent}</span>
          </p>
          <p className="text-[8px] font-light leading-[1.4] text-ink-soft">{rest}</p>
        </div>
      ) : null}
    </div>
  );
}

function PreviewReviewCard({ review, index }: { review: HomepageReview; index: number }) {
  const [from, to] = reviewAvatarPalette[index % reviewAvatarPalette.length];
  const rating = Math.min(5, Math.max(1, review.rating));
  const hasImage = Boolean(review.image?.src.trim());

  return (
    <article className="flex flex-col gap-2.5 rounded-lg border border-white/[0.07] bg-[linear-gradient(180deg,#0b141c_0%,#08161f_45%,#031b2c_100%)] p-3">
      <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, star) => (
          <Star
            key={star}
            aria-hidden
            strokeWidth={0}
            className={cn(
              "size-3",
              star < rating ? "fill-[#FFC83D] text-[#FFC83D]" : "fill-white/15 text-white/15",
            )}
          />
        ))}
      </div>

      <p className="line-clamp-3 text-[10px] font-light leading-[1.45] text-[#b5bbbf]">
        {review.quote || "Review text"}
      </p>

      <div className="mt-auto flex items-center gap-2">
        {hasImage ? (
          <PreviewImage
            src={review.image?.src ?? ""}
            alt={review.image?.alt || review.name}
            className="size-7 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden
            className="flex size-7 shrink-0 items-center justify-center rounded-full text-[9px] font-medium text-white/90"
            style={{ backgroundImage: `linear-gradient(135deg, ${from}, ${to})` }}
          >
            {reviewInitials(review.name)}
          </span>
        )}
        <p className="min-w-0 text-[10px] font-medium leading-[1.35] text-white">
          <span className="block truncate">{review.name || "Name"}</span>
          <span className="block truncate font-light text-white/50">
            {review.role || "Designation"}
          </span>
        </p>
      </div>
    </article>
  );
}

function ReviewsPreviewBody({ content }: { content: HomepageContent["reviews"] }) {
  const reviews = content.items;
  const preview = reviews.slice(0, 2);

  return (
    <div className="bg-hero-sweep rounded-xl px-3 py-4 sm:px-4 sm:py-5">
      <div className="flex flex-col items-center text-center">
        <p className="text-[8px] font-medium uppercase tracking-[0.2em] text-white">
          {content.eyebrow}
        </p>
        <p className="mt-1.5 text-[16px] font-normal leading-none tracking-[-0.02em] text-white sm:text-[20px]">
          {content.heading}
          <br />
          <span className="italic text-[#01a2ff]">{content.accent}</span>
        </p>
      </div>

      {preview.length > 0 ? (
        <>
          <div className="mt-3 grid gap-3">
            {preview.map((review, index) => (
              <PreviewReviewCard key={index} review={review} index={index} />
            ))}
          </div>
          {reviews.length > preview.length ? (
            <p className="mt-2.5 text-center text-[10px] text-white/40">
              Showing {preview.length} of {reviews.length} reviews
            </p>
          ) : null}
        </>
      ) : (
        <p className="mt-3 text-center text-[10px] text-white/40">
          Add reviews to preview them here.
        </p>
      )}
    </div>
  );
}

/** A section's label, heading and text, as they look on the page. */
function PreviewIntro({
  eyebrow,
  heading,
  accent,
  text,
  dark,
}: {
  eyebrow?: string;
  heading: string;
  accent: string;
  text?: string;
  dark?: boolean;
}) {
  return (
    <div className="wrap-anywhere">
      {eyebrow ? (
        <p
          className={cn(
            "text-[8px] font-medium uppercase tracking-[0.16em]",
            dark ? "text-mist/70" : "text-ink-muted",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <p
        className={cn(
          "mt-1.5 text-balance text-[20px] leading-[1.05] tracking-[-0.02em]",
          dark ? "text-white" : "text-ink",
        )}
      >
        {heading || "Heading"}
        <span className={cn("block italic", dark ? "text-accent" : "text-[#0A8FE8]")}>
          {accent}
        </span>
      </p>
      {text ? (
        <p
          className={cn(
            "mt-2 text-[10px] font-light leading-[1.5]",
            dark ? "text-body" : "text-ink-soft",
          )}
        >
          {text}
        </p>
      ) : null}
    </div>
  );
}

function ServicesPreviewBody({ content }: { content: HomepageContent["services"] }) {
  return (
    <div className="bg-sweep rounded-xl px-4 py-6 text-center">
      <PreviewIntro {...content} text={content.paragraph} dark />
      <div className="mt-4 rounded-lg border border-dashed border-white/20 py-5 text-[10px] text-white/60">
        Service cards
      </div>
    </div>
  );
}

function PartnersPreviewBody({ content }: { content: HomepageContent["partners"] }) {
  return (
    <div className="rounded-xl bg-white px-4 py-6 text-center">
      <PreviewIntro heading={content.heading} accent={content.accent} />
      <ul className="mt-3 flex flex-wrap justify-center gap-1">
        {content.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-[#f3f6f9] px-2 py-1 text-[9px] font-medium text-navy"
          >
            {tag}
          </li>
        ))}
      </ul>
      <div className="mt-4 rounded-lg border border-dashed border-navy/20 py-4 text-[10px] text-ink-soft">
        Partner logos
      </div>
      <span className="hero-cta mt-4 inline-flex h-6 items-center rounded-md px-3 text-[9px] font-medium text-white">
        {content.buttonLabel || "Button text"}
      </span>
    </div>
  );
}

function WhyPreviewBody({ content }: { content: HomepageContent["why"] }) {
  const cards = [
    { title: content.problemsTitle, points: content.problems, dark: false },
    { title: content.resultsTitle, points: content.results, dark: true },
  ];

  return (
    <div className="rounded-xl bg-white px-3 py-5">
      <div className="text-center">
        <PreviewIntro eyebrow={content.eyebrow} heading={content.heading} accent={content.accent} />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {cards.map(({ title, points, dark }, index) => (
          <div
            key={index}
            className={cn(
              "min-w-0 rounded-lg p-3 wrap-anywhere",
              dark
                ? "bg-[linear-gradient(180deg,#020c13_0%,#020c13_45%,#0a2aa8_85%,#1645e0_100%)] text-mist"
                : "bg-[#F3F6F9] text-ink",
            )}
          >
            <p className="text-[7px] font-medium uppercase tracking-[0.1em] opacity-70">{title}</p>
            <ul className="mt-2 flex flex-col gap-1.5 text-[9px] leading-[1.4]">
              {points
                .filter((point) => point.trim())
                .map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function BlogPreviewBody({ content }: { content: HomepageContent["blog"] }) {
  return (
    <div className="rounded-xl bg-white px-4 py-6">
      <PreviewIntro {...content} text={content.paragraph} />
      <div aria-hidden className="mt-4 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((card) => (
          <div key={card}>
            <div className="aspect-[16/10] rounded-md bg-ink/10" />
            <div className="mt-2 h-1.5 rounded-full bg-ink/20" />
            <div className="mt-1 h-1 w-1/2 rounded-full bg-ink/10" />
          </div>
        ))}
      </div>
      <p className="mx-auto mt-4 w-fit rounded-full bg-ink px-3 py-1.5 text-[8px] font-medium text-white">
        {content.buttonLabel}
      </p>
    </div>
  );
}

function ConsultPreviewBody({ content }: { content: HomepageContent["consult"] }) {
  return (
    <div className="bg-sweep rounded-xl px-4 py-6">
      <PreviewIntro {...content} text={content.paragraph} dark />
      <div className="mt-4 rounded-lg border border-white/[0.12] p-3">
        <div className="flex flex-col gap-1.5">
          <span className="h-5 rounded bg-white/[0.07]" />
          <span className="h-5 rounded bg-white/[0.07]" />
          <span className="h-9 rounded bg-white/[0.07]" />
        </div>
        <span className="hero-cta mt-2 inline-flex h-6 items-center rounded-md px-3 text-[9px] font-medium text-white">
          {content.buttonLabel || "Button text"}
        </span>
      </div>
    </div>
  );
}

export function HomepagePreviewPanel({
  content,
  active,
}: {
  content: HomepageContent;
  active: PreviewSection;
}) {
  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02]">
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-3 py-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white/60">
          <Eye size={12} strokeWidth={1.75} />
          Live preview
        </span>
        <span className="text-[11px] text-white/55">Updates as you edit</span>
      </div>

      <div className="p-3">
        {active === "hero" ? (
          <HeroPreviewBody content={content.hero} />
        ) : active === "video" ? (
          <VideoPreviewBody content={content.video} />
        ) : active === "services" ? (
          <ServicesPreviewBody content={content.services} />
        ) : active === "partners" ? (
          <PartnersPreviewBody content={content.partners} />
        ) : active === "why" ? (
          <WhyPreviewBody content={content.why} />
        ) : active === "blog" ? (
          <BlogPreviewBody content={content.blog} />
        ) : active === "consult" ? (
          <ConsultPreviewBody content={content.consult} />
        ) : (
          <ReviewsPreviewBody content={content.reviews} />
        )}
      </div>
    </div>
  );
}
