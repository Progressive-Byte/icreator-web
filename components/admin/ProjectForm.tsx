"use client";

import { ArrowLeft, Trash2, Upload, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { adminInput, adminLabel, adminPanel, adminTextarea } from "@/components/admin/styles";
import { buttonStyles } from "@/components/ui/Button";
import { createAdminProject, updateAdminProject, uploadAdminImages } from "@/lib/api/admin";
import { ApiError } from "@/lib/api/client";
import { cn } from "@/lib/utils";
import type { ProjectInput, ProjectRecord } from "@/types";

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 160);
}

function toLocalInput(value?: string) {
  if (!value) {
    return "";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60_000);
  return local.toISOString().slice(0, 16);
}

function Section({ title, description, children }: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className={cn(adminPanel, "p-5 sm:p-6")}>
      <h2 className="text-[15px] font-medium text-white">{title}</h2>
      {description ? <p className="mt-1 text-[13px] text-white/45">{description}</p> : null}
      <div className="mt-5 flex flex-col gap-4">{children}</div>
    </section>
  );
}

function parseTech(value: string) {
  return value
    .split(/[,\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function ProjectForm({ project }: { project?: ProjectRecord }) {
  const router = useRouter();
  const isEdit = Boolean(project);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState(project?.title ?? "");
  const [slug, setSlug] = useState(project?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(project));
  const autoSlug = slugify(title);
  const effectiveSlug = slugTouched ? slug : autoSlug;
  const [summary, setSummary] = useState(project?.summary ?? "");
  const [description, setDescription] = useState(project?.description ?? "");
  const [tech, setTech] = useState(project?.tech.join(", ") ?? "");
  const [coverImage, setCoverImage] = useState(project?.coverImage ?? "");
  const [images, setImages] = useState<string[]>(project?.images ?? []);
  const [imageDraft, setImageDraft] = useState("");
  const [liveUrl, setLiveUrl] = useState(project?.liveUrl ?? "");
  const [repoUrl, setRepoUrl] = useState(project?.repoUrl ?? "");
  const [featured, setFeatured] = useState(project?.featured ?? false);
  const [order, setOrder] = useState(String(project?.order ?? 0));
  const [publishedAt, setPublishedAt] = useState(toLocalInput(project?.publishedAt));
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<"cover" | "gallery" | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleUpload(kind: "cover" | "gallery", files: FileList | null) {
    if (!files || files.length === 0) {
      return;
    }

    setUploading(kind);
    setError(null);

    try {
      const uploaded = await uploadAdminImages(Array.from(files));

      if (kind === "cover") {
        setCoverImage(uploaded[0]?.url ?? coverImage);
      } else {
        setImages((current) => [...current, ...uploaded.map((image) => image.url)]);
      }
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Upload failed.");
    } finally {
      setUploading(null);

      if (coverInputRef.current) coverInputRef.current.value = "";
      if (galleryInputRef.current) galleryInputRef.current.value = "";
    }
  }

  function addImageUrl() {
    const value = imageDraft.trim();

    if (value && !images.includes(value)) {
      setImages((current) => [...current, value]);
    }

    setImageDraft("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSaving(true);

    const input: ProjectInput = {
      title: title.trim(),
      slug: effectiveSlug.trim() || undefined,
      summary: summary.trim(),
      description: description.trim(),
      tech: parseTech(tech),
      coverImage: coverImage.trim(),
      images: images.map((image) => image.trim()).filter(Boolean),
      liveUrl: liveUrl.trim(),
      repoUrl: repoUrl.trim(),
      featured,
      order: Number.isFinite(Number(order)) ? Number(order) : 0,
      publishedAt: publishedAt ? new Date(publishedAt).toISOString() : undefined,
    };

    try {
      if (project) {
        await updateAdminProject(project._id, input);
      } else {
        await createAdminProject(input);
      }

      router.push("/admin/projects");
      router.refresh();
    } catch (submitError) {
      setError(
        submitError instanceof ApiError
          ? submitError.message
          : "Could not save the project. Please try again.",
      );
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/admin/projects"
            className="mb-3 inline-flex items-center gap-2 text-[13px] font-medium text-white/50 transition-colors hover:text-white"
          >
            <ArrowLeft size={15} strokeWidth={1.75} />
            Back to projects
          </Link>
          <h1 className="text-[26px] font-normal leading-tight tracking-[-0.02em] text-white sm:text-[30px]">
            {isEdit ? "Edit project" : "New project"}
          </h1>
          <p className="mt-2 max-w-xl text-[14px] text-body">
            {isEdit
              ? "Update the details stored in MongoDB."
              : "Add a project to the portfolio database."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/admin/projects"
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
            disabled={saving || uploading !== null}
            className={buttonStyles({
              variant: "cta",
              size: "md",
              className: "h-10 px-5 text-[13px] font-semibold",
            })}
          >
            {saving ? "Saving…" : isEdit ? "Save changes" : "Create project"}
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

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex flex-col gap-6">
          <Section title="Basics">
            <label className={adminLabel} htmlFor="project-title">
              Title
              <input
                id="project-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
                maxLength={160}
                className={adminInput}
                placeholder="Aurora Commerce"
              />
            </label>

            <label className={adminLabel} htmlFor="project-slug">
              Slug
              <input
                id="project-slug"
                value={effectiveSlug}
                onChange={(event) => {
                  setSlugTouched(true);
                  setSlug(event.target.value);
                }}
                maxLength={160}
                className={adminInput}
                placeholder="aurora-commerce"
              />
              <span className="text-[12px] font-normal text-white/40">
                Generates from the title until you edit it.
              </span>
            </label>

            <label className={adminLabel} htmlFor="project-summary">
              Summary
              <textarea
                id="project-summary"
                value={summary}
                onChange={(event) => setSummary(event.target.value)}
                required
                maxLength={280}
                className={cn(adminTextarea, "min-h-20")}
                placeholder="One or two sentences shown on cards."
              />
              <span className="self-end text-[12px] font-normal text-white/40">
                {summary.length}/280
              </span>
            </label>

            <label className={adminLabel} htmlFor="project-description">
              Description
              <textarea
                id="project-description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                className={cn(adminTextarea, "min-h-40")}
                placeholder="The longer project write-up."
              />
            </label>

            <label className={adminLabel} htmlFor="project-tech">
              Tech stack
              <input
                id="project-tech"
                value={tech}
                onChange={(event) => setTech(event.target.value)}
                className={adminInput}
                placeholder="Next.js, TypeScript, Stripe"
              />
              <span className="text-[12px] font-normal text-white/40">
                Separate tags with commas.
              </span>
            </label>
          </Section>

          <Section title="Media" description="Upload to Cloudinary or paste image URLs.">
            <div className="flex flex-col gap-2">
              <span className="text-[13px] font-medium text-mist">Cover image</span>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <span className="flex h-20 w-32 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]">
                  {coverImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={coverImage} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <span className="text-[11px] uppercase tracking-wide text-white/30">
                      No cover
                    </span>
                  )}
                </span>
                <div className="flex flex-1 flex-col gap-2">
                  <input
                    value={coverImage}
                    onChange={(event) => setCoverImage(event.target.value)}
                    className={adminInput}
                    placeholder="https://res.cloudinary.com/…"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => coverInputRef.current?.click()}
                      disabled={uploading !== null}
                      className={buttonStyles({
                        variant: "secondary",
                        size: "md",
                        className: "h-9 gap-2 px-3 text-[12px]",
                      })}
                    >
                      <Upload size={14} strokeWidth={1.75} />
                      {uploading === "cover" ? "Uploading…" : "Upload cover"}
                    </button>
                    {coverImage ? (
                      <button
                        type="button"
                        onClick={() => setCoverImage("")}
                        className="text-[12px] font-medium text-white/45 transition-colors hover:text-[#ff8a8a]"
                      >
                        Remove
                      </button>
                    ) : null}
                  </div>
                </div>
                <input
                  ref={coverInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  className="sr-only"
                  onChange={(event) => void handleUpload("cover", event.target.files)}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[13px] font-medium text-mist">Gallery images</span>
              {images.length > 0 ? (
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {images.map((image) => (
                    <li
                      key={image}
                      className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={image} alt="" className="h-24 w-full object-cover" />
                      <button
                        type="button"
                        onClick={() =>
                          setImages((current) => current.filter((item) => item !== image))
                        }
                        className="absolute right-1.5 top-1.5 rounded-full bg-navy/80 p-1 text-white/70 transition-colors hover:text-[#ff8a8a]"
                        aria-label="Remove image"
                      >
                        <X size={13} strokeWidth={2} />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[12px] text-white/40">No gallery images yet.</p>
              )}

              <div className="mt-1 flex flex-col gap-2 sm:flex-row">
                <input
                  value={imageDraft}
                  onChange={(event) => setImageDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      addImageUrl();
                    }
                  }}
                  className={adminInput}
                  placeholder="Paste an image URL"
                />
                <button
                  type="button"
                  onClick={addImageUrl}
                  className={buttonStyles({
                    variant: "secondary",
                    size: "md",
                    className: "h-11 shrink-0 px-4 text-[13px]",
                  })}
                >
                  Add URL
                </button>
                <button
                  type="button"
                  onClick={() => galleryInputRef.current?.click()}
                  disabled={uploading !== null}
                  className={buttonStyles({
                    variant: "secondary",
                    size: "md",
                    className: "h-11 shrink-0 gap-2 px-4 text-[13px]",
                  })}
                >
                  <Upload size={14} strokeWidth={1.75} />
                  {uploading === "gallery" ? "Uploading…" : "Upload"}
                </button>
                <input
                  ref={galleryInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  multiple
                  className="sr-only"
                  onChange={(event) => void handleUpload("gallery", event.target.files)}
                />
              </div>
            </div>
          </Section>

          <Section title="Links">
            <label className={adminLabel} htmlFor="project-live">
              Live URL
              <input
                id="project-live"
                value={liveUrl}
                onChange={(event) => setLiveUrl(event.target.value)}
                className={adminInput}
                placeholder="https://example.com"
              />
            </label>
            <label className={adminLabel} htmlFor="project-repo">
              Repository URL
              <input
                id="project-repo"
                value={repoUrl}
                onChange={(event) => setRepoUrl(event.target.value)}
                className={adminInput}
                placeholder="https://github.com/…"
              />
            </label>
          </Section>
        </div>

        <div className="flex flex-col gap-6">
          <Section title="Publishing">
            <label className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-2.5">
              <span className="flex flex-col gap-0.5">
                <span className="text-[13px] font-medium text-mist">Featured</span>
                <span className="text-[12px] text-white/40">Highlight on the work page.</span>
              </span>
              <input
                type="checkbox"
                checked={featured}
                onChange={(event) => setFeatured(event.target.checked)}
                className="h-4 w-4 accent-[var(--accent)]"
              />
            </label>

            <label className={adminLabel} htmlFor="project-order">
              Display order
              <input
                id="project-order"
                type="number"
                min={0}
                max={10000}
                value={order}
                onChange={(event) => setOrder(event.target.value)}
                className={adminInput}
              />
              <span className="text-[12px] font-normal text-white/40">Lower numbers appear first.</span>
            </label>

            <label className={adminLabel} htmlFor="project-published">
              Published at
              <input
                id="project-published"
                type="datetime-local"
                value={publishedAt}
                onChange={(event) => setPublishedAt(event.target.value)}
                className={adminInput}
              />
            </label>
          </Section>

          {isEdit && project ? (
            <Section title="Project details">
              <dl className="flex flex-col gap-2 text-[12px]">
                <div className="flex justify-between gap-3">
                  <dt className="text-white/40">ID</dt>
                  <dd className="truncate text-white/70">{project._id}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-white/40">Created</dt>
                  <dd className="text-white/70">{new Date(project.createdAt).toLocaleString()}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-white/40">Updated</dt>
                  <dd className="text-white/70">{new Date(project.updatedAt).toLocaleString()}</dd>
                </div>
              </dl>
              <Link
                href="/admin/projects"
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-white/45 transition-colors hover:text-[#ff8a8a]"
              >
                <Trash2 size={13} strokeWidth={1.75} />
                Delete from the projects list
              </Link>
            </Section>
          ) : null}
        </div>
      </div>
    </form>
  );
}
