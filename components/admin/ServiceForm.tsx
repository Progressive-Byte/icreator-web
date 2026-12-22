"use client";

import { ArrowLeft, ExternalLink, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { refreshServices } from "@/app/admin/(panel)/services/actions";
import {
  Hint,
  PairList,
  Row,
  Section,
  SelectField,
  StringList,
  TagInput,
  TextArea,
  TextField,
} from "@/components/admin/project-form/fields";
import { ContentImageField, NumberField } from "@/components/admin/service-form/fields";
import {
  CaseList,
  ChannelGroupList,
  FaqList,
  PointList,
  ServicePairList,
  SituationFeatureList,
} from "@/components/admin/service-form/lists";
import {
  fromRecord,
  toInput,
  validate,
  withFeatureKind,
  type ServiceFormState,
} from "@/components/admin/service-form/model";
import { adminInput, adminLabel, adminPanel } from "@/components/admin/styles";
import { buttonStyles } from "@/components/ui/Button";
import {
  createAdminService,
  deleteAdminService,
  listAdminServices,
  updateAdminService,
} from "@/lib/api/admin";
import { ApiError } from "@/lib/api/client";
import { serviceLimits, slugifyServiceSlug } from "@/lib/content/services-content";
import { projectCategories } from "@/lib/data/project-filters";
import { cn } from "@/lib/utils";
import { serviceTones } from "@/types/content";
import type { ServiceFeature, ServiceRecord, ServiceTone } from "@/types";

const sections = [
  { id: "card", label: "Service row" },
  { id: "hero", label: "Detail hero" },
  { id: "why", label: "Why" },
  { id: "included", label: "What's included" },
  { id: "feature", label: "Feature section" },
  { id: "process", label: "Process" },
  { id: "work", label: "Selected work" },
  { id: "testimonial", label: "Testimonial" },
  { id: "faq", label: "FAQ" },
  { id: "pairs", label: "Pairs well with" },
  { id: "consult", label: "Book a consult" },
] as const;

const toneOptions = serviceTones.map((tone) => ({
  value: tone,
  label: tone.charAt(0).toUpperCase() + tone.slice(1),
}));

const featureKindOptions = [
  { value: "moments", label: "Moments (image cards)" },
  { value: "channels", label: "Channels / groups" },
  { value: "types", label: "Types (stats + cards)" },
  { value: "system", label: "System tiles" },
  { value: "situations", label: "Situations" },
];

export function ServiceForm({ service }: { service?: ServiceRecord }) {
  const router = useRouter();
  const isEdit = Boolean(service);

  const initial = useMemo(() => fromRecord(service), [service]);
  const [form, setForm] = useState<ServiceFormState>(initial);
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [uploads, setUploads] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [serviceList, setServiceList] = useState<ServiceRecord[]>([]);

  const slug = slugTouched ? form.slug : slugifyServiceSlug(form.title);
  const content = form.content;
  const busy = saving || deleting || uploads > 0;
  const dirty = useMemo(() => JSON.stringify(form) !== JSON.stringify(initial), [form, initial]);

  useEffect(() => {
    let active = true;

    listAdminServices({ pageSize: 100 })
      .then((result) => {
        if (active) setServiceList(result.items);
      })
      .catch(() => {
        // The form still works; selects just fall back to the current value.
      });

    return () => {
      active = false;
    };
  }, []);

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

  const set = <K extends keyof ServiceFormState>(key: K, value: ServiceFormState[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const updateContent = <K extends keyof ServiceFormState["content"]>(
    key: K,
    value: ServiceFormState["content"][K],
  ) =>
    setForm((current) => ({
      ...current,
      content: { ...current.content, [key]: value },
    }));

  const updateFact = (index: 0 | 1, patch: Partial<{ value: string; label: string }>) => {
    const facts = content.hero.facts.map((fact, i) =>
      i === index ? { ...fact, ...patch } : { ...fact },
    ) as typeof content.hero.facts;
    updateContent("hero", { ...content.hero, facts });
  };

  const workCategoryOptions = [
    { value: "", label: "Choose a category" },
    ...projectCategories.slice(1).map((category) => ({ value: category, label: category })),
    ...(content.workCategory &&
    !(projectCategories as readonly string[]).includes(content.workCategory)
      ? [{ value: content.workCategory, label: `${content.workCategory} (custom)` }]
      : []),
  ];

  const pairOptions = serviceList
    .filter((item) => item._id !== service?._id && item.slug !== slug)
    .map((item) => ({ value: item.slug, label: item.title }));

  const consultTitleSet = new Set<string>(["Not sure yet"]);
  for (const item of serviceList) {
    if (item.title.trim()) consultTitleSet.add(item.title.trim());
  }
  if (form.title.trim()) consultTitleSet.add(form.title.trim());
  if (content.consult.service.trim()) consultTitleSet.add(content.consult.service.trim());
  const consultServiceOptions = [
    { value: "", label: "Choose a service" },
    ...[...consultTitleSet].map((title) => ({ value: title, label: title })),
  ];

  async function refreshCache() {
    try {
      await refreshServices();
    } catch (refreshError) {
      console.error("Service saved, but cache refresh failed.", refreshError);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const problem = validate(form, slug);
    if (problem) {
      setError(problem);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setError(null);
    setSaving(true);

    try {
      const input = toInput(form, slug);

      if (service) {
        await updateAdminService(service._id, input);
      } else {
        await createAdminService(input);
      }

      await refreshCache();
      router.push("/admin/services");
      router.refresh();
    } catch (submitError) {
      setError(
        submitError instanceof ApiError
          ? submitError.message
          : "Could not save the service. Please try again.",
      );
      setSaving(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  async function handleDelete() {
    if (!service || !window.confirm(`Delete "${service.title}"? This cannot be undone.`)) return;

    setDeleting(true);
    setError(null);

    try {
      await deleteAdminService(service._id);
      await refreshCache();
      router.push("/admin/services");
      router.refresh();
    } catch (deleteError) {
      setError(
        deleteError instanceof Error ? deleteError.message : "Could not delete the service.",
      );
      setDeleting(false);
    }
  }

  const feature = content.feature;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/admin/services"
            className="mb-3 inline-flex items-center gap-2 text-[13px] font-medium text-white/50 transition-colors hover:text-white"
          >
            <ArrowLeft size={15} strokeWidth={1.75} />
            Back to services
          </Link>
          <h1 className="text-[26px] font-normal leading-tight tracking-[-0.02em] text-white sm:text-[30px]">
            {isEdit ? "Edit service" : "New service"}
          </h1>
          <p className="mt-2 max-w-xl text-[14px] text-body">
            The service row and its full /services/[slug] page, in page order. Changes show on the
            site within about a minute of saving.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isEdit && service ? (
            <a
              href={`/services/${service.slug}`}
              target="_blank"
              rel="noreferrer"
              className={buttonStyles({
                variant: "secondary",
                size: "md",
                className: "h-10 gap-2 px-4 text-[13px]",
              })}
            >
              <ExternalLink size={14} strokeWidth={1.75} />
              View on site
            </a>
          ) : null}
          <Link
            href="/admin/services"
            className={buttonStyles({
              variant: "secondary",
              size: "md",
              className: "h-10 px-4 text-[13px]",
            })}
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={busy}
            className={buttonStyles({
              variant: "cta",
              size: "md",
              className: "h-10 px-5 text-[13px] font-semibold",
            })}
          >
            {saving ? "Saving…" : uploads > 0 ? "Uploading…" : isEdit ? "Save changes" : "Create service"}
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
            title="Service row & card"
            description="What /services, the homepage Services cards, About and the detail hero show."
          >
            <TextField
              label="Title"
              required
              maxLength={serviceLimits.title}
              value={form.title}
              onChange={(value) => set("title", value)}
              placeholder="Brand strategy & narrative"
              hint="Row heading, card title, hero breadcrumb and detail metadata."
            />
            <TextField
              label="Slug"
              maxLength={serviceLimits.slug}
              value={slug}
              onChange={(value) => {
                setSlugTouched(true);
                set("slug", value);
              }}
              placeholder="brand-strategy-narrative"
              hint={
                <>
                  The page address: /services/{slug || "…"}. Generated from the title until you edit
                  it.
                  {isEdit ? " Changing it breaks links to the old address." : ""}
                </>
              }
            />
            <Row>
              <TextField
                label="Short title"
                required
                maxLength={serviceLimits.shortTitle}
                value={form.shortTitle}
                onChange={(value) => set("shortTitle", value)}
                placeholder="Brand strategy"
                hint="Used in compact lists and pair cards."
              />
              <TextField
                label="Explore label"
                required
                maxLength={serviceLimits.exploreLabel}
                value={form.exploreLabel}
                onChange={(value) => set("exploreLabel", value)}
                placeholder="brand strategy & narrative"
                hint='Used in the "Explore …" wording.'
              />
            </Row>
            <TextArea
              label="Description"
              required
              counter
              maxLength={serviceLimits.description}
              rows={3}
              value={form.description}
              onChange={(value) => set("description", value)}
              hint="Shown on the /services row and the hero on the homepage Services card."
            />
            <SelectField
              label="Tone"
              required
              value={form.tone}
              options={toneOptions}
              onChange={(value) => set("tone", value as ServiceTone)}
              hint="Artwork background gradient and card glow colour."
            />
            <TagInput
              label="Chips"
              max={serviceLimits.chips}
              value={form.chips}
              onChange={(value) => set("chips", value)}
              hint="Short feature tags under the row description."
            />
            <ContentImageField
              label="Artwork"
              src={form.art.src}
              onChange={(media) => set("art", { src: media.src, alt: "" })}
              required
              previewClassName="size-24 rounded-lg"
              hint="Transparent glass object shown on the card background."
              onUploadingChange={uploadHandlers.onUploadingChange}
              onError={uploadHandlers.onError}
            />
            <Row>
              <TextField
                label="Recent project"
                required
                maxLength={serviceLimits.recentProject}
                value={form.recent.project}
                onChange={(project) => set("recent", { ...form.recent, project })}
                placeholder="New positioning"
              />
              <TextField
                label="Recent company"
                required
                maxLength={serviceLimits.recentCompany}
                value={form.recent.company}
                onChange={(company) => set("recent", { ...form.recent, company })}
                placeholder="AI infrastructure startup"
              />
            </Row>
            <ContentImageField
              label="Recent thumbnail"
              src={form.recent.thumb.src}
              crop={form.recent.thumb.crop}
              onChange={(media) =>
                set("recent", {
                  ...form.recent,
                  thumb: {
                    src: media.src,
                    alt: "",
                    ...(media.crop ? { crop: media.crop } : {}),
                  },
                })
              }
              required
              previewClassName="aspect-square w-24"
              hint="Small image on the recent card overlay."
              onUploadingChange={uploadHandlers.onUploadingChange}
              onError={uploadHandlers.onError}
            />
          </Section>

          <Section
            id="hero"
            title="Detail hero"
            description="Top panel of the /services/[slug] page."
          >
            <Row>
              <SelectField
                label="Work category"
                required
                value={content.workCategory}
                options={workCategoryOptions}
                onChange={(value) => updateContent("workCategory", value)}
                hint="Used for the Selected work filter and the secondary hero button."
              />
              <TextField
                label="Hero pill"
                required
                maxLength={serviceLimits.sectionTitle}
                value={content.pill}
                onChange={(value) => updateContent("pill", value)}
                placeholder="01 · Brand strategy & narrative"
                hint="Small pill above the detail heading."
              />
            </Row>
            <Row>
              <TextField
                label="Heading"
                required
                maxLength={serviceLimits.sectionTitle}
                value={content.hero.title[0]}
                onChange={(value) =>
                  updateContent("hero", {
                    ...content.hero,
                    title: [value, content.hero.title[1]],
                  })
                }
              />
              <TextField
                label="Accent line"
                maxLength={serviceLimits.sectionTitle}
                value={content.hero.title[1]}
                onChange={(value) =>
                  updateContent("hero", {
                    ...content.hero,
                    title: [content.hero.title[0], value],
                  })
                }
                hint="Second line, shown in blue italic. Leave empty for one line."
              />
            </Row>
            <TextArea
              label="Hero copy"
              required
              counter
              maxLength={serviceLimits.heroCopy}
              rows={3}
              value={content.hero.copy}
              onChange={(value) => updateContent("hero", { ...content.hero, copy: value })}
            />
            <Row>
              <TextField
                label="Primary button label"
                required
                maxLength={serviceLimits.buttonLabel}
                value={content.hero.primary}
                onChange={(value) => updateContent("hero", { ...content.hero, primary: value })}
              />
              <TextField
                label="Secondary button label"
                required
                maxLength={serviceLimits.buttonLabel}
                value={content.hero.secondary}
                onChange={(value) => updateContent("hero", { ...content.hero, secondary: value })}
              />
            </Row>
            <Row>
              <TextField
                label="Fact 1 value"
                required
                maxLength={serviceLimits.factValue}
                value={content.hero.facts[0].value}
                onChange={(value) => updateFact(0, { value })}
                placeholder="Messaging house"
              />
              <TextField
                label="Fact 1 label"
                required
                maxLength={serviceLimits.factLabel}
                value={content.hero.facts[0].label}
                onChange={(value) => updateFact(0, { label: value })}
                placeholder="Core deliverable"
              />
            </Row>
            <Row>
              <TextField
                label="Fact 2 value"
                required
                maxLength={serviceLimits.factValue}
                value={content.hero.facts[1].value}
                onChange={(value) => updateFact(1, { value })}
                placeholder="One core message"
              />
              <TextField
                label="Fact 2 label"
                required
                maxLength={serviceLimits.factLabel}
                value={content.hero.facts[1].label}
                onChange={(value) => updateFact(1, { label: value })}
                placeholder="Multi-faceted reach"
              />
            </Row>
            <NumberField
              label="Artwork size (optional)"
              value={content.hero.artSize}
              onChange={(value) => updateContent("hero", { ...content.hero, artSize: value })}
              min={1}
              max={2000}
              hint="Desktop pixel size of the artwork on the hero card. Leave empty for the default (360); use 450 for the event/bottle artwork."
            />
          </Section>

          <Section id="why" title="Why / statement" description="The statement section under the hero.">
            <TextField
              label="Statement"
              required
              maxLength={serviceLimits.whyStatement}
              value={content.why.statement}
              onChange={(value) => updateContent("why", { ...content.why, statement: value })}
              placeholder="A clear brand saves explaining."
            />
            <TextArea
              label="Muted line"
              required
              counter
              maxLength={serviceLimits.whyMuted}
              rows={2}
              value={content.why.muted}
              onChange={(value) => updateContent("why", { ...content.why, muted: value })}
            />
            <NumberField
              label="Statement max width (optional)"
              value={content.why.maxWidth}
              onChange={(value) => updateContent("why", { ...content.why, maxWidth: value })}
              min={1}
              max={4000}
              hint="Leave empty for the default width."
            />
            <PointList
              label="Why points"
              addLabel="Add why point"
              items={content.why.points}
              onChange={(points) => updateContent("why", { ...content.why, points })}
              max={serviceLimits.featureItems}
              allowImage
              onUploadingChange={uploadHandlers.onUploadingChange}
              onError={uploadHandlers.onError}
            />
          </Section>

          <Section id="included" title="What's included" description="The checklist panel.">
            <TextArea
              label="Copy"
              required
              counter
              maxLength={serviceLimits.longCopy}
              rows={2}
              value={content.included.copy}
              onChange={(value) => updateContent("included", { ...content.included, copy: value })}
            />
            <StringList
              label="Included items"
              items={content.included.items}
              onChange={(items) => updateContent("included", { ...content.included, items })}
              max={serviceLimits.includedItems}
              placeholder="Deliverable or activity"
              addLabel="Add item"
            />
          </Section>

          <Section
            id="feature"
            title="Feature section"
            description="The main visual section on the detail page."
          >
            <Row>
              <SelectField
                label="Layout"
                value={feature.kind}
                options={featureKindOptions}
                onChange={(value) =>
                  updateContent("feature", withFeatureKind(feature, value as ServiceFeature["kind"]))
                }
                hint="Changing the layout keeps the heading and compatible list data."
              />
              <TextField
                label="Eyebrow"
                required
                maxLength={serviceLimits.eyebrow}
                value={feature.eyebrow}
                onChange={(eyebrow) => updateContent("feature", { ...feature, eyebrow })}
              />
            </Row>
            <Row>
              <TextField
                label="Heading"
                required
                maxLength={serviceLimits.sectionTitle}
                value={feature.title[0]}
                onChange={(value) =>
                  updateContent("feature", { ...feature, title: [value, feature.title[1]] })
                }
              />
              <TextField
                label="Accent line"
                maxLength={serviceLimits.sectionTitle}
                value={feature.title[1]}
                onChange={(value) =>
                  updateContent("feature", { ...feature, title: [feature.title[0], value] })
                }
                hint="Second line, shown in blue italic. Leave empty for one line."
              />
            </Row>

            {feature.kind === "moments" ? (
              <PointList
                label="Moment cards"
                addLabel="Add moment card"
                items={feature.items}
                onChange={(items) =>
                  updateContent("feature", {
                    ...feature,
                    items: items.map((item) => ({ ...item, image: item.image ?? "" })),
                  })
                }
                max={serviceLimits.featureItems}
                imageRequired
                allowImage
                onUploadingChange={uploadHandlers.onUploadingChange}
                onError={uploadHandlers.onError}
              />
            ) : null}

            {feature.kind === "channels" ? (
              <>
                <ChannelGroupList
                  items={feature.groups}
                  onChange={(groups) => updateContent("feature", { ...feature, groups })}
                  onUploadingChange={uploadHandlers.onUploadingChange}
                  onError={uploadHandlers.onError}
                />
                <PairList
                  label="Stats"
                  items={feature.stats}
                  onChange={(stats) => updateContent("feature", { ...feature, stats })}
                  keys={["value", "label"]}
                  placeholders={["120+", "Label"]}
                  max={serviceLimits.stats}
                  addLabel="Add stat"
                />
              </>
            ) : null}

            {feature.kind === "types" ? (
              <>
                <PairList
                  label="Stats"
                  items={feature.stats}
                  onChange={(stats) => updateContent("feature", { ...feature, stats })}
                  keys={["value", "label"]}
                  placeholders={["120+", "Label"]}
                  max={serviceLimits.stats}
                  addLabel="Add stat"
                />
                <PointList
                  label="Cards"
                  addLabel="Add card"
                  items={feature.items}
                  onChange={(items) => updateContent("feature", { ...feature, items })}
                  max={serviceLimits.featureItems}
                  allowImage
                  onUploadingChange={uploadHandlers.onUploadingChange}
                  onError={uploadHandlers.onError}
                />
              </>
            ) : null}

            {feature.kind === "system" ? (
              <p className="text-[12px] leading-[1.5] text-white/40">
                The system tiles are fixed in the layout; only the eyebrow and heading are
                editable.
              </p>
            ) : null}

            {feature.kind === "situations" ? (
              <>
                <TextArea
                  label="Copy"
                  required
                  counter
                  maxLength={serviceLimits.longCopy}
                  rows={2}
                  value={feature.copy}
                  onChange={(copy) => updateContent("feature", { ...feature, copy })}
                />
                <SituationFeatureList
                  items={feature.items}
                  onChange={(items) => updateContent("feature", { ...feature, items })}
                />
              </>
            ) : null}
          </Section>

          <Section id="process" title="Process" description="How the project runs.">
            <Row>
              <TextField
                label="Heading"
                required
                maxLength={serviceLimits.sectionTitle}
                value={content.process.title[0]}
                onChange={(value) =>
                  updateContent("process", {
                    ...content.process,
                    title: [value, content.process.title[1]],
                  })
                }
              />
              <TextField
                label="Accent line"
                maxLength={serviceLimits.sectionTitle}
                value={content.process.title[1]}
                onChange={(value) =>
                  updateContent("process", {
                    ...content.process,
                    title: [content.process.title[0], value],
                  })
                }
                hint="Second line, shown in blue italic. Leave empty for one line."
              />
            </Row>
            <TextField
              label="Pill"
              required
              maxLength={serviceLimits.sectionTitle}
              value={content.process.pill}
              onChange={(value) => updateContent("process", { ...content.process, pill: value })}
            />
            <PointList
              label="Steps"
              addLabel="Add step"
              items={content.process.steps}
              onChange={(steps) => updateContent("process", { ...content.process, steps })}
              max={serviceLimits.processSteps}
              allowImage
              onUploadingChange={uploadHandlers.onUploadingChange}
              onError={uploadHandlers.onError}
            />
          </Section>

          <Section id="work" title="Selected work" description="Case cards shown on the detail page.">
            <Row>
              <TextField
                label="Heading"
                required
                maxLength={serviceLimits.sectionTitle}
                value={content.selectedWork.title[0]}
                onChange={(value) =>
                  updateContent("selectedWork", {
                    ...content.selectedWork,
                    title: [value, content.selectedWork.title[1]],
                  })
                }
              />
              <TextField
                label="Accent line"
                maxLength={serviceLimits.sectionTitle}
                value={content.selectedWork.title[1]}
                onChange={(value) =>
                  updateContent("selectedWork", {
                    ...content.selectedWork,
                    title: [content.selectedWork.title[0], value],
                  })
                }
                hint="Second line, shown in blue italic. Leave empty for one line."
              />
            </Row>
            <Row>
              <TextField
                label="Link label"
                required
                maxLength={serviceLimits.buttonLabel}
                value={content.selectedWork.linkLabel}
                onChange={(value) =>
                  updateContent("selectedWork", { ...content.selectedWork, linkLabel: value })
                }
              />
              <NumberField
                label="Work limit (optional)"
                value={content.selectedWork.limit}
                onChange={(value) =>
                  updateContent("selectedWork", { ...content.selectedWork, limit: value })
                }
                min={1}
                max={12}
                hint="Used when cases are pulled from projects. Leave empty for the default of 2."
              />
            </Row>
            <CaseList
              items={content.selectedWork.cases ?? []}
              onChange={(cases) =>
                updateContent("selectedWork", { ...content.selectedWork, cases })
              }
              onUploadingChange={uploadHandlers.onUploadingChange}
              onError={uploadHandlers.onError}
            />
          </Section>

          <Section id="testimonial" title="Testimonial" description="The dark quote panel.">
            <TextArea
              label="Lead text"
              required
              counter
              maxLength={serviceLimits.whyMuted}
              rows={3}
              value={content.testimonial.lead}
              onChange={(value) =>
                updateContent("testimonial", { ...content.testimonial, lead: value })
              }
            />
            <TextArea
              label="Highlighted closing text"
              required
              counter
              maxLength={serviceLimits.whyStatement}
              rows={2}
              value={content.testimonial.highlight}
              onChange={(value) =>
                updateContent("testimonial", { ...content.testimonial, highlight: value })
              }
            />
            <Row>
              <TextField
                label="Name"
                required
                maxLength={serviceLimits.shortTitle}
                value={content.testimonial.name}
                onChange={(value) =>
                  updateContent("testimonial", { ...content.testimonial, name: value })
                }
              />
              <TextField
                label="Role"
                required
                maxLength={serviceLimits.shortTitle}
                value={content.testimonial.role}
                onChange={(value) =>
                  updateContent("testimonial", { ...content.testimonial, role: value })
                }
              />
            </Row>
          </Section>

          <Section id="faq" title="FAQ" description="Questions shown before the consult form.">
            <FaqList
              items={content.faqs}
              onChange={(faqs) => updateContent("faqs", faqs)}
            />
          </Section>

          <Section
            id="pairs"
            title="Pairs well with"
            description="Other service cards linked at the bottom of the page."
          >
            <TextField
              label="Note"
              required
              maxLength={serviceLimits.detailDescription}
              value={content.pairs.note}
              onChange={(note) => updateContent("pairs", { ...content.pairs, note })}
            />
            <ServicePairList
              items={content.pairs.items}
              onChange={(items) => updateContent("pairs", { ...content.pairs, items })}
              options={pairOptions}
            />
          </Section>

          <Section id="consult" title="Book a consult" description="The consultation form panel.">
            <Row>
              <TextField
                label="Heading"
                required
                maxLength={serviceLimits.sectionTitle}
                value={content.consult.title[0]}
                onChange={(value) =>
                  updateContent("consult", {
                    ...content.consult,
                    title: [value, content.consult.title[1]],
                  })
                }
              />
              <TextField
                label="Accent line"
                maxLength={serviceLimits.sectionTitle}
                value={content.consult.title[1]}
                onChange={(value) =>
                  updateContent("consult", {
                    ...content.consult,
                    title: [content.consult.title[0], value],
                  })
                }
                hint="Second line, shown in blue italic. Leave empty for one line."
              />
            </Row>
            <TextArea
              label="Copy"
              required
              counter
              maxLength={serviceLimits.heroCopy}
              rows={2}
              value={content.consult.copy}
              onChange={(value) => updateContent("consult", { ...content.consult, copy: value })}
            />
            <Row>
              <SelectField
                label="Default service"
                required
                value={content.consult.service}
                options={consultServiceOptions}
                onChange={(value) => updateContent("consult", { ...content.consult, service: value })}
                hint="Pre-selected in the Book-a-consult form."
              />
              <TextField
                label="Button label"
                required
                maxLength={serviceLimits.buttonLabel}
                value={content.consult.button}
                onChange={(value) => updateContent("consult", { ...content.consult, button: value })}
              />
            </Row>
            <Row>
              <NumberField
                label="Intro column width"
                required
                value={content.consult.introWidth}
                onChange={(value) =>
                  updateContent("consult", { ...content.consult, introWidth: value ?? 0 })
                }
                min={1}
                max={4000}
                hint="Desktop width in pixels of the intro column."
              />
              <NumberField
                label="Gap"
                required
                value={content.consult.gap}
                onChange={(value) =>
                  updateContent("consult", { ...content.consult, gap: value ?? 0 })
                }
                min={0}
                max={1000}
                hint="Desktop gap in pixels before the form."
              />
            </Row>
          </Section>
        </div>

        <aside className="flex flex-col gap-6 lg:sticky lg:top-6 lg:self-start">
          <section className={cn(adminPanel, "flex flex-col gap-4 p-5")}>
            <h2 className="text-[15px] font-medium text-white">Publishing</h2>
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
              <Hint>
                Lower numbers appear first. The 01, 02… numbering on the site is generated from this
                order.
              </Hint>
            </label>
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

          {isEdit && service ? (
            <section className={cn(adminPanel, "flex flex-col gap-4 p-5")}>
              <h2 className="text-[15px] font-medium text-white">Record</h2>
              <dl className="flex flex-col gap-2 text-[12px]">
                <div className="flex justify-between gap-3">
                  <dt className="text-white/40">ID</dt>
                  <dd className="truncate text-white/70">{service._id}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-white/40">Created</dt>
                  <dd className="text-white/70">{new Date(service.createdAt).toLocaleString()}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-white/40">Updated</dt>
                  <dd className="text-white/70">{new Date(service.updatedAt).toLocaleString()}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => void handleDelete()}
                disabled={busy}
                className="inline-flex items-center gap-1.5 self-start text-[12px] font-medium text-white/45 transition-colors hover:text-[#ff8a8a] disabled:opacity-50"
              >
                <Trash2 size={13} strokeWidth={1.75} />
                {deleting ? "Deleting…" : "Delete service"}
              </button>
            </section>
          ) : null}
        </aside>
      </div>
    </form>
  );
}
