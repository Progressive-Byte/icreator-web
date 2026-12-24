"use client";

import { refreshAbout } from "@/app/admin/(panel)/about/actions";
import {
  AboutPreviewPanel,
  type PreviewSection,
} from "@/components/admin/about-form/previews";
import { ParagraphList, TeamMemberList } from "@/components/admin/about-form/lists";
import { fromRecord, toInput, validate } from "@/components/admin/about-form/model";
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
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

const sections: Array<{ id: PreviewSection; label: string }> = [
  { id: "hero", label: "Top of page" },
  { id: "whoWeAre", label: "Who we are" },
  { id: "team", label: "Team" },
];

type MainSectionKey = Exclude<keyof AboutContent, "hero">;

export function AboutForm() {
  return <LoadRecord load={getAdminAbout}>{(record) => <AboutEditor record={record} />}</LoadRecord>;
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
    setForm((current) =>
      ({ ...current, [key]: { ...current[key], ...patch } } as AboutContent)
       
    );
  }

  return (
    <EditorForm
      title="About"
      viewHref="/about"
      sections={sections}
      editor={editor}
      preview={(active) => <AboutPreviewPanel content={form} active={active} />}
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
        id="team"
        title="Team"
        description="The Alliance Team heading, copy and the team member cards."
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
    </EditorForm>
  );
}
