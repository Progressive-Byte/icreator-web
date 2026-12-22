"use client";

import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { refreshAbout } from "@/app/admin/(panel)/about/actions";
import {
  AboutPreviewPanel,
  type PreviewSection,
} from "@/components/admin/about-form/previews";
import { ParagraphList, TeamMemberList } from "@/components/admin/about-form/lists";
import { fromRecord, toInput, validate } from "@/components/admin/about-form/model";
import { PageHeader } from "@/components/admin/PageHeader";
import {
  ImageField,
  PairList,
  Row,
  Section,
  TextArea,
  TextField,
} from "@/components/admin/project-form/fields";
import { adminPanel } from "@/components/admin/styles";
import { buttonStyles } from "@/components/ui/Button";
import { getAdminAbout, updateAdminAbout } from "@/lib/api/admin";
import { ApiError } from "@/lib/api/client";
import { aboutLimits } from "@/lib/content/about-content";
import { cn, formatDate } from "@/lib/utils";
import type { AboutContent } from "@/types";

const sectionLinks: Array<{ id: PreviewSection; anchor: string; label: string }> = [
  { id: "hero", anchor: "hero", label: "Hero" },
  { id: "whoWeAre", anchor: "who-we-are", label: "Who we are" },
  { id: "team", anchor: "team", label: "Team content" },
];

type MainSectionKey = Exclude<keyof AboutContent, "hero">;

export function AboutForm() {
  const [initial, setInitial] = useState<AboutContent | null>(null);
  const [form, setForm] = useState<AboutContent | null>(null);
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

    getAdminAbout()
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
          error instanceof Error ? error.message : "Could not load the About page content.",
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

  function updateHero<K extends keyof AboutContent["hero"]>(
    key: K,
    value: AboutContent["hero"][K],
  ) {
    setForm((current) =>
      current ? { ...current, hero: { ...current.hero, [key]: value } } : current,
    );
  }

  function updateSection<K extends MainSectionKey>(key: K, patch: Partial<AboutContent[K]>) {
    setForm((current) =>
      current
        ? ({ ...current, [key]: { ...current[key], ...patch } } as AboutContent)
        : current,
    );
  }

  function goToSection(id: PreviewSection) {
    setActivePreview(id);
    const anchor = sectionLinks.find((item) => item.id === id)?.anchor;
    if (!anchor) return;
    document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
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
      const saved = await updateAdminAbout(toInput(form));
      const content = fromRecord(saved);

      setInitial(content);
      setForm(content);
      setUpdatedAt(saved.updatedAt ?? null);

      try {
        await refreshAbout();
        setSavedNote("Saved. The About page is updated.");
      } catch (refreshError) {
        console.error("About page saved, but cache refresh failed.", refreshError);
        setSavedNote("Saved. The About page cache will refresh shortly.");
      }
    } catch (submitError) {
      setError(
        submitError instanceof ApiError
          ? submitError.message
          : "Could not save the About page content. Please try again.",
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="text-[14px] text-body">Loading About page…</p>;
  }

  if (!form || !initial) {
    return (
      <div className={cn(adminPanel, "p-5 sm:p-6")}>
        <p role="alert" className="text-[14px] text-[#ff8a8a]">
          {loadError ?? "Could not load the About page content."}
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
        title="About"
        description="Manage the hero, Who we are section and team content shown on the public About page."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/about"
              target="_blank"
              rel="noreferrer"
              className={buttonStyles({
                variant: "ghost",
                size: "md",
                className: "h-10 gap-2 px-3 text-[13px]",
              })}
            >
              <ExternalLink size={14} strokeWidth={1.75} />
              View page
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
            description="The first panel at the top of the About page."
            onFocusCapture={() => setActivePreview("hero")}
            onPointerDownCapture={() => setActivePreview("hero")}
          >
            <TextField
              label="Eyebrow"
              value={form.hero.eyebrow}
              onChange={(eyebrow) => updateHero("eyebrow", eyebrow)}
              maxLength={aboutLimits.heroEyebrow}
              required
            />

            <Row>
              <TextField
                label="Heading"
                value={form.hero.heading}
                onChange={(heading) => updateHero("heading", heading)}
                maxLength={aboutLimits.heading}
                required
              />
              <TextField
                label="Accent line"
                value={form.hero.accent}
                onChange={(accent) => updateHero("accent", accent)}
                maxLength={aboutLimits.accent}
                hint="Second line, shown in blue italic. Leave empty for a single-line heading."
              />
            </Row>

            <TextArea
              label="Paragraph"
              value={form.hero.paragraph}
              onChange={(paragraph) => updateHero("paragraph", paragraph)}
              maxLength={aboutLimits.heroParagraph}
              required
              counter
              rows={4}
            />

            <ImageField
              label="Hero image"
              value={form.hero.image}
              onChange={(image) => updateHero("image", image)}
              onUploadingChange={uploadHandlers.onUploadingChange}
              onError={uploadHandlers.onError}
              previewClassName="aspect-[16/7] w-48"
              required
            />
          </Section>

          <Section
            id="who-we-are"
            title="Who we are"
            description="The introduction block and the stats row below it."
            onFocusCapture={() => setActivePreview("whoWeAre")}
            onPointerDownCapture={() => setActivePreview("whoWeAre")}
          >
            <TextField
              label="Eyebrow"
              value={form.whoWeAre.eyebrow}
              onChange={(eyebrow) => updateSection("whoWeAre", { eyebrow })}
              maxLength={aboutLimits.eyebrow}
              required
            />

            <Row>
              <TextField
                label="Heading"
                value={form.whoWeAre.heading}
                onChange={(heading) => updateSection("whoWeAre", { heading })}
                maxLength={aboutLimits.sectionHeading}
                required
              />
              <TextField
                label="Second line"
                value={form.whoWeAre.accent}
                onChange={(accent) => updateSection("whoWeAre", { accent })}
                maxLength={aboutLimits.sectionAccent}
                hint="Shown on the next line. Leave empty for a single-line heading."
              />
            </Row>

            <ParagraphList
              items={form.whoWeAre.paragraphs}
              onChange={(paragraphs) => updateSection("whoWeAre", { paragraphs })}
            />

            <Row>
              <ImageField
                label="Image"
                value={form.whoWeAre.image}
                onChange={(image) => updateSection("whoWeAre", { image })}
                onUploadingChange={uploadHandlers.onUploadingChange}
                onError={uploadHandlers.onError}
                previewClassName="aspect-[4/5] w-28"
                required
              />
            </Row>

            <PairList
              label="Stats"
              hint="Shown in the row under the introduction."
              items={form.whoWeAre.stats}
              onChange={(stats) => updateSection("whoWeAre", { stats })}
              keys={["value", "label"]}
              placeholders={["5+1", "service areas, one partner team"]}
              max={aboutLimits.stats}
              addLabel="Add stat"
            />
          </Section>

          <Section
            id="team"
            title="Team content"
            description="The Alliance Team heading, copy and the team member cards."
            onFocusCapture={() => setActivePreview("team")}
            onPointerDownCapture={() => setActivePreview("team")}
          >
            <TextField
              label="Eyebrow"
              value={form.team.eyebrow}
              onChange={(eyebrow) => updateSection("team", { eyebrow })}
              maxLength={aboutLimits.eyebrow}
              required
            />

            <Row>
              <TextField
                label="Heading"
                value={form.team.heading}
                onChange={(heading) => updateSection("team", { heading })}
                maxLength={aboutLimits.sectionHeading}
                required
              />
              <TextField
                label="Accent line"
                value={form.team.accent}
                onChange={(accent) => updateSection("team", { accent })}
                maxLength={aboutLimits.sectionAccent}
                hint="Second line, shown in blue italic."
              />
            </Row>

            <TextArea
              label="Copy"
              value={form.team.copy}
              onChange={(copy) => updateSection("team", { copy })}
              maxLength={aboutLimits.teamCopy}
              required
              counter
              rows={3}
            />

            <TeamMemberList
              items={form.team.members}
              onChange={(members) => updateSection("team", { members })}
              onUploadingChange={uploadHandlers.onUploadingChange}
              onError={uploadHandlers.onError}
            />
          </Section>
        </div>

        <aside className="order-first flex min-w-0 flex-col gap-4 xl:order-none xl:sticky xl:top-6 xl:max-h-[calc(100dvh-3rem)] xl:self-start xl:overflow-y-auto xl:pr-1">
          <AboutPreviewPanel
            content={form}
            active={activePreview}
            onActiveChange={goToSection}
          />

          <div className={cn(adminPanel, "p-5")}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
              About page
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
                    href={`#${item.anchor}`}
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
