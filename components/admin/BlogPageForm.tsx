"use client";

import { refreshBlogPage } from "@/app/admin/(panel)/blog-page/actions";
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
import { checkLink } from "@/components/admin/editor/field-errors";
import { LoadRecord } from "@/components/admin/editor/LoadRecord";
import { ManagedElsewhere } from "@/components/admin/editor/ManagedElsewhere";
import { PreviewFrame } from "@/components/admin/editor/preview";
import { useEditor } from "@/components/admin/editor/useEditor";
import { Row, TextArea, TextField } from "@/components/admin/project-form/fields";
import { getAdminBlogPage, updateAdminBlogPage } from "@/lib/api/admin";
import { blogPageLimits as limits } from "@/lib/content/blog-page-content";
import type { BlogPageContent, BlogPageRecord } from "@/types";

const sections = [
  { id: "hero", label: "Top of page" },
  { id: "intro", label: "Above the articles" },
] as const;

/** The checks the API makes too, with friendlier wording. */
function validate({ hero, intro }: BlogPageContent): string | null {
  if (!hero.heading.trim()) return "Add the heading.";
  if (!hero.paragraph.trim()) return "Add the text.";
  if (hero.linkLabel.trim() && !hero.linkHref.trim()) return "Add where the link goes.";
  const link = checkLink(hero.linkHref);
  if (link) return link;
  if (!intro.heading.trim()) return "Add the heading above the articles.";
  return null;
}

export function BlogPageForm() {
  return <LoadRecord load={getAdminBlogPage}>{(record) => <BlogPageEditor record={record} />}</LoadRecord>;
}

function BlogPageEditor({ record }: { record: BlogPageRecord }) {
  const { form, setForm, editor } = useEditor<BlogPageContent>({
    initial: record.content,
    updatedAt: record.updatedAt,
    validate,
    save: async (content) => {
      const saved = await updateAdminBlogPage(content);
      return { form: saved.content, updatedAt: saved.updatedAt };
    },
    refresh: refreshBlogPage,
  });
  const { hero, intro } = form;

  const setHero = (key: keyof BlogPageContent["hero"]) => (value: string) =>
    setForm((current) => ({ ...current, hero: { ...current.hero, [key]: value } }));
  const setIntro = (key: keyof BlogPageContent["intro"]) => (value: string) =>
    setForm((current) => ({ ...current, intro: { ...current.intro, [key]: value } }));

  return (
    <EditorForm
      title="Blog page"
      viewHref="/blog"
      sections={sections}
      editor={editor}
      preview={(active, localize) => {
        const content = localize(form);
        return active === "hero" ? (
          <HeroPreview hero={content.hero} />
        ) : (
          <IntroPreview intro={content.intro} />
        );
      }}
    >
      <Section id="hero" title="Top of page" description="The first panel of the Blog page.">
        <Row>
          <TextField
            label="Heading"
            value={hero.heading}
            onChange={setHero("heading")}
            maxLength={limits.heading}
            required
          />
          <TextField
            label="Heading, second line"
            value={hero.accent}
            onChange={setHero("accent")}
            maxLength={limits.accent}
            hint="Shown in blue. Optional."
          />
        </Row>
        <TextArea
          label="Text"
          value={hero.paragraph}
          onChange={setHero("paragraph")}
          maxLength={limits.paragraph}
          required
          counter
          rows={3}
        />
        <Row>
          <TextField
            label="Link text"
            value={hero.linkLabel}
            onChange={setHero("linkLabel")}
            maxLength={limits.linkLabel}
            hint="Leave empty to hide the link."
          />
          <TextField
            label="Link goes to"
            value={hero.linkHref}
            onChange={setHero("linkHref")}
            maxLength={limits.linkHref}
            check={checkLink}
            required={Boolean(hero.linkLabel.trim())}
            placeholder="/contact"
          />
        </Row>
      </Section>

      <Section id="intro" title="Above the articles" description="The large text above the cards.">
        <ManagedElsewhere links={[{ href: "/admin/articles", label: "Articles" }]}>
          The articles themselves are written under
        </ManagedElsewhere>
        <TextField
          label="Heading"
          value={intro.heading}
          onChange={setIntro("heading")}
          maxLength={limits.intro}
          required
        />
        <TextField
          label="Heading, second line"
          value={intro.accent}
          onChange={setIntro("accent")}
          maxLength={limits.intro}
          hint="Shown in grey. Optional."
        />
      </Section>
    </EditorForm>
  );
}

function HeroPreview({ hero }: { hero: BlogPageContent["hero"] }) {
  return (
    <PreviewFrame>
      <div className="flex flex-col items-center rounded-lg bg-hero-sweep px-4 py-10 text-center wrap-anywhere">
        <p className="text-[26px] leading-none tracking-[-0.035em] text-white">
          {hero.heading}
          <span className="block text-accent">{hero.accent}</span>
        </p>
        <p className="mt-3 text-[10px] font-light leading-[1.5] text-body">{hero.paragraph}</p>
        {hero.linkLabel.trim() ? (
          <p className="mt-4 text-[10px] font-medium text-accent">{hero.linkLabel} →</p>
        ) : null}
      </div>
    </PreviewFrame>
  );
}

function IntroPreview({ intro }: { intro: BlogPageContent["intro"] }) {
  return (
    <PreviewFrame>
      <div className="rounded-lg bg-white px-4 py-6 wrap-anywhere">
        <p className="text-[18px] leading-[1.2] tracking-[-0.02em] text-navy">
          {intro.heading}
          <span className="block text-ink-muted">{intro.accent}</span>
        </p>
        <div aria-hidden className="mt-4 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((card) => (
            <div key={card} className="aspect-[16/10] rounded-md bg-ink/10" />
          ))}
        </div>
      </div>
    </PreviewFrame>
  );
}
