"use client";

import { Copy, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { refreshArticles } from "@/app/admin/(panel)/articles/actions";
import { ArticlePreview, CardPreview } from "@/components/admin/article-form/ArticlePreview";
import { BlockEditor } from "@/components/admin/article-form/BlockEditor";
import {
  fromRecord,
  suggestSlug,
  titleOf,
  toInput,
  toVersions,
  validate,
  type ArticleFormState,
} from "@/components/admin/article-form/model";
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
import { checkSlug, EMPTY, FieldError, useFieldError } from "@/components/admin/editor/field-errors";
import { useEditor } from "@/components/admin/editor/useEditor";
import {
  CheckField,
  Hint,
  ImageField,
  Row,
  SelectField,
  TextArea,
  TextField,
} from "@/components/admin/project-form/fields";
import { adminInput, adminLabel } from "@/components/admin/styles";
import { toast } from "@/components/admin/toast";
import { createAdminPost, deleteAdminPost, updateAdminPost } from "@/lib/api/admin";
import { postLimits } from "@/lib/content/posts";
import { localeInfo, locales, type Locale } from "@/lib/i18n/config";
import type { PostRecord, PostStatus, PostVersion } from "@/types";

const sections: Array<{ id: "settings" | Locale; label: string }> = [
  { id: "settings", label: "Cover & publishing" },
  ...locales.map((locale) => ({ id: locale, label: localeInfo[locale].name })),
];

const statusOptions: Array<{ value: PostStatus; label: string }> = [
  { value: "draft", label: "Draft: only you can see it" },
  { value: "published", label: "Published: on the site" },
];

export function ArticleForm({ article }: { article?: PostRecord }) {
  const router = useRouter();
  const [record, setRecord] = useState(article);
  const [slugTouched, setSlugTouched] = useState(Boolean(article));
  const [deleting, setDeleting] = useState(false);

  const slugOf = (state: ArticleFormState) => (slugTouched ? state.slug : suggestSlug(state));

  const { form, setForm, editor, uploadHandlers } = useEditor<ArticleFormState>({
    initial: fromRecord(article),
    updatedAt: article?.updatedAt,
    validate: (state) => validate(state) ?? checkSlug(slugOf(state)),
    save: async (state) => {
      const input = toInput(state, slugOf(state));
      const saved = record ? await updateAdminPost(record._id, input) : await createAdminPost(input);

      if (!record) router.replace(`/admin/articles/${saved._id}`);
      setRecord(saved);
      setSlugTouched(true);
      return { form: fromRecord(saved), updatedAt: saved.updatedAt };
    },
    refresh: refreshArticles,
    // Every language has its own tab, because an article may exist in one of them only.
    chinese: false,
    savedNote: ({ status }) =>
      status === "draft" ? "Draft saved. It is not on the site until you publish it." : null,
  });

  const slug = slugOf(form);
  const published = record?.status === "published";

  const set = <K extends keyof ArticleFormState>(key: K, value: ArticleFormState[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const setVersion = (locale: Locale, update: (version: PostVersion) => PostVersion) =>
    setForm((current) => ({
      ...current,
      versions: { ...current.versions, [locale]: update(current.versions[locale]) },
    }));

  async function handleDelete() {
    if (!record || !window.confirm(`Delete “${record.title}”? This cannot be undone.`)) return;

    setDeleting(true);
    try {
      await deleteAdminPost(record._id);
      await refreshArticles().catch(() => undefined);
      router.push("/admin/articles");
    } catch (deleteError) {
      toast.error(
        deleteError instanceof Error ? deleteError.message : "The article could not be deleted.",
      );
      setDeleting(false);
    }
  }

  return (
    <EditorForm
      title={titleOf(form) || "New article"}
      back={{ href: "/admin/articles", label: "All articles" }}
      viewHref={published ? `/blog/${record.slug}` : undefined}
      saveLabel={
        form.status === "published" ? (published ? "Save changes" : "Publish") : "Save draft"
      }
      sections={sections}
      editor={editor}
      preview={(active) =>
        active === "settings" ? (
          <CardPreview form={form} />
        ) : (
          <ArticlePreview form={form} locale={active} />
        )
      }
    >
      <Section
        id="settings"
        title="Cover & publishing"
        description="Write the article in one or more languages in the other tabs. Visitors of a language you leave empty read it in one you did write."
      >
        <ImageField
          label="Cover picture"
          value={{ src: form.coverImage, alt: "" }}
          onChange={({ src }) => set("coverImage", src)}
          required={form.status === "published"}
          showAlt={false}
          previewClassName="aspect-[16/10] w-48"
          hint="On the card on the Blog page. A wide picture works best."
          {...uploadHandlers}
        />
        <CheckField
          label="Also show the cover at the top of the article"
          checked={form.showCover}
          onChange={(showCover) => set("showCover", showCover)}
          hint="Turn this off to show the cover on the Blog page only."
        />
        <Row>
          <SelectField
            label="Status"
            value={form.status}
            options={statusOptions}
            onChange={(value) => set("status", value as PostStatus)}
          />
          <DateField value={form.date} onChange={(date) => set("date", date)} />
        </Row>
        <TextField
          label="Page address"
          check={checkSlug}
          maxLength={postLimits.slug}
          value={slug}
          onChange={(value) => {
            setSlugTouched(true);
            set("slug", value);
          }}
          hint={
            <>
              /blog/{slug || "…"}
              {published
                ? " · Changing it breaks existing links."
                : slug
                  ? ""
                  : " · Made for you when you save."}
            </>
          }
        />
        {record ? (
          <button
            type="button"
            onClick={() => void handleDelete()}
            disabled={deleting || editor.saving}
            className="inline-flex items-center gap-2 self-start text-[13px] font-medium text-white/60 transition-colors hover:text-[#ff8a8a] disabled:opacity-50"
          >
            <Trash2 size={14} strokeWidth={1.75} />
            {deleting ? "Deleting…" : "Delete article"}
          </button>
        ) : null}
      </Section>

      {locales.map((locale) => {
        const version = form.versions[locale];
        const written = toVersions(form);
        const others = written[locale]
          ? []
          : locales.filter((other) => other !== locale && written[other]);
        return (
          <Section key={locale} id={locale} title={localeInfo[locale].name}>
            {others.length > 0 ? (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-white/[0.1] px-4 py-3">
                <p className="text-[13px] text-white/70">
                  Copy the text and pictures from another language, then translate them here.
                </p>
                {others.map((other) => (
                  <button
                    key={other}
                    type="button"
                    onClick={() => setVersion(locale, () => structuredClone(form.versions[other]))}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent hover:underline"
                  >
                    <Copy size={14} strokeWidth={1.75} />
                    {localeInfo[other].name}
                  </button>
                ))}
              </div>
            ) : null}
            <TextField
              label="Title"
              value={version.title}
              onChange={(title) => setVersion(locale, (current) => ({ ...current, title }))}
              maxLength={postLimits.title}
            />
            <TextArea
              label="Summary"
              value={version.excerpt}
              onChange={(excerpt) => setVersion(locale, (current) => ({ ...current, excerpt }))}
              maxLength={postLimits.excerpt}
              counter
              rows={3}
              hint="One or two sentences beside the title, also shown by search engines. Optional."
            />
            <BlockEditor
              blocks={version.blocks}
              onChange={(update) =>
                setVersion(locale, (current) => ({ ...current, blocks: update(current.blocks) }))
              }
              {...uploadHandlers}
            />
          </Section>
        );
      })}
    </EditorForm>
  );
}

function DateField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const id = useId();
  const problem = value ? null : EMPTY;
  const error = useFieldError(id, problem);
  return (
    <label className={adminLabel} htmlFor={id}>
      <span>
        Date<span className="text-accent"> *</span>
      </span>
      <input
        id={id}
        type="date"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required
        data-problem={problem ? "" : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${adminInput} scheme-dark`}
      />
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
      <Hint>Shown with the article. The newest date comes first.</Hint>
    </label>
  );
}
