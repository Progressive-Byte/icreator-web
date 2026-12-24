"use client";

import { checkLink } from "@/components/admin/editor/field-errors";
import { useEffect, useState } from "react";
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
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
import { LoadRecord } from "@/components/admin/editor/LoadRecord";
import { useEditor } from "@/components/admin/editor/useEditor";
import {
  ImageField,
  PairList,
  Row,
  SelectField,
  StringList,
  TextArea,
  TextField,
} from "@/components/admin/project-form/fields";
import {
  getAdminHowWeWork,
  listAdminServices,
  updateAdminHowWeWork,
} from "@/lib/api/admin";
import { howWeWorkLimits } from "@/lib/content/how-we-work-content";
import type { HowWeWorkContent, HowWeWorkRecord, ServiceRecord } from "@/types";

const sections: Array<{ id: PreviewSection; label: string }> = [
  { id: "hero", label: "Top of page" },
  { id: "plans", label: "Plans" },
  { id: "alliance", label: "Team" },
  { id: "process", label: "Process" },
  { id: "growCare", label: "GROW-CARE" },
  { id: "response", label: "Response" },
  { id: "languages", label: "Languages" },
  { id: "faq", label: "FAQ" },
  { id: "consult", label: "Contact form" },
];

type MainSectionKey = Exclude<keyof HowWeWorkContent, "hero">;

export function HowWeWorkForm() {
  return <LoadRecord load={getAdminHowWeWork}>{(record) => <HowWeWorkEditor record={record} />}</LoadRecord>;
}

function HowWeWorkEditor({ record }: { record: HowWeWorkRecord }) {
  const { form, setForm, editor, uploadHandlers } = useEditor({
    initial: fromRecord(record),
    updatedAt: record.updatedAt,
    validate,
    save: async (content) => {
      const saved = await updateAdminHowWeWork(toInput(content));
      return { form: fromRecord(saved), updatedAt: saved.updatedAt };
    },
    refresh: refreshHowWeWork,
  });
  const [serviceList, setServiceList] = useState<ServiceRecord[]>([]);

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

  function updateHero<K extends keyof HowWeWorkContent["hero"]>(
    key: K,
    value: HowWeWorkContent["hero"][K],
  ) {
    setForm((current) => ({ ...current, hero: { ...current.hero, [key]: value } }));
  }

  function updateSection<K extends MainSectionKey>(
    key: K,
    patch: Partial<HowWeWorkContent[K]>,
  ) {
    setForm((current) =>
      ({ ...current, [key]: { ...current[key], ...patch } } as HowWeWorkContent)
       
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
    <EditorForm
      title="How we work"
      viewHref="/how-we-work"
      sections={sections}
      editor={editor}
      preview={(active) => <HowWeWorkPreviewPanel content={form} active={active} />}
    >
      <Section
        id="hero"
        title="Top of page"
        description="The first thing visitors see."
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
            label="Heading, second line"
            maxLength={howWeWorkLimits.accent}
            value={form.hero.accent}
            onChange={(accent) => updateHero("accent", accent)}
            hint="Optional."
          />
        </Row>
        <TextArea
          label="Text"
          required
          counter
          maxLength={howWeWorkLimits.heroCopy}
          rows={3}
          value={form.hero.copy}
          onChange={(copy) => updateHero("copy", copy)}
        />
        <Row>
          <TextField
            label="Button text"
            required
            maxLength={howWeWorkLimits.linkLabel}
            value={form.hero.linkLabel}
            onChange={(linkLabel) => updateHero("linkLabel", linkLabel)}
          />
          <TextField
            label="Button goes to"
            check={checkLink}
            required
            maxLength={howWeWorkLimits.linkHref}
            value={form.hero.linkHref}
            onChange={(linkHref) => updateHero("linkHref", linkHref)}
            hint="A page (/services), a section (#book) or a full web address."
          />
        </Row>
      </Section>

      <Section
        id="plans"
        title="Plans"
        description="The monthly Alliance plan cards."
      >
        <TextField
          label="Name in the page menu"
          required
          maxLength={howWeWorkLimits.navLabel}
          value={form.plans.navLabel}
          onChange={(navLabel) => updateSection("plans", { navLabel })}
          hint="The numbered button at the top of the page."
        />
        <TextField
          label="Small label above the heading"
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
            label="Heading, second line"
            maxLength={howWeWorkLimits.sectionAccent}
            value={form.plans.accent}
            onChange={(accent) => updateSection("plans", { accent })}
          />
        </Row>
        <TextArea
          label="Text"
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
      >
        <TextField
          label="Name in the page menu"
          required
          maxLength={howWeWorkLimits.navLabel}
          value={form.alliance.navLabel}
          onChange={(navLabel) => updateSection("alliance", { navLabel })}
        />
        <TextField
          label="Small label above the heading"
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
            label="Heading, second line"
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
      >
        <TextField
          label="Name in the page menu"
          required
          maxLength={howWeWorkLimits.navLabel}
          value={form.process.navLabel}
          onChange={(navLabel) => updateSection("process", { navLabel })}
        />
        <TextField
          label="Small label above the heading"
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
            label="Heading, second line"
            maxLength={howWeWorkLimits.sectionAccent}
            value={form.process.accent}
            onChange={(accent) => updateSection("process", { accent })}
          />
        </Row>
        <TextField
          label="Small badge"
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
        id="growCare"
        title="GROW-CARE"
        description="The delivery loop stats, image and six steps."
      >
        <TextField
          label="Name in the page menu"
          required
          maxLength={howWeWorkLimits.navLabel}
          value={form.growCare.navLabel}
          onChange={(navLabel) => updateSection("growCare", { navLabel })}
        />
        <TextField
          label="Small label above the heading"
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
            label="Heading, second line"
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
      >
        <TextField
          label="Name in the page menu"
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
          label="Second sentence (lighter color)"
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
      >
        <TextField
          label="Name in the page menu"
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
            label="Heading, second line"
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
            label="Button text"
            required
            maxLength={howWeWorkLimits.buttonLabel}
            value={form.languages.ctaLabel}
            onChange={(ctaLabel) => updateSection("languages", { ctaLabel })}
          />
          <TextField
            label="Button goes to"
            check={checkLink}
            required
            maxLength={howWeWorkLimits.linkHref}
            value={form.languages.ctaHref}
            onChange={(ctaHref) => updateSection("languages", { ctaHref })}
            hint="A page (/contact), a section (#book) or a full web address."
          />
        </Row>
      </Section>

      <Section
        id="faq"
        title="FAQ"
        description="The frequently asked questions section."
      >
        <TextField
          label="Small label above the heading"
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
            label="Heading, second line"
            maxLength={howWeWorkLimits.sectionAccent}
            value={form.faq.accent}
            onChange={(accent) => updateSection("faq", { accent })}
          />
        </Row>
        <TextArea
          label="Text"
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
        title="Contact form"
        description="The contact form at the bottom of the page."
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
            label="Heading, second line"
            maxLength={howWeWorkLimits.sectionAccent}
            value={form.consult.accent}
            onChange={(accent) => updateSection("consult", { accent })}
          />
        </Row>
        <TextArea
          label="Text"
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
            hint="The service already selected in the form."
          />
          <TextField
            label="Button text"
            required
            maxLength={howWeWorkLimits.buttonLabel}
            value={form.consult.button}
            onChange={(button) => updateSection("consult", { button })}
          />
        </Row>
      </Section>
    </EditorForm>
  );
}
