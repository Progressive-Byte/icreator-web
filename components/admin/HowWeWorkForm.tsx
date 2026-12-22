"use client";

import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { refreshHowWeWork } from "@/app/admin/(panel)/how-we-work/actions";
import {
  HowWeWorkPreviewPanel,
  type PreviewSection,
} from "@/components/admin/how-we-work-form/previews";
import {
  AllianceSideList,
  FaqListEditor,
  PlanListEditor,
  ResponsePointList,
  StepListEditor,
} from "@/components/admin/how-we-work-form/lists";
import {
  fromRecord,
  toInput,
  validate,
} from "@/components/admin/how-we-work-form/model";
import { PageHeader } from "@/components/admin/PageHeader";
import {
  ImageField,
  PairList,
  Row,
  Section,
  SelectField,
  StringList,
  TextArea,
  TextField,
} from "@/components/admin/project-form/fields";
import { adminPanel } from "@/components/admin/styles";
import { buttonStyles } from "@/components/ui/Button";
import {
  getAdminHowWeWork,
  listAdminServices,
  updateAdminHowWeWork,
} from "@/lib/api/admin";
import { ApiError } from "@/lib/api/client";
import { howWeWorkLimits } from "@/lib/content/how-we-work-content";
import { cn, formatDate } from "@/lib/utils";
import type { HowWeWorkContent, ServiceRecord } from "@/types";

const sectionLinks: Array<{ id: PreviewSection; anchor: string; label: string }> = [
  { id: "hero", anchor: "hero", label: "Hero" },
  { id: "plans", anchor: "plans", label: "Plans" },
  { id: "alliance", anchor: "alliance", label: "Alliance team" },
  { id: "process", anchor: "process", label: "Process" },
  { id: "growCare", anchor: "grow-care", label: "Grow-care" },
  { id: "response", anchor: "response", label: "Response" },
  { id: "languages", anchor: "languages", label: "Languages" },
  { id: "faq", anchor: "faq", label: "FAQ" },
  { id: "consult", anchor: "consult", label: "Book a consult" },
];

type MainSectionKey = Exclude<keyof HowWeWorkContent, "hero">;

export function HowWeWorkForm() {
  const [initial, setInitial] = useState<HowWeWorkContent | null>(null);
  const [form, setForm] = useState<HowWeWorkContent | null>(null);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reload, setReload] = useState(0);
  const [saving, setSaving] = useState(false);
  const [uploads, setUploads] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [savedNote, setSavedNote] = useState<string | null>(null);
  const [activePreview, setActivePreview] = useState<PreviewSection>("hero");
  const [serviceList, setServiceList] = useState<ServiceRecord[]>([]);

  useEffect(() => {
    let active = true;

    getAdminHowWeWork()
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
          error instanceof Error ? error.message : "Could not load the How We Work page content.",
        );
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reload]);

  useEffect(() => {
    let active = true;

    listAdminServices({ pageSize: 100 })
      .then((result) => {
        if (active) setServiceList(result.items);
      })
      .catch(() => {
        // The form still works; the select keeps the current value.
      });

    return () => {
      active = false;
    };
  }, []);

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

  function updateHero<K extends keyof HowWeWorkContent["hero"]>(
    key: K,
    value: HowWeWorkContent["hero"][K],
  ) {
    setForm((current) =>
      current ? { ...current, hero: { ...current.hero, [key]: value } } : current,
    );
  }

  function updateSection<K extends MainSectionKey>(
    key: K,
    patch: Partial<HowWeWorkContent[K]>,
  ) {
    setForm((current) =>
      current
        ? ({ ...current, [key]: { ...current[key], ...patch } } as HowWeWorkContent)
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
      const saved = await updateAdminHowWeWork(toInput(form));
      const content = fromRecord(saved);

      setInitial(content);
      setForm(content);
      setUpdatedAt(saved.updatedAt ?? null);

      try {
        await refreshHowWeWork();
        setSavedNote("Saved. The How We Work page is updated.");
      } catch (refreshError) {
        console.error("How We Work page saved, but cache refresh failed.", refreshError);
        setSavedNote("Saved. The How We Work page cache will refresh shortly.");
      }
    } catch (submitError) {
      setError(
        submitError instanceof ApiError
          ? submitError.message
          : "Could not save the How We Work page content. Please try again.",
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="text-[14px] text-body">Loading How We Work page…</p>;
  }

  if (!form || !initial) {
    return (
      <div className={cn(adminPanel, "p-5 sm:p-6")}>
        <p role="alert" className="text-[14px] text-[#ff8a8a]">
          {loadError ?? "Could not load the How We Work page content."}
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

  const serviceOptions = Array.from(
    new Set(
      ["Not sure yet", ...serviceList.map((service) => service.title), form.consult.service].filter(
        Boolean,
      ),
    ),
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <PageHeader
        title="How we work"
        description="Manage the hero, plans, team, process and other sections shown on the public How We Work page."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/how-we-work"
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
            description="The top panel of the How We Work page, including its numbered section chips."
            onFocusCapture={() => setActivePreview("hero")}
            onPointerDownCapture={() => setActivePreview("hero")}
          >
            <Row>
              <TextField
                label="Heading"
                required
                maxLength={howWeWorkLimits.heading}
                value={form.hero.heading}
                onChange={(heading) => updateHero("heading", heading)}
              />
              <TextField
                label="Accent line"
                maxLength={howWeWorkLimits.accent}
                value={form.hero.accent}
                onChange={(accent) => updateHero("accent", accent)}
                hint="Second line of the heading."
              />
            </Row>
            <TextArea
              label="Copy"
              required
              counter
              maxLength={howWeWorkLimits.heroCopy}
              rows={3}
              value={form.hero.copy}
              onChange={(copy) => updateHero("copy", copy)}
            />
            <Row>
              <TextField
                label="Link label"
                required
                maxLength={howWeWorkLimits.linkLabel}
                value={form.hero.linkLabel}
                onChange={(linkLabel) => updateHero("linkLabel", linkLabel)}
              />
              <TextField
                label="Link"
                required
                maxLength={howWeWorkLimits.linkHref}
                value={form.hero.linkHref}
                onChange={(linkHref) => updateHero("linkHref", linkHref)}
                hint="Anchor (#book), path (/services) or full URL."
              />
            </Row>
            <Row>
              <ImageField
                label="Left artwork"
                required
                showAlt={false}
                value={form.hero.artLeft}
                onChange={(artLeft) => updateHero("artLeft", artLeft)}
                onUploadingChange={uploadHandlers.onUploadingChange}
                onError={uploadHandlers.onError}
                previewClassName="aspect-square w-24"
                hint="Shown beside the hero copy on wide screens."
              />
              <ImageField
                label="Right artwork"
                required
                showAlt={false}
                value={form.hero.artRight}
                onChange={(artRight) => updateHero("artRight", artRight)}
                onUploadingChange={uploadHandlers.onUploadingChange}
                onError={uploadHandlers.onError}
                previewClassName="aspect-square w-24"
              />
            </Row>
          </Section>

          <Section
            id="plans"
            title="Plans"
            description="The monthly Alliance plan cards."
            onFocusCapture={() => setActivePreview("plans")}
            onPointerDownCapture={() => setActivePreview("plans")}
          >
            <TextField
              label="Hero chip label"
              required
              maxLength={howWeWorkLimits.navLabel}
              value={form.plans.navLabel}
              onChange={(navLabel) => updateSection("plans", { navLabel })}
              hint="Shown in the numbered chip row in the hero."
            />
            <TextField
              label="Eyebrow"
              required
              maxLength={howWeWorkLimits.eyebrow}
              value={form.plans.eyebrow}
              onChange={(eyebrow) => updateSection("plans", { eyebrow })}
            />
            <Row>
              <TextField
                label="Heading"
                required
                maxLength={howWeWorkLimits.sectionHeading}
                value={form.plans.heading}
                onChange={(heading) => updateSection("plans", { heading })}
              />
              <TextField
                label="Accent line"
                maxLength={howWeWorkLimits.sectionAccent}
                value={form.plans.accent}
                onChange={(accent) => updateSection("plans", { accent })}
              />
            </Row>
            <TextArea
              label="Copy"
              required
              counter
              maxLength={howWeWorkLimits.sectionCopy}
              rows={3}
              value={form.plans.copy}
              onChange={(copy) => updateSection("plans", { copy })}
            />
            <PlanListEditor
              items={form.plans.items}
              onChange={(items) => updateSection("plans", { items })}
            />
          </Section>

          <Section
            id="alliance"
            title="Alliance team"
            description="The two sides working together, and the summary stats beneath them."
            onFocusCapture={() => setActivePreview("alliance")}
            onPointerDownCapture={() => setActivePreview("alliance")}
          >
            <TextField
              label="Hero chip label"
              required
              maxLength={howWeWorkLimits.navLabel}
              value={form.alliance.navLabel}
              onChange={(navLabel) => updateSection("alliance", { navLabel })}
            />
            <TextField
              label="Eyebrow"
              required
              maxLength={howWeWorkLimits.eyebrow}
              value={form.alliance.eyebrow}
              onChange={(eyebrow) => updateSection("alliance", { eyebrow })}
            />
            <Row>
              <TextField
                label="Heading"
                required
                maxLength={howWeWorkLimits.sectionHeading}
                value={form.alliance.heading}
                onChange={(heading) => updateSection("alliance", { heading })}
              />
              <TextField
                label="Accent line"
                maxLength={howWeWorkLimits.sectionAccent}
                value={form.alliance.accent}
                onChange={(accent) => updateSection("alliance", { accent })}
              />
            </Row>
            <AllianceSideList
              items={form.alliance.sides}
              onChange={(sides) => updateSection("alliance", { sides })}
              onUploadingChange={uploadHandlers.onUploadingChange}
              onError={uploadHandlers.onError}
            />
            <PairList
              label="Stats"
              items={form.alliance.stats}
              onChange={(stats) => updateSection("alliance", { stats })}
              keys={["value", "label"]}
              placeholders={["One contact", "your lead receives every request"]}
              max={howWeWorkLimits.stats}
              addLabel="Add stat"
            />
          </Section>

          <Section
            id="process"
            title="Process"
            description="The eight-stage process panel."
            onFocusCapture={() => setActivePreview("process")}
            onPointerDownCapture={() => setActivePreview("process")}
          >
            <TextField
              label="Hero chip label"
              required
              maxLength={howWeWorkLimits.navLabel}
              value={form.process.navLabel}
              onChange={(navLabel) => updateSection("process", { navLabel })}
            />
            <TextField
              label="Eyebrow"
              required
              maxLength={howWeWorkLimits.eyebrow}
              value={form.process.eyebrow}
              onChange={(eyebrow) => updateSection("process", { eyebrow })}
            />
            <Row>
              <TextField
                label="Heading"
                required
                maxLength={howWeWorkLimits.sectionHeading}
                value={form.process.heading}
                onChange={(heading) => updateSection("process", { heading })}
              />
              <TextField
                label="Accent line"
                maxLength={howWeWorkLimits.sectionAccent}
                value={form.process.accent}
                onChange={(accent) => updateSection("process", { accent })}
              />
            </Row>
            <TextField
              label="Pill"
              required
              maxLength={howWeWorkLimits.sectionCopy}
              value={form.process.pill}
              onChange={(pill) => updateSection("process", { pill })}
              hint="Shown at the top right of the dark process panel."
            />
            <StepListEditor
              label="Steps"
              items={form.process.steps}
              onChange={(steps) => updateSection("process", { steps })}
            />
          </Section>

          <Section
            id="grow-care"
            title="GROW-CARE"
            description="The delivery loop stats, image and six steps."
            onFocusCapture={() => setActivePreview("growCare")}
            onPointerDownCapture={() => setActivePreview("growCare")}
          >
            <TextField
              label="Hero chip label"
              required
              maxLength={howWeWorkLimits.navLabel}
              value={form.growCare.navLabel}
              onChange={(navLabel) => updateSection("growCare", { navLabel })}
            />
            <TextField
              label="Eyebrow"
              required
              maxLength={howWeWorkLimits.eyebrow}
              value={form.growCare.eyebrow}
              onChange={(eyebrow) => updateSection("growCare", { eyebrow })}
            />
            <Row>
              <TextField
                label="Heading"
                required
                maxLength={howWeWorkLimits.sectionHeading}
                value={form.growCare.heading}
                onChange={(heading) => updateSection("growCare", { heading })}
              />
              <TextField
                label="Accent line"
                maxLength={howWeWorkLimits.sectionAccent}
                value={form.growCare.accent}
                onChange={(accent) => updateSection("growCare", { accent })}
              />
            </Row>
            <PairList
              label="Stats"
              items={form.growCare.stats}
              onChange={(stats) => updateSection("growCare", { stats })}
              keys={["value", "label"]}
              placeholders={["Every stage", "the loop repeats, not a one-off"]}
              max={howWeWorkLimits.stats}
              addLabel="Add stat"
            />
            <ImageField
              label="Image"
              required
              value={form.growCare.image}
              onChange={(image) => updateSection("growCare", { image })}
              onUploadingChange={uploadHandlers.onUploadingChange}
              onError={uploadHandlers.onError}
              previewClassName="aspect-[4/3] w-36"
            />
            <StepListEditor
              label="Steps"
              items={form.growCare.steps}
              onChange={(steps) => updateSection("growCare", { steps })}
            />
          </Section>

          <Section
            id="response"
            title="Response"
            description="The statement and response-level points."
            onFocusCapture={() => setActivePreview("response")}
            onPointerDownCapture={() => setActivePreview("response")}
          >
            <TextField
              label="Hero chip label"
              required
              maxLength={howWeWorkLimits.navLabel}
              value={form.response.navLabel}
              onChange={(navLabel) => updateSection("response", { navLabel })}
            />
            <TextArea
              label="Statement"
              required
              counter
              maxLength={howWeWorkLimits.sectionCopy}
              rows={2}
              value={form.response.statement}
              onChange={(statement) => updateSection("response", { statement })}
            />
            <TextArea
              label="Muted line"
              required
              counter
              maxLength={howWeWorkLimits.sectionCopy}
              rows={2}
              value={form.response.muted}
              onChange={(muted) => updateSection("response", { muted })}
              hint="Shown after the statement in the lighter text colour."
            />
            <ResponsePointList
              items={form.response.points}
              onChange={(points) => updateSection("response", { points })}
              onUploadingChange={uploadHandlers.onUploadingChange}
              onError={uploadHandlers.onError}
            />
          </Section>

          <Section
            id="languages"
            title="Languages"
            description="The working languages section, photo and CTA."
            onFocusCapture={() => setActivePreview("languages")}
            onPointerDownCapture={() => setActivePreview("languages")}
          >
            <TextField
              label="Hero chip label"
              required
              maxLength={howWeWorkLimits.navLabel}
              value={form.languages.navLabel}
              onChange={(navLabel) => updateSection("languages", { navLabel })}
            />
            <Row>
              <TextField
                label="Heading"
                required
                maxLength={howWeWorkLimits.sectionHeading}
                value={form.languages.heading}
                onChange={(heading) => updateSection("languages", { heading })}
              />
              <TextField
                label="Accent line"
                maxLength={howWeWorkLimits.sectionAccent}
                value={form.languages.accent}
                onChange={(accent) => updateSection("languages", { accent })}
              />
            </Row>
            <ImageField
              label="Image"
              required
              value={form.languages.image}
              onChange={(image) => updateSection("languages", { image })}
              onUploadingChange={uploadHandlers.onUploadingChange}
              onError={uploadHandlers.onError}
              previewClassName="aspect-[16/9] w-36"
            />
            <StringList
              label="Languages"
              items={form.languages.items}
              onChange={(items) => updateSection("languages", { items })}
              max={howWeWorkLimits.languages}
              placeholder="Chinese"
              addLabel="Add language"
            />
            <Row>
              <TextField
                label="CTA label"
                required
                maxLength={howWeWorkLimits.buttonLabel}
                value={form.languages.ctaLabel}
                onChange={(ctaLabel) => updateSection("languages", { ctaLabel })}
              />
              <TextField
                label="CTA link"
                required
                maxLength={howWeWorkLimits.linkHref}
                value={form.languages.ctaHref}
                onChange={(ctaHref) => updateSection("languages", { ctaHref })}
                hint="Anchor (#book), path (/contact) or full URL."
              />
            </Row>
          </Section>

          <Section
            id="faq"
            title="FAQ"
            description="The frequently asked questions section."
            onFocusCapture={() => setActivePreview("faq")}
            onPointerDownCapture={() => setActivePreview("faq")}
          >
            <TextField
              label="Eyebrow"
              required
              maxLength={howWeWorkLimits.eyebrow}
              value={form.faq.eyebrow}
              onChange={(eyebrow) => updateSection("faq", { eyebrow })}
            />
            <Row>
              <TextField
                label="Heading"
                required
                maxLength={howWeWorkLimits.sectionHeading}
                value={form.faq.heading}
                onChange={(heading) => updateSection("faq", { heading })}
              />
              <TextField
                label="Accent line"
                maxLength={howWeWorkLimits.sectionAccent}
                value={form.faq.accent}
                onChange={(accent) => updateSection("faq", { accent })}
              />
            </Row>
            <TextArea
              label="Copy"
              required
              counter
              maxLength={howWeWorkLimits.sectionCopy}
              rows={2}
              value={form.faq.copy}
              onChange={(copy) => updateSection("faq", { copy })}
            />
            <FaqListEditor
              items={form.faq.items}
              onChange={(items) => updateSection("faq", { items })}
            />
          </Section>

          <Section
            id="consult"
            title="Book a consult"
            description="The consult form panel at the bottom of the page."
            onFocusCapture={() => setActivePreview("consult")}
            onPointerDownCapture={() => setActivePreview("consult")}
          >
            <Row>
              <TextField
                label="Heading"
                required
                maxLength={howWeWorkLimits.sectionHeading}
                value={form.consult.heading}
                onChange={(heading) => updateSection("consult", { heading })}
              />
              <TextField
                label="Accent line"
                maxLength={howWeWorkLimits.sectionAccent}
                value={form.consult.accent}
                onChange={(accent) => updateSection("consult", { accent })}
              />
            </Row>
            <TextArea
              label="Copy"
              required
              counter
              maxLength={howWeWorkLimits.sectionCopy}
              rows={2}
              value={form.consult.copy}
              onChange={(copy) => updateSection("consult", { copy })}
            />
            <Row>
              <SelectField
                label="Default service"
                required
                value={form.consult.service}
                options={serviceOptions}
                onChange={(service) => updateSection("consult", { service })}
                hint="Pre-selected in the consult form's service dropdown."
              />
              <TextField
                label="Button label"
                required
                maxLength={howWeWorkLimits.buttonLabel}
                value={form.consult.button}
                onChange={(button) => updateSection("consult", { button })}
              />
            </Row>
          </Section>
        </div>

        <aside className="flex min-w-0 flex-col gap-4 xl:sticky xl:top-6 xl:self-start">
          <HowWeWorkPreviewPanel
            content={form}
            active={activePreview}
            onActiveChange={goToSection}
          />

          <div className={cn(adminPanel, "p-5")}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
              How we work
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
                    onClick={(event) => {
                      event.preventDefault();
                      goToSection(item.id);
                    }}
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
