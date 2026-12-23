"use client";

import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { refreshHomepage } from "@/app/admin/(panel)/homepage/actions";
import {
  HomepagePreviewPanel,
  type PreviewSection,
} from "@/components/admin/homepage-form/previews";
import { ReviewList } from "@/components/admin/homepage-form/ReviewList";
import { fromRecord, toInput, validate } from "@/components/admin/homepage-form/model";
import { PageHeader } from "@/components/admin/PageHeader";
import {
  ImageField,
  MediaList,
  Row,
  Section,
  TextArea,
  TextField,
} from "@/components/admin/project-form/fields";
import { adminPanel } from "@/components/admin/styles";
import { buttonStyles } from "@/components/ui/Button";
import { getAdminHomepage, updateAdminHomepage } from "@/lib/api/admin";
import { ApiError } from "@/lib/api/client";
import { homepageLimits } from "@/lib/content/homepage";
import { cn, formatDate } from "@/lib/utils";
import type { HomepageContent, HomepageReview } from "@/types";

const sectionLinks: Array<{ id: PreviewSection; label: string }> = [
  { id: "hero", label: "Hero" },
  { id: "video", label: "Video section" },
  { id: "reviews", label: "Reviews" },
];

export function HomepageForm() {
  const [initial, setInitial] = useState<HomepageContent | null>(null);
  const [form, setForm] = useState<HomepageContent | null>(null);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reload, setReload] = useState(0);
  const [saving, setSaving] = useState(false);
  const [uploads, setUploads] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [savedNote, setSavedNote] = useState<string | null>(null);
  const [activePreview, setActivePreview] = useState<PreviewSection>("hero");

  useEffect(() => {
    let active = true;

    getAdminHomepage()
      .then((record) => {
        if (!active) return;
        const content = fromRecord(record);
        setInitial(content);
        setForm(content);
        setUpdatedAt(record.updatedAt ?? null);
        setLoading(false);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setLoadError(
          error instanceof Error ? error.message : "Could not load the homepage content.",
        );
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reload]);

  const dirty = useMemo(() => {
    if (!form || !initial) return false;
    return JSON.stringify(form) !== JSON.stringify(initial);
  }, [form, initial]);

  const busy = saving || uploads > 0;

  useEffect(() => {
    if (!dirty || saving) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, saving]);

  const uploadHandlers = {
    onUploadingChange: (active: boolean) =>
      setUploads((count) => Math.max(0, count + (active ? 1 : -1))),
    onError: (message: string) => setError(message),
  };

  function updateHero<K extends keyof HomepageContent["hero"]>(
    key: K,
    value: HomepageContent["hero"][K],
  ) {
    setForm((current) =>
      current ? { ...current, hero: { ...current.hero, [key]: value } } : current,
    );
  }

  function updateVideo<K extends keyof HomepageContent["video"]>(
    key: K,
    value: HomepageContent["video"][K],
  ) {
    setForm((current) =>
      current ? { ...current, video: { ...current.video, [key]: value } } : current,
    );
  }

  function updateReviews(items: HomepageReview[]) {
    setForm((current) =>
      current ? { ...current, reviews: { items } } : current,
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form || busy) return;

    const problem = validate(form);
    if (problem) {
      setError(problem);
      setSavedNote(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setError(null);
    setSavedNote(null);
    setSaving(true);

    try {
      const saved = await updateAdminHomepage(toInput(form));
      const content = fromRecord(saved);

      setInitial(content);
      setForm(content);
      setUpdatedAt(saved.updatedAt ?? null);

      try {
        await refreshHomepage();
        setSavedNote("Saved. The homepage is updated.");
      } catch (refreshError) {
        console.error("Homepage saved, but cache refresh failed.", refreshError);
        setSavedNote("Saved. The homepage cache will refresh shortly.");
      }
    } catch (submitError) {
      setError(
        submitError instanceof ApiError
          ? submitError.message
          : "Could not save the homepage content. Please try again.",
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="text-[14px] text-body">Loading homepage…</p>;
  }

  if (!form || !initial) {
    return (
      <div className={cn(adminPanel, "p-5 sm:p-6")}>
        <p role="alert" className="text-[14px] text-[#ff8a8a]">
          {loadError ?? "Could not load the homepage content."}
        </p>
        <button
          type="button"
          onClick={() => {
            setLoading(true);
            setLoadError(null);
            setReload((value) => value + 1);
          }}
          className={buttonStyles({
            variant: "secondary",
            size: "md",
            className: "mt-4 h-9 px-4 text-[13px]",
          })}
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <PageHeader
        title="Homepage"
        description="Manage the hero, video section and client reviews shown on the public homepage."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              target="_blank"
              rel="noreferrer"
              className={buttonStyles({
                variant: "ghost",
                size: "md",
                className: "h-10 gap-2 px-3 text-[13px]",
              })}
            >
              <ExternalLink size={14} strokeWidth={1.75} />
              View homepage
            </Link>
            <button
              type="submit"
              disabled={busy}
              className={buttonStyles({
                variant: "cta",
                size: "md",
                className: "h-10 px-5 text-[13px]",
              })}
            >
              {saving ? "Saving…" : uploads > 0 ? "Uploading…" : "Save changes"}
            </button>
          </div>
        }
      />

      {error ? (
        <p
          role="alert"
          className="rounded-lg border border-[#ff8a8a]/30 bg-[#ff8a8a]/10 px-4 py-3 text-[13px] text-[#ff8a8a]"
        >
          {error}
        </p>
      ) : null}

      {savedNote && !dirty ? (
        <p className="rounded-lg border border-accent/30 bg-accent/10 px-4 py-3 text-[13px] text-white">
          {savedNote}
        </p>
      ) : null}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px] 2xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex min-w-0 flex-col gap-5">
          <Section
            id="hero"
            title="Hero"
            description="The first panel at the top of the homepage."
            onFocusCapture={() => setActivePreview("hero")}
            onPointerDownCapture={() => setActivePreview("hero")}
          >
            <TextField
              label="Eyebrow"
              value={form.hero.eyebrow}
              onChange={(eyebrow) => updateHero("eyebrow", eyebrow)}
              maxLength={homepageLimits.heroEyebrow}
              required
            />

            <Row>
              <TextField
                label="Heading"
                value={form.hero.heading}
                onChange={(heading) => updateHero("heading", heading)}
                maxLength={homepageLimits.heading}
                required
              />
              <TextField
                label="Accent line"
                value={form.hero.accent}
                onChange={(accent) => updateHero("accent", accent)}
                maxLength={homepageLimits.accent}
                hint="Second line, shown in blue italic. Leave empty for a single-line heading."
              />
            </Row>

            <TextArea
              label="Paragraph"
              value={form.hero.paragraph}
              onChange={(paragraph) => updateHero("paragraph", paragraph)}
              maxLength={homepageLimits.paragraph}
              required
              counter
              rows={4}
            />

            <Row>
              <TextField
                label="Button label"
                value={form.hero.buttonLabel}
                onChange={(buttonLabel) => updateHero("buttonLabel", buttonLabel)}
                maxLength={homepageLimits.buttonLabel}
                required
              />
              <TextField
                label="Button link"
                value={form.hero.buttonHref}
                onChange={(buttonHref) => updateHero("buttonHref", buttonHref)}
                maxLength={homepageLimits.buttonHref}
                hint="Internal path (e.g. /contact) or full https:// URL."
                required
              />
            </Row>

            <MediaList
              label="Marquee row 1"
              hint="Scrolls left. Add images in the order they should appear; looping and speed are calculated automatically."
              items={form.hero.gallery.rowOne}
              onChange={(rowOne) =>
                updateHero("gallery", { ...form.hero.gallery, rowOne })
              }
              max={homepageLimits.marqueePerRow}
              onUploadingChange={uploadHandlers.onUploadingChange}
              onError={uploadHandlers.onError}
            />

            <MediaList
              label="Marquee row 2"
              hint="Scrolls right. Add images in the order they should appear; looping and speed are calculated automatically."
              items={form.hero.gallery.rowTwo}
              onChange={(rowTwo) =>
                updateHero("gallery", { ...form.hero.gallery, rowTwo })
              }
              max={homepageLimits.marqueePerRow}
              onUploadingChange={uploadHandlers.onUploadingChange}
              onError={uploadHandlers.onError}
            />
          </Section>

          <Section
            id="video"
            title="Video section"
            description="The showreel block below the hero."
            onFocusCapture={() => setActivePreview("video")}
            onPointerDownCapture={() => setActivePreview("video")}
          >
            <TextField
              label="Subheading (eyebrow)"
              value={form.video.eyebrow}
              onChange={(eyebrow) => updateVideo("eyebrow", eyebrow)}
              maxLength={homepageLimits.videoEyebrow}
              required
            />

            <Row>
              <TextField
                label="Heading"
                value={form.video.heading}
                onChange={(heading) => updateVideo("heading", heading)}
                maxLength={homepageLimits.heading}
                required
              />
              <TextField
                label="Accent line"
                value={form.video.accent}
                onChange={(accent) => updateVideo("accent", accent)}
                maxLength={homepageLimits.accent}
                hint="Second line, shown in blue italic. Leave empty for a single-line heading."
              />
            </Row>

            <TextField
              label="Video link"
              value={form.video.videoUrl}
              onChange={(videoUrl) => updateVideo("videoUrl", videoUrl)}
              maxLength={homepageLimits.videoUrl}
              hint="Direct video URL (.mp4) or a local path."
              required
            />

            <ImageField
              label="Cover image"
              value={form.video.cover}
              onChange={(cover) => updateVideo("cover", cover)}
              onUploadingChange={uploadHandlers.onUploadingChange}
              onError={uploadHandlers.onError}
              previewClassName="aspect-video w-48"
              hint="Frame shown while the video loads."
              required
            />

            <TextArea
              label="Paragraph"
              value={form.video.paragraph}
              onChange={(paragraph) => updateVideo("paragraph", paragraph)}
              maxLength={homepageLimits.paragraph}
              hint="Shown under the video. Leave empty to hide it."
              counter
              rows={4}
            />
          </Section>

          <Section
            id="reviews"
            title="Reviews"
            description="Client reviews in the scrolling columns. The section heading stays fixed."
            onFocusCapture={() => setActivePreview("reviews")}
            onPointerDownCapture={() => setActivePreview("reviews")}
          >
            <ReviewList
              items={form.reviews.items}
              onChange={updateReviews}
              onUploadingChange={uploadHandlers.onUploadingChange}
              onError={uploadHandlers.onError}
            />
          </Section>
        </div>

        <aside className="order-first flex min-w-0 flex-col gap-4 xl:order-none xl:sticky xl:top-6 xl:max-h-[calc(100dvh-3rem)] xl:self-start xl:overflow-y-auto xl:pr-1">
          <HomepagePreviewPanel
            content={form}
            active={activePreview}
            onActiveChange={setActivePreview}
          />

          <div className={cn(adminPanel, "p-5")}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
              Homepage
            </p>
            <p className="mt-3 text-[13px] text-body">
              {updatedAt
                ? `Last saved ${formatDate(updatedAt)}.`
                : "Using the default content — not saved yet."}
            </p>
            <p className="mt-2 text-[12px] text-white/45">
              {dirty ? "You have unsaved changes." : "Changes publish immediately on save."}
            </p>
          </div>

          <nav className={cn(adminPanel, "p-5")}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
              On this page
            </p>
            <ul className="mt-3 flex flex-col gap-1">
              {sectionLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setActivePreview(item.id)}
                    className="block rounded-md px-2 py-1.5 text-[13px] text-body transition-colors hover:bg-white/[0.05] hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </form>
  );
}
