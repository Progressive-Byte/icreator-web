"use client";

import { checkFile, checkLink } from "@/components/admin/editor/field-errors";
import { refreshHomepage } from "@/app/admin/(panel)/homepage/actions";
import {
  HomepagePreviewPanel,
  type PreviewSection,
} from "@/components/admin/homepage-form/previews";
import { ManagedElsewhere } from "@/components/admin/editor/ManagedElsewhere";
import { ReviewList } from "@/components/admin/homepage-form/ReviewList";
import { fromRecord, toInput, validate } from "@/components/admin/homepage-form/model";
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
import { LoadRecord } from "@/components/admin/editor/LoadRecord";
import { useEditor } from "@/components/admin/editor/useEditor";
import {
  ImageField,
  MediaList,
  Row,
  StringList,
  TagInput,
  TextArea,
  TextField,
} from "@/components/admin/project-form/fields";
import { getAdminHomepage, updateAdminHomepage } from "@/lib/api/admin";
import { homepageLimits } from "@/lib/content/homepage";
import type { HomepageContent, HomepageRecord } from "@/types";

/** In the order they appear on the page. */
const sections: Array<{ id: PreviewSection; label: string }> = [
  { id: "hero", label: "Top of page" },
  { id: "video", label: "Video" },
  { id: "services", label: "Services" },
  { id: "partners", label: "Partners" },
  { id: "reviews", label: "Reviews" },
  { id: "why", label: "Why us" },
  { id: "blog", label: "Blog" },
  { id: "consult", label: "Contact form" },
];

export function HomepageForm() {
  return (
    <LoadRecord load={getAdminHomepage}>
      {(record) => <HomepageEditor record={record} />}
    </LoadRecord>
  );
}

function HomepageEditor({ record }: { record: HomepageRecord }) {
  const { form, setForm, editor, uploadHandlers } = useEditor({
    initial: fromRecord(record),
    updatedAt: record.updatedAt,
    validate,
    save: async (content) => {
      const saved = await updateAdminHomepage(toInput(content));
      return { form: fromRecord(saved), updatedAt: saved.updatedAt };
    },
    refresh: refreshHomepage,
  });

  function updateHero<K extends keyof HomepageContent["hero"]>(
    key: K,
    value: HomepageContent["hero"][K],
  ) {
    setForm((current) => ({ ...current, hero: { ...current.hero, [key]: value } }));
  }

  function updateVideo<K extends keyof HomepageContent["video"]>(
    key: K,
    value: HomepageContent["video"][K],
  ) {
    setForm((current) => ({ ...current, video: { ...current.video, [key]: value } }));
  }

  /** Changes some fields of one section. */
  const patch =
    <S extends keyof HomepageContent>(section: S) =>
    (fields: Partial<HomepageContent[S]>) =>
      setForm((current) => ({ ...current, [section]: { ...current[section], ...fields } }));

  const patchServices = patch("services");
  const patchPartners = patch("partners");
  const patchReviews = patch("reviews");
  const patchWhy = patch("why");
  const patchBlog = patch("blog");
  const patchConsult = patch("consult");

  return (
    <EditorForm
      title="Homepage"
      viewHref="/"
      sections={sections}
      editor={editor}
      preview={(active, localize) => (
        <HomepagePreviewPanel content={localize(form)} active={active} />
      )}
    >
      <Section id="hero" title="Top of page" description="The first thing visitors see.">
        <TextField
          label="Small label above the heading"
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
            label="Heading, second line"
            value={form.hero.accent}
            onChange={(accent) => updateHero("accent", accent)}
            maxLength={homepageLimits.accent}
            hint="Shown in blue italic. Optional."
          />
        </Row>

        <TextArea
          label="Text"
          value={form.hero.paragraph}
          onChange={(paragraph) => updateHero("paragraph", paragraph)}
          maxLength={homepageLimits.paragraph}
          required
          counter
          rows={4}
        />

        <Row>
          <TextField
            label="Button text"
            value={form.hero.buttonLabel}
            onChange={(buttonLabel) => updateHero("buttonLabel", buttonLabel)}
            maxLength={homepageLimits.buttonLabel}
            required
          />
          <TextField
            label="Button goes to"
            check={checkLink}
            value={form.hero.buttonHref}
            onChange={(buttonHref) => updateHero("buttonHref", buttonHref)}
            maxLength={homepageLimits.buttonHref}
            hint="A page (/contact) or a full web address."
            required
          />
        </Row>

        <MediaList
          label="Moving images, top row"
          hint="Scrolls left."
          items={form.hero.gallery.rowOne}
          onChange={(rowOne) => updateHero("gallery", { ...form.hero.gallery, rowOne })}
          max={homepageLimits.marqueePerRow}
          onUploadingChange={uploadHandlers.onUploadingChange}
          onError={uploadHandlers.onError}
        />

        <MediaList
          label="Moving images, bottom row"
          hint="Scrolls right."
          items={form.hero.gallery.rowTwo}
          onChange={(rowTwo) => updateHero("gallery", { ...form.hero.gallery, rowTwo })}
          max={homepageLimits.marqueePerRow}
          onUploadingChange={uploadHandlers.onUploadingChange}
          onError={uploadHandlers.onError}
        />
      </Section>

      <Section id="video" title="Video section" description="The showreel block below the hero.">
        <TextField
          label="Small label above the heading"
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
            label="Heading, second line"
            value={form.video.accent}
            onChange={(accent) => updateVideo("accent", accent)}
            maxLength={homepageLimits.accent}
            hint="Shown in blue italic. Optional."
          />
        </Row>

        <TextField
          label="Video link"
          check={checkFile}
          value={form.video.videoUrl}
          onChange={(videoUrl) => updateVideo("videoUrl", videoUrl)}
          maxLength={homepageLimits.videoUrl}
          hint="A direct link to an .mp4 file."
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
          label="Text"
          value={form.video.paragraph}
          onChange={(paragraph) => updateVideo("paragraph", paragraph)}
          maxLength={homepageLimits.paragraph}
          hint="Shown under the video. Leave empty to hide it."
          counter
          rows={4}
        />
      </Section>

      <Section
        id="services"
        title="Services section"
        description="The text above the service cards."
      >
        <LabelField
          value={form.services.eyebrow}
          onChange={(eyebrow) => patchServices({ eyebrow })}
        />
        <HeadingFields value={form.services} onChange={patchServices} />
        <TextArea
          label="Text"
          value={form.services.paragraph}
          onChange={(paragraph) => patchServices({ paragraph })}
          maxLength={homepageLimits.paragraph}
          hint="Leave empty to hide it."
          counter
          rows={3}
        />
      </Section>

      <Section
        id="partners"
        title="Partners section"
        description="The heading, tags and button around the moving partner logos."
      >
        <HeadingFields value={form.partners} onChange={patchPartners} />
        <TagInput
          label="Tags under the heading"
          value={form.partners.tags}
          onChange={(tags) => patchPartners({ tags })}
          max={homepageLimits.tags}
        />
        <Row>
          <TextField
            label="Button text"
            value={form.partners.buttonLabel}
            onChange={(buttonLabel) => patchPartners({ buttonLabel })}
            maxLength={homepageLimits.buttonLabel}
            required
          />
          <TextField
            label="Button goes to"
            check={checkLink}
            value={form.partners.buttonHref}
            onChange={(buttonHref) => patchPartners({ buttonHref })}
            maxLength={homepageLimits.buttonHref}
            hint="A page (/contact) or a full web address."
            required
          />
        </Row>
        <ManagedElsewhere links={[{ href: "/admin/logos", label: "Partner logos" }]}>
          The logos are shared with the About page. Add or remove them in
        </ManagedElsewhere>
      </Section>

      <Section
        id="reviews"
        title="Reviews"
        description="The heading and the client reviews beside it."
      >
        <LabelField
          value={form.reviews.eyebrow}
          onChange={(eyebrow) => patchReviews({ eyebrow })}
        />
        <HeadingFields
          value={form.reviews}
          onChange={patchReviews}
          maxLength={homepageLimits.reviewsHeading}
          hint={`Up to ${homepageLimits.reviewsHeading} letters, so it fits between the reviews.`}
        />
        <ReviewList
          items={form.reviews.items}
          onChange={(items) => patchReviews({ items })}
          onUploadingChange={uploadHandlers.onUploadingChange}
          onError={uploadHandlers.onError}
        />
      </Section>

      <Section
        id="why"
        title="Why us section"
        description="Two cards side by side: common problems, and what changes with you."
      >
        <LabelField value={form.why.eyebrow} onChange={(eyebrow) => patchWhy({ eyebrow })} />
        <HeadingFields value={form.why} onChange={patchWhy} />
        <TextField
          label="Left card title"
          value={form.why.problemsTitle}
          onChange={(problemsTitle) => patchWhy({ problemsTitle })}
          maxLength={homepageLimits.cardTitle}
          required
        />
        <StringList
          label="Left card points"
          items={form.why.problems}
          onChange={(problems) => patchWhy({ problems })}
          max={homepageLimits.points}
          placeholder="A problem your clients have"
          addLabel="Add point"
        />
        <TextField
          label="Right card title"
          value={form.why.resultsTitle}
          onChange={(resultsTitle) => patchWhy({ resultsTitle })}
          maxLength={homepageLimits.cardTitle}
          required
        />
        <StringList
          label="Right card points"
          items={form.why.results}
          onChange={(results) => patchWhy({ results })}
          max={homepageLimits.points}
          placeholder="What gets better"
          addLabel="Add point"
        />
      </Section>

      <Section
        id="blog"
        title="Blog section"
        description="Shows your 3 newest articles. It is hidden while no article is published."
      >
        <ManagedElsewhere links={[{ href: "/admin/articles", label: "Articles" }]}>
          The articles themselves are written under
        </ManagedElsewhere>
        <LabelField value={form.blog.eyebrow} onChange={(eyebrow) => patchBlog({ eyebrow })} />
        <HeadingFields value={form.blog} onChange={patchBlog} />
        <TextArea
          label="Text"
          value={form.blog.paragraph}
          onChange={(paragraph) => patchBlog({ paragraph })}
          maxLength={homepageLimits.paragraph}
          hint="Optional."
          counter
          rows={3}
        />
        <TextField
          label="Button text"
          value={form.blog.buttonLabel}
          onChange={(buttonLabel) => patchBlog({ buttonLabel })}
          maxLength={homepageLimits.buttonLabel}
          hint="Opens the Blog page."
          required
        />
      </Section>

      <Section
        id="consult"
        title="Contact form section"
        description="The text beside the form at the bottom. The email, WhatsApp and WeChat shown there are edited under Footer."
      >
        <LabelField
          value={form.consult.eyebrow}
          onChange={(eyebrow) => patchConsult({ eyebrow })}
        />
        <HeadingFields value={form.consult} onChange={patchConsult} />
        <TextArea
          label="Text"
          value={form.consult.paragraph}
          onChange={(paragraph) => patchConsult({ paragraph })}
          maxLength={homepageLimits.paragraph}
          required
          counter
          rows={3}
        />
        <TextField
          label="Form button text"
          value={form.consult.buttonLabel}
          onChange={(buttonLabel) => patchConsult({ buttonLabel })}
          maxLength={homepageLimits.buttonLabel}
          required
        />
      </Section>
    </EditorForm>
  );
}

function LabelField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <TextField
      label="Small label above the heading"
      value={value}
      onChange={onChange}
      maxLength={homepageLimits.eyebrow}
      required
    />
  );
}

/** The two heading lines every section has. */
function HeadingFields({
  value,
  onChange,
  maxLength = homepageLimits.heading,
  hint,
}: {
  value: { heading: string; accent: string };
  onChange: (fields: { heading?: string; accent?: string }) => void;
  maxLength?: number;
  hint?: string;
}) {
  return (
    <Row>
      <TextField
        label="Heading"
        value={value.heading}
        onChange={(heading) => onChange({ heading })}
        maxLength={maxLength}
        hint={hint}
        required
      />
      <TextField
        label="Heading, second line"
        value={value.accent}
        onChange={(accent) => onChange({ accent })}
        maxLength={maxLength}
        hint="Shown in blue italic. Optional."
      />
    </Row>
  );
}
