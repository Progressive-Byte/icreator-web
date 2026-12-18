"use client";

import { ArrowLeft, ExternalLink, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  CheckboxGroup,
  Hint,
  ImageField,
  MediaList,
  PairList,
  Row,
  Section,
  SelectField,
  StringList,
  TagInput,
  TextArea,
  TextField,
} from "@/components/admin/project-form/fields";
import {
  caseTypeOptions,
  categoryOptions,
  fromRecord,
  limits,
  sectorOptions,
  slugify,
  toInput,
  validate,
  type ProjectFormState,
} from "@/components/admin/project-form/model";
import { adminInput, adminLabel, adminPanel } from "@/components/admin/styles";
import { buttonStyles } from "@/components/ui/Button";
import {
  createAdminProject,
  deleteAdminProject,
  listAdminProjects,
  updateAdminProject,
} from "@/lib/api/admin";
import { ApiError } from "@/lib/api/client";
import { cn } from "@/lib/utils";
import type { ProjectContent, ProjectRecord } from "@/types";

/** The form follows the case-study page from top to bottom. */
const sections = [
  { id: "card", label: "Work card & filters" },
  { id: "hero", label: "Hero" },
  { id: "overview", label: "Facts & highlights" },
  { id: "challenge", label: "01 · Challenge" },
  { id: "idea", label: "02 · Idea" },
  { id: "work", label: "03–04 · The work" },
  { id: "results", label: "05 · Results" },
  { id: "testimonial", label: "Testimonial" },
] as const;

type StoryKey = "challenge" | "idea" | "narrative" | "launch" | "results";

export function ProjectForm({ project }: { project?: ProjectRecord }) {
  const router = useRouter();
  const isEdit = Boolean(project);

  const initial = useMemo(() => fromRecord(project), [project]);
  const [form, setForm] = useState<ProjectFormState>(initial);
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [uploads, setUploads] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [otherProjects, setOtherProjects] = useState<{ slug: string; title: string }[]>([]);

  const slug = slugTouched ? form.slug : slugify(form.title);
  const content = form.content;
  const dirty = useMemo(() => JSON.stringify(form) !== JSON.stringify(initial), [form, initial]);
  const busy = saving || deleting || uploads > 0;

  // Projects to offer as the "Next project" card.
  useEffect(() => {
    let active = true;
    listAdminProjects({ pageSize: 100 })
      .then((result) => {
        if (active) {
          setOtherProjects(
            result.items
              .filter((item) => item._id !== project?._id)
              .map((item) => ({ slug: item.slug, title: item.title })),
          );
        }
      })
      .catch(() => {
        // The select still offers "Automatic"; a failed lookup should not block editing.
      });
    return () => {
      active = false;
    };
  }, [project?._id]);

  // Warn before leaving with unsaved edits.
  useEffect(() => {
    if (!dirty || saving) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, saving]);

  const set = <K extends keyof ProjectFormState>(key: K, value: ProjectFormState[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const setContent = <K extends keyof ProjectContent>(key: K, value: ProjectContent[K]) =>
    setForm((current) => ({ ...current, content: { ...current.content, [key]: value } }));

  const setStory = <K extends StoryKey>(key: K, patch: Partial<ProjectContent[K]>) =>
    setForm((current) => ({
      ...current,
      content: { ...current.content, [key]: { ...current.content[key], ...patch } },
    }));

  const uploadHandlers = {
    onUploadingChange: (active: boolean) => setUploads((count) => Math.max(0, count + (active ? 1 : -1))),
    onError: (message: string) => setError(message),
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const problem = validate(form);
    if (problem) {
      setError(problem);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setError(null);
    setSaving(true);

    try {
      const input = toInput(form, slug);

      if (project) {
        await updateAdminProject(project._id, input);
      } else {
        await createAdminProject(input);
      }

      router.push("/admin/projects");
      router.refresh();
    } catch (submitError) {
      setError(
        submitError instanceof ApiError
          ? submitError.message
          : "Could not save the project. Please try again.",
      );
      setSaving(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  async function handleDelete() {
    if (!project || !window.confirm(`Delete "${project.title}"? This cannot be undone.`)) return;

    setDeleting(true);
    setError(null);

    try {
      await deleteAdminProject(project._id);
      router.push("/admin/projects");
      router.refresh();
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete the project.");
      setDeleting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/admin/projects"
            className="mb-3 inline-flex items-center gap-2 text-[13px] font-medium text-white/50 transition-colors hover:text-white"
          >
            <ArrowLeft size={15} strokeWidth={1.75} />
            Back to projects
          </Link>
          <h1 className="text-[26px] font-normal leading-tight tracking-[-0.02em] text-white sm:text-[30px]">
            {isEdit ? "Edit project" : "New project"}
          </h1>
          <p className="mt-2 max-w-xl text-[14px] text-body">
            Every field maps to the work card or the case-study page, in page order. Changes show
            on the site within about a minute of saving.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isEdit && project ? (
            <a
              href={`/work/${project.slug}`}
              target="_blank"
              rel="noreferrer"
              className={buttonStyles({ variant: "secondary", size: "md", className: "h-10 gap-2 px-4 text-[13px]" })}
            >
              <ExternalLink size={14} strokeWidth={1.75} />
              View on site
            </a>
          ) : null}
          <Link
            href="/admin/projects"
            className={buttonStyles({ variant: "secondary", size: "md", className: "h-10 px-4 text-[13px]" })}
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={busy}
            className={buttonStyles({ variant: "cta", size: "md", className: "h-10 px-5 text-[13px] font-semibold" })}
          >
            {saving ? "Saving…" : uploads > 0 ? "Uploading…" : isEdit ? "Save changes" : "Create project"}
          </button>
        </div>
      </div>

      {error ? (
        <p
          role="alert"
          className="rounded-lg border border-[#ff8a8a]/30 bg-[#ff8a8a]/10 px-4 py-3 text-[13px] text-[#ff8a8a]"
        >
          {error}
        </p>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="flex flex-col gap-6">
          <Section
            id="card"
            title="Work card & filters"
            description="What the /work grid and the service pages show, and which filters find the project."
          >
            <TextField
              label="Title"
              required
              maxLength={160}
              value={form.title}
              onChange={(value) => set("title", value)}
              placeholder="One plan for brand, launch and content"
              hint="Card heading, page title and the next-project card."
            />
            <TextField
              label="Slug"
              maxLength={160}
              value={slug}
              onChange={(value) => {
                setSlugTouched(true);
                set("slug", value);
              }}
              placeholder="one-plan-for-brand-launch-and-content"
              hint={
                <>
                  The page address: /work/{slug || "…"}. Generated from the title until you edit it.
                  {isEdit ? " Changing it breaks links to the old address." : ""}
                </>
              }
            />
            <TextArea
              label="Summary"
              required
              counter
              maxLength={limits.summary}
              rows={3}
              value={form.summary}
              onChange={(value) => set("summary", value)}
              placeholder="A new model, a funding round and a new market landed in the same year…"
              hint="Shown in the hero and used as the page's search description."
            />
            <Row>
              <TextField
                label="Sector label"
                required
                maxLength={80}
                value={content.sector}
                onChange={(value) => setContent("sector", value)}
                placeholder="Large-model company"
                hint="Shown as “Sector · Case type” on cards and in the hero."
              />
              <SelectField
                label="Sector filter"
                required
                value={content.sectorKey}
                options={sectorOptions}
                onChange={(value) => setContent("sectorKey", value)}
                hint="The /work “All sectors” filter."
              />
            </Row>
            <Row>
              <SelectField
                label="Case type"
                required
                value={content.caseType}
                options={caseTypeOptions}
                onChange={(value) => setContent("caseType", value)}
                hint="Shown with the sector, in the breadcrumb and the case-type filter."
              />
              <TextField
                label="Result line"
                maxLength={120}
                value={content.resultLine}
                onChange={(value) => setContent("resultLine", value)}
                placeholder="One narrative at every touchpoint"
                hint="The blue line under the card. Featured cards show “Read the full case”."
              />
            </Row>
            <CheckboxGroup
              label="Service categories"
              required
              options={categoryOptions}
              value={content.categories}
              onChange={(value) => setContent("categories", value)}
              hint="The /work category filter, and the matching service page's “Selected work” list."
            />
            <TagInput
              label="Card tags"
              max={limits.tags}
              value={content.tags}
              onChange={(value) => setContent("tags", value)}
              hint="Pills on the work card."
            />
          </Section>

          <Section id="hero" title="Hero" description="The top of the case-study page.">
            <Row>
              <TextField
                label="Hero title"
                required
                maxLength={120}
                value={content.heroTitle}
                onChange={(value) => setContent("heroTitle", value)}
                placeholder="One plan for brand,"
                hint="First line, in white."
              />
              <TextField
                label="Hero accent"
                maxLength={120}
                value={content.heroAccent}
                onChange={(value) => setContent("heroAccent", value)}
                placeholder="launch and content."
                hint="Second line, in the accent gradient."
              />
            </Row>
            <TagInput
              label="Hero tags"
              max={limits.heroTags}
              value={content.heroTags}
              onChange={(value) => setContent("heroTags", value)}
              hint="Pills under the summary. Leave empty to reuse the card tags."
            />
            <ImageField
              label="Cover image"
              required
              value={content.cover}
              onChange={(value) => setContent("cover", value)}
              hint="Hero image, work card and the next-project card. Wide landscape, at least 2000px across."
              {...uploadHandlers}
            />
          </Section>

          <Section
            id="overview"
            title="Facts & highlights"
            description="The facts table and the three stat cards beside it. The section is hidden when both are empty."
          >
            <PairList
              label="Facts"
              items={content.facts}
              onChange={(value) => setContent("facts", value)}
              keys={["label", "value"]}
              placeholders={["Label, e.g. Client", "Value, e.g. Large-model company (anonymised)"]}
              max={limits.facts}
              addLabel="Add fact"
            />
            <PairList
              label="Highlights"
              items={content.highlights}
              onChange={(value) => setContent("highlights", value)}
              keys={["value", "caption"]}
              placeholders={["Value, e.g. 1 plan", "Caption, e.g. brand, launch and content together"]}
              max={limits.highlights}
              addLabel="Add highlight"
              widths="sm:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]"
            />
          </Section>

          <Section id="challenge" title="01 · Challenge" description="Hidden when the title and text are both empty.">
            <Row>
              <TextField
                label="Eyebrow"
                maxLength={60}
                value={content.challenge.eyebrow}
                onChange={(value) => setStory("challenge", { eyebrow: value })}
              />
              <TextField
                label="Title"
                maxLength={160}
                value={content.challenge.title}
                onChange={(value) => setStory("challenge", { title: value })}
              />
            </Row>
            <TextArea
              label="Text"
              maxLength={4000}
              value={content.challenge.description}
              onChange={(value) => setStory("challenge", { description: value })}
              placeholder="What the client was up against."
            />
          </Section>

          <Section id="idea" title="02 · Idea" description="The dark panel with the big quote and numbered steps.">
            <TextField
              label="Eyebrow"
              maxLength={60}
              value={content.idea.eyebrow}
              onChange={(value) => setStory("idea", { eyebrow: value })}
            />
            <TextArea
              label="Quote"
              maxLength={200}
              rows={2}
              value={content.idea.quote}
              onChange={(value) => setStory("idea", { quote: value })}
              placeholder={"“One story,\nevery milestone.”"}
              hint="Line breaks are kept. Include the quotation marks you want shown."
            />
            <TextArea
              label="Text"
              maxLength={4000}
              value={content.idea.description}
              onChange={(value) => setStory("idea", { description: value })}
            />
            <StringList
              label="Steps"
              items={content.idea.steps}
              onChange={(value) => setStory("idea", { steps: value })}
              max={limits.steps}
              placeholder="Diagnosis and one core narrative"
              addLabel="Add step"
            />
          </Section>

          <Section
            id="work"
            title="03–04 · The work"
            description="A lead image, then the narrative and launch blocks, each with up to two images."
          >
            <ImageField
              label="Lead image"
              value={content.workLead ?? { src: "", alt: "" }}
              onChange={(value) => setContent("workLead", value)}
              hint="Optional full-width image above the narrative."
              {...uploadHandlers}
            />
            {(["narrative", "launch"] as const).map((key) => (
              <div key={key} className="flex flex-col gap-4 border-t border-white/[0.08] pt-5">
                <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/55">
                  {key === "narrative" ? "03 · Narrative" : "04 · Launch"}
                </p>
                <Row>
                  <TextField
                    label="Eyebrow"
                    maxLength={60}
                    value={content[key].eyebrow}
                    onChange={(value) => setStory(key, { eyebrow: value })}
                  />
                  <TextField
                    label="Title"
                    maxLength={160}
                    value={content[key].title}
                    onChange={(value) => setStory(key, { title: value })}
                    placeholder={key === "narrative" ? "One narrative system" : "One launch, one message"}
                  />
                </Row>
                <TextArea
                  label="Text"
                  maxLength={4000}
                  rows={3}
                  value={content[key].description}
                  onChange={(value) => setStory(key, { description: value })}
                />
                <MediaList
                  label="Images"
                  items={content[key].media}
                  onChange={(value) => setStory(key, { media: value })}
                  max={limits.media}
                  hint={
                    key === "narrative"
                      ? "Two images sit side by side; one fills the width."
                      : "Two images share the row two-thirds / one-third; one fills the width."
                  }
                  {...uploadHandlers}
                />
              </div>
            ))}
          </Section>

          <Section id="results" title="05 · Results" description="Hidden when it has no title, text or metrics.">
            <Row>
              <TextField
                label="Eyebrow"
                maxLength={60}
                value={content.results.eyebrow}
                onChange={(value) => setStory("results", { eyebrow: value })}
              />
              <TextField
                label="Title"
                maxLength={160}
                value={content.results.title}
                onChange={(value) => setStory("results", { title: value })}
              />
            </Row>
            <TextArea
              label="Text"
              maxLength={4000}
              rows={3}
              value={content.results.description}
              onChange={(value) => setStory("results", { description: value })}
              hint="Show figures only with the client's approval and a stated source."
            />
            <PairList
              label="Metrics"
              items={content.results.metrics}
              onChange={(value) => setStory("results", { metrics: value })}
              keys={["title", "caption"]}
              placeholders={["Value, e.g. 3 phases", "Caption, e.g. warm-up, event day and follow-up"]}
              max={limits.metrics}
              addLabel="Add metric"
              widths="sm:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]"
            />
          </Section>

          <Section id="testimonial" title="Testimonial" description="Hidden when the quote is empty.">
            <TextArea
              label="Quote"
              maxLength={600}
              rows={3}
              value={content.testimonial.quote}
              onChange={(value) => setContent("testimonial", { ...content.testimonial, quote: value })}
              hint="Without quotation marks; the page adds them."
            />
            <Row>
              <TextField
                label="Name"
                maxLength={80}
                value={content.testimonial.name}
                onChange={(value) => setContent("testimonial", { ...content.testimonial, name: value })}
              />
              <TextField
                label="Role"
                maxLength={120}
                value={content.testimonial.role}
                onChange={(value) => setContent("testimonial", { ...content.testimonial, role: value })}
                placeholder="Founder & CEO · Large-model company"
              />
            </Row>
            <Row>
              <SelectField
                label="Rating"
                value={String(content.testimonial.rating)}
                options={["5", "4", "3", "2", "1"].map((value) => ({ value, label: `${value} stars` }))}
                onChange={(value) =>
                  setContent("testimonial", { ...content.testimonial, rating: Number(value) })
                }
              />
              <div className={adminLabel}>
                <span>Avatar colours</span>
                <div className="flex items-center gap-3">
                  {[0, 1].map((index) => (
                    <input
                      key={index}
                      type="color"
                      value={content.testimonial.avatar[index]}
                      onChange={(event) => {
                        const avatar = [...content.testimonial.avatar] as [string, string];
                        avatar[index] = event.target.value;
                        setContent("testimonial", { ...content.testimonial, avatar });
                      }}
                      aria-label={index === 0 ? "Avatar gradient start" : "Avatar gradient end"}
                      className="h-11 w-14 cursor-pointer rounded-lg border border-white/[0.12] bg-white/[0.04] p-1"
                    />
                  ))}
                  <span
                    aria-hidden
                    className="size-11 rounded-full border-[1.5px] border-white/30"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${content.testimonial.avatar[0]}, ${content.testimonial.avatar[1]})`,
                    }}
                  />
                </div>
                <Hint>The gradient shown in place of a photo.</Hint>
              </div>
            </Row>
          </Section>
        </div>

        <aside className="flex flex-col gap-6 lg:sticky lg:top-6 lg:self-start">
          <section className={cn(adminPanel, "flex flex-col gap-4 p-5")}>
            <h2 className="text-[15px] font-medium text-white">Publishing</h2>
            <label className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-2.5">
              <span className="flex flex-col gap-0.5">
                <span className="text-[13px] font-medium text-mist">Featured</span>
                <span className="text-[12px] text-white/40">Full-width card on /work.</span>
              </span>
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(event) => set("featured", event.target.checked)}
                className="h-4 w-4 accent-[var(--accent)]"
              />
            </label>
            <label className={adminLabel}>
              Display order
              <input
                type="number"
                min={0}
                max={10000}
                value={form.order}
                onChange={(event) => set("order", event.target.value)}
                className={adminInput}
              />
              <Hint>Lower numbers appear first.</Hint>
            </label>
            <label className={adminLabel}>
              Published at
              <input
                type="datetime-local"
                value={form.publishedAt}
                onChange={(event) => set("publishedAt", event.target.value)}
                className={adminInput}
              />
              <Hint>Breaks ties in display order: newer first.</Hint>
            </label>
            <SelectField
              label="Next project"
              value={content.nextProjectSlug}
              options={[
                { value: "", label: "Automatic" },
                ...otherProjects.map((item) => ({ value: item.slug, label: item.title })),
                // Keep a saved choice visible even if that project no longer exists.
                ...(content.nextProjectSlug && !otherProjects.some((item) => item.slug === content.nextProjectSlug)
                  ? [{ value: content.nextProjectSlug, label: `${content.nextProjectSlug} (not found)` }]
                  : []),
              ]}
              onChange={(value) => setContent("nextProjectSlug", value)}
              hint="The card at the end of the page. Automatic picks the first other project."
            />
          </section>

          <nav aria-label="Form sections" className={cn(adminPanel, "hidden p-3 lg:block")}>
            <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">
              Jump to
            </p>
            <ul className="flex flex-col">
              {sections.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block rounded-md px-2 py-1.5 text-[13px] text-white/60 transition-colors hover:bg-white/[0.05] hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {isEdit && project ? (
            <section className={cn(adminPanel, "flex flex-col gap-4 p-5")}>
              <h2 className="text-[15px] font-medium text-white">Record</h2>
              <dl className="flex flex-col gap-2 text-[12px]">
                <div className="flex justify-between gap-3">
                  <dt className="text-white/40">ID</dt>
                  <dd className="truncate text-white/70">{project._id}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-white/40">Created</dt>
                  <dd className="text-white/70">{new Date(project.createdAt).toLocaleString()}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-white/40">Updated</dt>
                  <dd className="text-white/70">{new Date(project.updatedAt).toLocaleString()}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => void handleDelete()}
                disabled={busy}
                className="inline-flex items-center gap-1.5 self-start text-[12px] font-medium text-white/45 transition-colors hover:text-[#ff8a8a] disabled:opacity-50"
              >
                <Trash2 size={13} strokeWidth={1.75} />
                {deleting ? "Deleting…" : "Delete project"}
              </button>
            </section>
          ) : null}
        </aside>
      </div>
    </form>
  );
}
