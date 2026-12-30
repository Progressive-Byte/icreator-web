"use client";

import { Trash2 } from "lucide-react";
import { toast } from "@/components/admin/toast";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { refreshServices } from "@/app/admin/(panel)/services/actions";
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
import { MoreOptions } from "@/components/admin/editor/ListCard";
import { checkFile, checkSlug } from "@/components/admin/editor/field-errors";
import { useEditor } from "@/components/admin/editor/useEditor";
import {
  CheckField,
  Hint,
  PairList,
  Row,
  SelectField,
  StringList,
  TagInput,
  TextArea,
  TextField,
} from "@/components/admin/project-form/fields";
import { CardDesign } from "@/components/admin/service-form/CardDesign";
import { ServicePreview, type ServicePreviewSection } from "@/components/admin/service-form/preview";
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
import {
  createAdminService,
  deleteAdminService,
  getAdminShowcases,
  listAdminServices,
  updateAdminService,
} from "@/lib/api/admin";
import { defaultIncludedTitle, serviceLimits, slugifyServiceSlug } from "@/lib/content/services-content";
import { defaultProjectFilters } from "@/lib/data/project-filters";
import type { ServiceFeature, ServiceRecord } from "@/types";

/** The services list card, then the service page from top to bottom. */
const sections: { id: ServicePreviewSection; label: string }[] = [
  { id: "card", label: "Card" },
  { id: "hero", label: "Top of page" },
  { id: "why", label: "Why" },
  { id: "included", label: "Included" },
  { id: "feature", label: "Feature" },
  { id: "process", label: "Process" },
  { id: "work", label: "Work" },
  { id: "testimonial", label: "Quote" },
  { id: "faq", label: "FAQ" },
  { id: "pairs", label: "Related" },
  { id: "consult", label: "Contact form" },
  { id: "settings", label: "Settings" },
];

const featureKindOptions = [
  { value: "moments", label: "Moments (image cards)" },
  { value: "channels", label: "Channels / groups" },
  { value: "types", label: "Types (stats + cards)" },
  { value: "system", label: "System tiles" },
  { value: "situations", label: "Situations" },
];

export function ServiceForm({ service }: { service?: ServiceRecord }) {
  const router = useRouter();
  const [record, setRecord] = useState(service);
  const [slugTouched, setSlugTouched] = useState(Boolean(service));
  const [deleting, setDeleting] = useState(false);
  const [serviceList, setServiceList] = useState<ServiceRecord[]>([]);
  const [categories, setCategories] = useState(defaultProjectFilters.workCategories);

  const slugOf = (state: ServiceFormState) =>
    slugTouched ? state.slug : slugifyServiceSlug(state.title);

  const { form, setForm, editor, uploadHandlers } = useEditor<ServiceFormState>({
    initial: fromRecord(service),
    updatedAt: service?.updatedAt,
    validate: (state) => validate(state, slugOf(state)),
    save: async (state) => {
      const input = toInput(state, slugOf(state));
      const saved = record
        ? await updateAdminService(record._id, input)
        : await createAdminService(input);

      if (!record) router.replace(`/admin/services/${saved._id}`);
      setRecord(saved);
      setSlugTouched(true);
      return { form: fromRecord(saved), updatedAt: saved.updatedAt };
    },
    refresh: refreshServices,
    chinese: Boolean(record),
  });

  const slug = slugOf(form);
  const content = form.content;

  useEffect(() => {
    let active = true;

    listAdminServices({ pageSize: 100 })
      .then((result) => {
        if (active) setServiceList(result.items);
      })
      .catch(() => {
        // The form still works; selects just fall back to the current value.
      });

    getAdminShowcases()
      .then((showcases) => {
        if (active) setCategories(showcases.content.filters.workCategories);
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, []);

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
    ...categories.map(({ id, label }) => ({ value: id, label })),
    ...(content.workCategory &&
    !categories.some(({ id }) => id === content.workCategory)
      ? [{ value: content.workCategory, label: `${content.workCategory} (removed)` }]
      : []),
  ];

  const pairOptions = serviceList
    .filter((item) => item._id !== record?._id && item.slug !== slug)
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

  async function handleDelete() {
    if (!record || !window.confirm(`Delete “${record.title}”? This cannot be undone.`)) return;

    setDeleting(true);

    try {
      await deleteAdminService(record._id);
      await refreshServices().catch(() => undefined);
      router.push("/admin/services");
    } catch (deleteError) {
      toast.error(deleteError instanceof Error ? deleteError.message : "The service could not be deleted.");
      setDeleting(false);
    }
  }

  const feature = content.feature;
  const included = {
    ...content.included,
    eyebrow: content.included.eyebrow ?? "",
    title: content.included.title ?? defaultIncludedTitle,
  };

  return (
    <EditorForm
      title={form.title.trim() || "New service"}
      back={{ href: "/admin/services", label: "All services" }}
      viewHref={record ? `/services/${record.slug}` : undefined}
      saveLabel={record ? "Save changes" : "Create service"}
      sections={sections}
      editor={editor}
      preview={(active, localize) => (
        <ServicePreview
          form={localize(form)}
          slug={slug}
          services={localize(serviceList)}
          active={active}
        />
      )}
    >
      <Section
        id="card"
        title="Card"
        description="One card, used everywhere: the homepage, Services, About, related services and the top of the service page."
      >
        <CardDesign
          form={form}
          onChange={(fields) => setForm((current) => ({ ...current, ...fields }))}
          onUploadingChange={uploadHandlers.onUploadingChange}
          onError={uploadHandlers.onError}
        />
        <TextField
          label="Title"
          required
          maxLength={serviceLimits.title}
          value={form.title}
          onChange={(value) => set("title", value)}
          placeholder="Brand strategy & narrative"
          hint="The service name used across the site."
        />
        <Row>
          <TextField
            label="Short title"
            required
            maxLength={serviceLimits.shortTitle}
            value={form.shortTitle}
            onChange={(value) => set("shortTitle", value)}
            placeholder="Brand strategy"
            hint="Used in small lists and related services."
          />
          <TextField
            label="Text after “Explore”"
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
          hint="Shown beside the card on the Services page."
        />
        <TagInput
          label="Tags"
          max={serviceLimits.chips}
          value={form.chips}
          onChange={(value) => set("chips", value)}
          hint="Shown on the homepage card and on the Services page."
        />
        <MoreOptions label="Homepage and About settings">
          <CheckField
            label="Show this service on the homepage"
            checked={form.onHomepage}
            onChange={(value) => set("onHomepage", value)}
          />
          <TextField
            label="Homepage card goes to"
            check={checkFile}
            maxLength={serviceLimits.homepageLink}
            value={form.homepageLink}
            onChange={(value) => set("homepageLink", value)}
            placeholder="/services"
            hint={`A page. For this service's own page use /services/${slug || "…"}.`}
          />
          <TextArea
            label="Short description"
            maxLength={serviceLimits.shortDescription}
            counter
            rows={2}
            value={form.shortDescription}
            onChange={(value) => set("shortDescription", value)}
            hint="On the small cards of the About page. Empty uses the description above."
          />
        </MoreOptions>
        <MoreOptions label="Recent project badge">
          <Hint>
            The small label in the corner of the picture on the Services page. Leave the project or
            the picture empty to hide it.
          </Hint>
          <Row>
            <TextField
              label="Project"
              maxLength={serviceLimits.recentProject}
              value={form.recent.project}
              onChange={(project) => set("recent", { ...form.recent, project })}
              placeholder="New positioning"
            />
            <TextField
              label="Company"
              maxLength={serviceLimits.recentCompany}
              value={form.recent.company}
              onChange={(company) => set("recent", { ...form.recent, company })}
              placeholder="AI infrastructure startup"
            />
          </Row>
          <ContentImageField
            label="Small picture"
            src={form.recent.thumb.src}
            crop={form.recent.thumb.crop}
            onChange={(media) =>
              set("recent", {
                ...form.recent,
                thumb: { src: media.src, alt: "", ...(media.crop ? { crop: media.crop } : {}) },
              })
            }
            previewClassName="aspect-square w-24"
            onUploadingChange={uploadHandlers.onUploadingChange}
            onError={uploadHandlers.onError}
          />
        </MoreOptions>
      </Section>

      <Section
        id="hero"
        title="Top of page"
        description="The blue panel at the top of the service page."
      >
        <Row>
          <SelectField
            label="Work category"
            required
            value={content.workCategory}
            options={workCategoryOptions}
            onChange={(value) => updateContent("workCategory", value)}
            hint="Which projects this service shows."
          />
          <TextField
            label="Small badge above the heading"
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
            label="Heading, second line"
            maxLength={serviceLimits.sectionTitle}
            value={content.hero.title[1]}
            onChange={(value) =>
              updateContent("hero", {
                ...content.hero,
                title: [content.hero.title[0], value],
              })
            }
            hint="Shown in blue italic. Optional."
          />
        </Row>
        <TextArea
          label="Text"
          required
          counter
          maxLength={serviceLimits.heroCopy}
          rows={3}
          value={content.hero.copy}
          onChange={(value) => updateContent("hero", { ...content.hero, copy: value })}
        />
        <Row>
          <TextField
            label="First button text"
            required
            maxLength={serviceLimits.buttonLabel}
            value={content.hero.primary}
            onChange={(value) => updateContent("hero", { ...content.hero, primary: value })}
          />
          <TextField
            label="Second button text"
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
        <MoreOptions>
          <NumberField
            label="Artwork size in pixels (optional)"
            value={content.hero.artSize}
            onChange={(value) => updateContent("hero", { ...content.hero, artSize: value })}
            min={1}
            max={2000}
            hint="Size of the floating image at the top of the page. Leave empty for the normal size (360)."
          />
        </MoreOptions>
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
          label="Second sentence (lighter color)"
          required
          counter
          maxLength={serviceLimits.whyMuted}
          rows={2}
          value={content.why.muted}
          onChange={(value) => updateContent("why", { ...content.why, muted: value })}
        />
        <MoreOptions>
          <NumberField
            label="Text width in pixels (optional)"
            value={content.why.maxWidth}
            onChange={(value) => updateContent("why", { ...content.why, maxWidth: value })}
            min={1}
            max={4000}
            hint="Leave empty for the default width."
          />
        </MoreOptions>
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
        <TextField
          label="Small label above the heading"
          maxLength={serviceLimits.eyebrow}
          value={included.eyebrow}
          onChange={(eyebrow) => updateContent("included", { ...included, eyebrow })}
          hint="Empty uses “What’s included”."
        />
        <Row>
          <TextField
            label="Heading"
            // Until it is changed here, the heading is a text of the site and not of this service.
            translate={Boolean(content.included.title)}
            required
            maxLength={serviceLimits.sectionTitle}
            value={included.title[0]}
            onChange={(value) =>
              updateContent("included", { ...included, title: [value, included.title[1]] })
            }
          />
          <TextField
            label="Heading, second line"
            translate={Boolean(content.included.title)}
            maxLength={serviceLimits.sectionTitle}
            value={included.title[1]}
            onChange={(value) =>
              updateContent("included", { ...included, title: [included.title[0], value] })
            }
            hint="Shown in blue italic. Optional."
          />
        </Row>
        <TextArea
          label="Text"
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
            label="Small label above the heading"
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
            label="Heading, second line"
            maxLength={serviceLimits.sectionTitle}
            value={feature.title[1]}
            onChange={(value) =>
              updateContent("feature", { ...feature, title: [feature.title[0], value] })
            }
            hint="Shown in blue italic. Optional."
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
              label="Text"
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
            label="Heading, second line"
            maxLength={serviceLimits.sectionTitle}
            value={content.process.title[1]}
            onChange={(value) =>
              updateContent("process", {
                ...content.process,
                title: [content.process.title[0], value],
              })
            }
            hint="Shown in blue italic. Optional."
          />
        </Row>
        <TextField
          label="Small badge"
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
            label="Heading, second line"
            maxLength={serviceLimits.sectionTitle}
            value={content.selectedWork.title[1]}
            onChange={(value) =>
              updateContent("selectedWork", {
                ...content.selectedWork,
                title: [content.selectedWork.title[0], value],
              })
            }
            hint="Shown in blue italic. Optional."
          />
        </Row>
        <Row>
          <TextField
            label="Button text"
            required
            maxLength={serviceLimits.buttonLabel}
            value={content.selectedWork.linkLabel}
            onChange={(value) =>
              updateContent("selectedWork", { ...content.selectedWork, linkLabel: value })
            }
          />
          <NumberField
            label="Number of projects (optional)"
            value={content.selectedWork.limit}
            onChange={(value) =>
              updateContent("selectedWork", { ...content.selectedWork, limit: value })
            }
            min={1}
            max={12}
            hint="Used when projects are shown automatically. Normally 2."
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

      <Section id="testimonial" title="Quote" description="The dark quote panel.">
        <TextArea
          label="Quote"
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
          label="Highlighted ending"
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

      <Section id="faq" title="FAQ" description="Questions shown before the contact form.">
        <FaqList
          items={content.faqs}
          onChange={(faqs) => updateContent("faqs", faqs)}
        />
      </Section>

      <Section
        id="pairs"
        title="Related services"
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

      <Section id="consult" title="Contact form" description="The consultation form panel.">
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
            label="Heading, second line"
            maxLength={serviceLimits.sectionTitle}
            value={content.consult.title[1]}
            onChange={(value) =>
              updateContent("consult", {
                ...content.consult,
                title: [content.consult.title[0], value],
              })
            }
            hint="Shown in blue italic. Optional."
          />
        </Row>
        <TextArea
          label="Text"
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
            hint="The service already selected in the form."
          />
          <TextField
            label="Button text"
            required
            maxLength={serviceLimits.buttonLabel}
            value={content.consult.button}
            onChange={(value) => updateContent("consult", { ...content.consult, button: value })}
          />
        </Row>
        <MoreOptions>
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
        </MoreOptions>
      </Section>

      <Section id="settings" title="Settings" description="Address, link and removal.">
        <TextField
          label="Page address"
          check={checkSlug}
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
              {record ? " Changing it breaks links to the old address." : ""}
            </>
          }
        />
        <TextField
          label="Open another page instead"
          check={checkFile}
          maxLength={serviceLimits.homepageLink}
          value={form.pageLink}
          onChange={(value) => set("pageLink", value)}
          placeholder="/how-we-work"
          hint="Optional. For example /how-we-work: every link to this service then opens that page. Empty opens the service's own page. The homepage card has its own setting under Card."
        />
        {record ? (
          <div className="border-t border-white/[0.08] pt-5">
            <button
              type="button"
              onClick={() => void handleDelete()}
              disabled={deleting || editor.saving}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#ff8a8a]/40 px-4 text-[13px] font-medium text-[#ffb0b0] transition-colors hover:bg-[#ff8a8a]/10 disabled:opacity-50"
            >
              <Trash2 size={14} strokeWidth={1.75} />
              {deleting ? "Deleting…" : "Delete this service"}
            </button>
          </div>
        ) : null}
      </Section>
    </EditorForm>
  );
}
