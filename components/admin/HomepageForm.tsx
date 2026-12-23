"use client";

import { checkFile, checkLink } from "@/components/admin/editor/field-errors";
import { refreshHomepage } from "@/app/admin/(panel)/homepage/actions";
import {
  HomepagePreviewPanel,
  type PreviewSection,
} from "@/components/admin/homepage-form/previews";
import { ReviewList } from "@/components/admin/homepage-form/ReviewList";
import { fromRecord, toInput, validate } from "@/components/admin/homepage-form/model";
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
import { LoadRecord } from "@/components/admin/editor/LoadRecord";
import { useEditor } from "@/components/admin/editor/useEditor";
import {
  ImageField,
  MediaList,
  Row,
  TextArea,
  TextField,
} from "@/components/admin/project-form/fields";
import { getAdminHomepage, updateAdminHomepage } from "@/lib/api/admin";
import { homepageLimits } from "@/lib/content/homepage";
import type { HomepageContent, HomepageRecord, HomepageReview } from "@/types";

const sections: Array<{ id: PreviewSection; label: string }> = [
  { id: "hero", label: "Top of page" },
  { id: "video", label: "Video" },
  { id: "reviews", label: "Reviews" },
];

export function HomepageForm() {
  return <LoadRecord load={getAdminHomepage}>{(record) => <HomepageEditor record={record} />}</LoadRecord>;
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

  function updateReviews(items: HomepageReview[]) {
    setForm((current) => ({ ...current, reviews: { items } }));
  }

  return (
    <EditorForm
      title="Homepage"
      viewHref="/"
      sections={sections}
      editor={editor}
      preview={(active) => <HomepagePreviewPanel content={form} active={active} />}
    >
      <Section
        id="hero"
        title="Top of page"
        description="The first thing visitors see."
      >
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
          onChange={(rowOne) =>
            updateHero("gallery", { ...form.hero.gallery, rowOne })
          }
          max={homepageLimits.marqueePerRow}
          onUploadingChange={uploadHandlers.onUploadingChange}
          onError={uploadHandlers.onError}
        />

        <MediaList
          label="Moving images, bottom row"
          hint="Scrolls right."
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
      >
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
        id="reviews"
        title="Reviews"
        description="Client reviews in the scrolling columns. The section heading stays fixed."
      >
        <ReviewList
          items={form.reviews.items}
          onChange={updateReviews}
          onUploadingChange={uploadHandlers.onUploadingChange}
          onError={uploadHandlers.onError}
        />
      </Section>
    </EditorForm>
  );
}
