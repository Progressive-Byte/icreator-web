"use client";

import { Trash2 } from "lucide-react";
import { toast } from "@/components/admin/toast";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { refreshProjects } from "@/app/admin/(panel)/projects/actions";
import { EditorForm } from "@/components/admin/editor/EditorForm";
import { LoadRecord } from "@/components/admin/editor/LoadRecord";
import { MoreOptions } from "@/components/admin/editor/ListCard";
import { checkSlug } from "@/components/admin/editor/field-errors";
import { useEditor } from "@/components/admin/editor/useEditor";
import {
  CheckboxGroup,
  ImageField,
  Row,
  SelectField,
  TagInput,
  TextArea,
  TextField,
} from "@/components/admin/project-form/fields";
import { GalleryEditor } from "@/components/admin/project-form/GalleryEditor";
import {
  fromRecord,
  limits,
  selectOptions,
  slugify,
  toInput,
  validate,
  type ProjectFormState,
} from "@/components/admin/project-form/model";
import { adminPanel } from "@/components/admin/styles";
import {
  createAdminProject,
  deleteAdminProject,
  getAdminShowcases,
  updateAdminProject,
} from "@/lib/api/admin";
import { cn } from "@/lib/utils";
import type { ProjectContent, ProjectFilters, ProjectRecord } from "@/types";

const sections = [{ id: "project", label: "Project" }] as const;

/** The filter choices are edited under Showcases, so they load before the form. */
export function ProjectForm({ project }: { project?: ProjectRecord }) {
  return (
    <LoadRecord load={getAdminShowcases}>
      {(showcases) => <ProjectEditor project={project} filters={showcases.content.filters} />}
    </LoadRecord>
  );
}

/** One short page: the text, then the images. Everything optional sits under "More options". */
function ProjectEditor({ project, filters }: { project?: ProjectRecord; filters: ProjectFilters }) {
  const router = useRouter();
  const [record, setRecord] = useState(project);
  const [slugTouched, setSlugTouched] = useState(Boolean(project));
  const [deleting, setDeleting] = useState(false);

  const slugOf = (state: ProjectFormState) => (slugTouched ? state.slug : slugify(state.title));

  const { form, setForm, editor, uploadHandlers } = useEditor<ProjectFormState>({
    initial: fromRecord(filters, project),
    updatedAt: project?.updatedAt,
    validate: (state) => validate(state) ?? checkSlug(slugOf(state)),
    save: async (state) => {
      const input = toInput(state, slugOf(state), filters);
      const saved = record
        ? await updateAdminProject(record._id, input)
        : await createAdminProject(input);

      if (!record) router.replace(`/admin/projects/${saved._id}`);
      setRecord(saved);
      setSlugTouched(true);
      return { form: fromRecord(filters, saved), updatedAt: saved.updatedAt };
    },
    refresh: refreshProjects,
    chinese: Boolean(record),
  });

  const slug = slugOf(form);
  const content = form.content;

  const set = <K extends keyof ProjectFormState>(key: K, value: ProjectFormState[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const setContent = <K extends keyof ProjectContent>(key: K, value: ProjectContent[K]) =>
    setForm((current) => ({ ...current, content: { ...current.content, [key]: value } }));

  async function handleDelete() {
    if (!record || !window.confirm(`Delete “${record.title}”? This cannot be undone.`)) return;

    setDeleting(true);

    try {
      await deleteAdminProject(record._id);
      await refreshProjects().catch(() => undefined);
      router.push("/admin/projects");
    } catch (deleteError) {
      toast.error(deleteError instanceof Error ? deleteError.message : "The project could not be deleted.");
      setDeleting(false);
    }
  }

  return (
    <EditorForm
      title={form.title.trim() || "New project"}
      back={{ href: "/admin/projects", label: "All projects" }}
      viewHref={record ? `/work/${record.slug}` : undefined}
      saveLabel={record ? "Save changes" : "Create project"}
      sections={sections}
      editor={editor}
    >
      <div className="flex flex-col gap-6">
        <section aria-label="Text" className={cn(adminPanel, "flex flex-col gap-6 p-5 sm:p-6")}>
          <TextField
            label="Project name"
            required
            maxLength={160}
            value={form.title}
            onChange={(value) => set("title", value)}
            placeholder="Averix: a brand that moves beyond"
          />
          <Row>
            <TextField
              label="Heading"
              maxLength={120}
              value={content.heroTitle}
              onChange={(value) => setContent("heroTitle", value)}
              placeholder={form.title.trim() || "Same as the project name"}
              hint="The big white line. Empty uses the project name."
            />
            <TextField
              label="Heading, second line"
              maxLength={120}
              value={content.heroAccent}
              onChange={(value) => setContent("heroAccent", value)}
              hint="The blue line. Optional."
            />
          </Row>
          <TextArea
            label="Summary"
            required
            counter
            maxLength={limits.summary}
            rows={3}
            value={form.summary}
            onChange={(value) => set("summary", value)}
          />
          <Row>
            <TextField
              label="Client type"
              required
              maxLength={80}
              value={content.sector}
              onChange={(value) => setContent("sector", value)}
              placeholder="AI company"
            />
            <SelectField
              label="Project type"
              value={content.caseType}
              options={selectOptions(filters.caseTypes, content.caseType)}
              onChange={(value) => setContent("caseType", value)}
            />
          </Row>
          <TagInput
            label="Tags"
            max={limits.heroTags}
            value={content.heroTags}
            onChange={(value) => setContent("heroTags", value)}
          />
        </section>

        <section aria-label="Images" className={cn(adminPanel, "p-5 sm:p-6")}>
          <h2 data-zh-head className="mb-4 text-[17px] font-medium text-white">Images</h2>
          <div className="mb-6">
            <ImageField
              label="Cover image"
              value={content.cover}
              onChange={(value) => setContent("cover", value)}
              showAlt={false}
              previewClassName="aspect-[4/3] w-40"
              hint="The picture on the Showcases page. Empty uses the first project page image."
              {...uploadHandlers}
            />
          </div>
          <p className="mb-3 text-[13px] font-medium text-mist">Project page images</p>
          <GalleryEditor
            items={content.gallery}
            // A project can go without page images as long as its card has a cover.
            required={!content.cover.src.trim()}
            onChange={(update) =>
              setForm((current) => ({
                ...current,
                content: { ...current.content, gallery: update(current.content.gallery) },
              }))
            }
            max={limits.gallery}
            {...uploadHandlers}
          />
        </section>

        <section aria-label="More options" className={cn(adminPanel, "p-5 sm:p-6")}>
          <MoreOptions label="More options">
            <p className="text-[13px] text-white/60">
              All optional. Anything left empty is filled in for you.
            </p>
            <TagInput
              label="Labels on the cover"
              max={limits.imageTags}
              value={content.imageTags}
              onChange={(value) => setContent("imageTags", value)}
            />
            <TagInput
              label="Tags under the card"
              max={limits.tags}
              value={content.tags}
              onChange={(value) => setContent("tags", value)}
              hint="Empty uses the tags above."
            />
            <TextField
              label="Blue line under the card"
              maxLength={120}
              value={content.resultLine}
              onChange={(value) => setContent("resultLine", value)}
              placeholder="One narrative at every touchpoint"
            />
            <SelectField
              label="Sector filter"
              value={content.sectorKey}
              options={selectOptions(filters.sectors, content.sectorKey)}
              onChange={(value) => setContent("sectorKey", value)}
            />
            <CheckboxGroup
              label="Show in these categories"
              options={filters.workCategories}
              value={content.categories}
              onChange={(value) => setContent("categories", value)}
              hint="Empty picks one from the project type."
            />
            <label className="flex cursor-pointer items-center gap-3 text-[14px] text-white">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(event) => set("featured", event.target.checked)}
                className="size-4 accent-[var(--accent)]"
              />
              Show as a large card on the Work page
            </label>
            <TextField
              label="Page address"
              check={checkSlug}
              maxLength={160}
              value={slug}
              onChange={(value) => {
                setSlugTouched(true);
                set("slug", value);
              }}
              hint={
                <>
                  /work/{slug || "…"}
                  {record ? " · Changing it breaks existing links." : ""}
                </>
              }
            />
          </MoreOptions>
        </section>

        {record ? (
          <button
            type="button"
            onClick={() => void handleDelete()}
            disabled={deleting || editor.saving}
            className="inline-flex items-center gap-2 self-start text-[13px] font-medium text-white/60 transition-colors hover:text-[#ff8a8a] disabled:opacity-50"
          >
            <Trash2 size={14} strokeWidth={1.75} />
            {deleting ? "Deleting…" : "Delete project"}
          </button>
        ) : null}
      </div>
    </EditorForm>
  );
}
