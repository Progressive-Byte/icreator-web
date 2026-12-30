"use client";

import { refreshAbout } from "@/app/admin/(panel)/about/actions";
import { AboutPreviewPanel, type PreviewSection } from "@/components/admin/about-form/previews";
import {
  BeliefList,
  OfficeList,
  ParagraphList,
  TeamMemberList,
} from "@/components/admin/about-form/lists";
import { fromRecord, toInput, validate } from "@/components/admin/about-form/model";
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
import { checkLink } from "@/components/admin/editor/field-errors";
import { ManagedElsewhere } from "@/components/admin/editor/ManagedElsewhere";
import { LoadRecord } from "@/components/admin/editor/LoadRecord";
import { useEditor } from "@/components/admin/editor/useEditor";
import {
  ImageField,
  PairList,
  Row,
  TextArea,
  TextField,
} from "@/components/admin/project-form/fields";
import { getAdminAbout, updateAdminAbout } from "@/lib/api/admin";
import { aboutLimits } from "@/lib/content/about-content";
import type { AboutContent, AboutRecord } from "@/types";

/** In the order they appear on the page. */
const sections: Array<{ id: PreviewSection; label: string }> = [
  { id: "hero", label: "Top of page" },
  { id: "whoWeAre", label: "Who we are" },
  { id: "beliefs", label: "Beliefs" },
  { id: "serviceAreas", label: "Services" },
  { id: "team", label: "Team" },
  { id: "offices", label: "Offices" },
  { id: "partners", label: "Partners" },
];

type MainSectionKey = Exclude<keyof AboutContent, "hero">;

export function AboutForm() {
  return (
    <LoadRecord load={getAdminAbout}>{(record) => <AboutEditor record={record} />}</LoadRecord>
  );
}

function AboutEditor({ record }: { record: AboutRecord }) {
  const { form, setForm, editor, uploadHandlers } = useEditor({
    initial: fromRecord(record),
    updatedAt: record.updatedAt,
    validate,
    save: async (content) => {
      const saved = await updateAdminAbout(toInput(content));
      return { form: fromRecord(saved), updatedAt: saved.updatedAt };
    },
    refresh: refreshAbout,
  });

  function updateHero<K extends keyof AboutContent["hero"]>(
    key: K,
    value: AboutContent["hero"][K],
  ) {
    setForm((current) => ({ ...current, hero: { ...current.hero, [key]: value } }));
  }

  function updateSection<K extends MainSectionKey>(key: K, patch: Partial<AboutContent[K]>) {
    setForm((current) => ({ ...current, [key]: { ...current[key], ...patch } }) as AboutContent);
  }

  return (
    <EditorForm
      title="About"
      viewHref="/about"
      sections={sections}
      editor={editor}
      preview={(active, localize) => (
        <AboutPreviewPanel content={localize(form)} active={active} />
      )}
    >
      <Section
        id="hero"
        title="Top of page"
        description="The first panel at the top of the About page."
      >
        <TextField
          label="Small label above the heading"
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
            label="Heading, second line"
            value={form.hero.accent}
            onChange={(accent) => updateHero("accent", accent)}
            maxLength={aboutLimits.accent}
            hint="Shown in blue italic. Optional."
          />
        </Row>

        <TextArea
          label="Text"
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
        id="whoWeAre"
        title="Who we are"
        description="The introduction block and the stats row below it."
      >
        <TextField
          label="Small label above the heading"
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
            label="Heading, second line"
            value={form.whoWeAre.accent}
            onChange={(accent) => updateSection("whoWeAre", { accent })}
            maxLength={aboutLimits.sectionAccent}
            hint="Optional."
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
        id="beliefs"
        title="Beliefs"
        description="The dark panel with your principles. Remove every card to hide it."
      >
        <TextField
          label="Small label above the heading"
          value={form.beliefs.eyebrow}
          onChange={(eyebrow) => updateSection("beliefs", { eyebrow })}
          maxLength={aboutLimits.eyebrow}
          required
        />
        <Row>
          <TextField
            label="Heading"
            value={form.beliefs.heading}
            onChange={(heading) => updateSection("beliefs", { heading })}
            maxLength={aboutLimits.sectionHeading}
            required
          />
          <TextField
            label="Heading, second line"
            value={form.beliefs.accent}
            onChange={(accent) => updateSection("beliefs", { accent })}
            maxLength={aboutLimits.sectionAccent}
            hint="Shown in blue italic. Optional."
          />
        </Row>

        <BeliefList
          items={form.beliefs.items}
          onChange={(items) => updateSection("beliefs", { items })}
          onUploadingChange={uploadHandlers.onUploadingChange}
          onError={uploadHandlers.onError}
        />
      </Section>

      <Section
        id="serviceAreas"
        title="Services"
        description="The heading above the small service cards."
      >
        <TextField
          label="Small label above the heading"
          value={form.serviceAreas.eyebrow}
          onChange={(eyebrow) => updateSection("serviceAreas", { eyebrow })}
          maxLength={aboutLimits.eyebrow}
          required
        />
        <Row>
          <TextField
            label="Heading"
            value={form.serviceAreas.heading}
            onChange={(heading) => updateSection("serviceAreas", { heading })}
            maxLength={aboutLimits.sectionHeading}
            required
          />
          <TextField
            label="Heading, second line"
            value={form.serviceAreas.accent}
            onChange={(accent) => updateSection("serviceAreas", { accent })}
            maxLength={aboutLimits.sectionAccent}
            hint="Shown in blue italic. Optional."
          />
        </Row>

        <TextArea
          label="Text"
          value={form.serviceAreas.copy}
          onChange={(copy) => updateSection("serviceAreas", { copy })}
          maxLength={aboutLimits.teamCopy}
          hint="Leave empty to hide it."
          rows={3}
        />

        <ManagedElsewhere links={[{ href: "/admin/services", label: "Services" }]}>
          The cards show every service with its own picture. Edit them under
        </ManagedElsewhere>
      </Section>

      <Section
        id="team"
        title="Team"
        description="The team member cards. Remove every member to hide this section."
      >
        <TextField
          label="Small label above the heading"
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
            label="Heading, second line"
            value={form.team.accent}
            onChange={(accent) => updateSection("team", { accent })}
            maxLength={aboutLimits.sectionAccent}
            hint="Shown in blue italic. Optional."
          />
        </Row>

        <TextArea
          label="Text"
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

      <Section
        id="offices"
        title="Offices"
        description="Also shown on the Contact page; a change here updates both. Remove every office to hide it."
      >
        <TextField
          label="Small label above the heading"
          value={form.offices.eyebrow}
          onChange={(eyebrow) => updateSection("offices", { eyebrow })}
          maxLength={aboutLimits.eyebrow}
          required
        />
        <Row>
          <TextField
            label="Heading"
            value={form.offices.heading}
            onChange={(heading) => updateSection("offices", { heading })}
            maxLength={aboutLimits.sectionHeading}
            required
          />
          <TextField
            label="Heading, second line"
            value={form.offices.accent}
            onChange={(accent) => updateSection("offices", { accent })}
            maxLength={aboutLimits.sectionAccent}
            hint="Shown in blue italic. Optional."
          />
        </Row>

        <TextArea
          label="Text"
          value={form.offices.copy}
          onChange={(copy) => updateSection("offices", { copy })}
          maxLength={aboutLimits.teamCopy}
          hint="Leave empty to hide it."
          rows={3}
        />

        <OfficeList
          items={form.offices.items}
          onChange={(items) => updateSection("offices", { items })}
          onUploadingChange={uploadHandlers.onUploadingChange}
          onError={uploadHandlers.onError}
        />
        <ManagedElsewhere links={[{ href: "/admin/prefooter", label: "Footer" }]}>
          The footer has its own shorter addresses. Edit those under
        </ManagedElsewhere>
      </Section>

      <Section
        id="partners"
        title="Partners"
        description="The heading and button around the moving partner logos. The homepage has its own."
      >
        <Row>
          <TextField
            label="Heading"
            value={form.partners.heading}
            onChange={(heading) => updateSection("partners", { heading })}
            maxLength={aboutLimits.sectionHeading}
            required
          />
          <TextField
            label="Heading, second line"
            value={form.partners.accent}
            onChange={(accent) => updateSection("partners", { accent })}
            maxLength={aboutLimits.sectionAccent}
            hint="Shown in blue italic. Optional."
          />
        </Row>

        <Row>
          <TextField
            label="Button text"
            value={form.partners.buttonLabel}
            onChange={(buttonLabel) => updateSection("partners", { buttonLabel })}
            maxLength={aboutLimits.buttonLabel}
            required
          />
          <TextField
            label="Button goes to"
            check={checkLink}
            value={form.partners.buttonHref}
            onChange={(buttonHref) => updateSection("partners", { buttonHref })}
            maxLength={aboutLimits.buttonHref}
            hint="A page (/contact) or a full web address."
            required
          />
        </Row>
        <ManagedElsewhere links={[{ href: "/admin/logos", label: "Partner logos" }]}>
          The logos are shared with the homepage. Add or remove them in
        </ManagedElsewhere>
      </Section>
    </EditorForm>
  );
}
