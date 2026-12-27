"use client";

import { GripVertical, ImagePlus, RefreshCw, X } from "lucide-react";
import { Reorder, useDragControls } from "motion/react";
import { useId, useRef, useState, type DragEvent } from "react";
import { ChineseField, useChineseMode } from "@/components/admin/editor/chinese";
import { FieldError, useFieldError } from "@/components/admin/editor/field-errors";
import { Hint, move } from "@/components/admin/project-form/fields";
import { acceptedImageTypes, prepareImage } from "@/components/admin/project-form/prepare-image";
import { uploadAdminImages } from "@/lib/api/admin";
import { cn } from "@/lib/utils";
import type { ProjectGalleryImage } from "@/types";

const PARALLEL_UPLOADS = 3;

async function uploadOne(file: File): Promise<ProjectGalleryImage> {
  const [image] = await uploadAdminImages([await prepareImage(file)]);
  if (!image?.width || !image.height) throw new Error(`${file.name}: the upload failed.`);
  return { src: image.url, alt: "", width: image.width, height: image.height, span: "full" };
}

type GalleryEditorProps = {
  items: ProjectGalleryImage[];
  /** Takes an updater, because uploads finish after other edits may have been made. */
  onChange: (update: (items: ProjectGalleryImage[]) => ProjectGalleryImage[]) => void;
  max: number;
  required?: boolean;
  onUploadingChange: (busy: boolean) => void;
  onError: (message: string) => void;
};

/** The project's image stack: bulk upload, drag to reorder, and full or half width per image. */
export function GalleryEditor({
  items,
  onChange,
  max,
  required = true,
  onUploadingChange,
  onError,
}: GalleryEditorProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [dropping, setDropping] = useState(false);
  const id = useId();
  const [uploadError, setUploadError] = useState<string | null>(null);
  const isChinese = useChineseMode();
  const missing = required && items.length === 0 ? "Add at least one image." : null;
  const flagged = useFieldError(id, missing);
  const error = uploadError ?? flagged;
  const room = max - items.length;
  const disabled = progress !== null || room <= 0;

  async function addFiles(list: FileList | null) {
    // File pickers return files in an arbitrary order; "01…", "02…" names give the intended one.
    const picked = Array.from(list ?? []).sort((a, b) =>
      a.name.localeCompare(b.name, undefined, { numeric: true }),
    );
    if (inputRef.current) inputRef.current.value = "";
    if (picked.length === 0 || disabled) return;

    const files = picked.slice(0, room);
    const results: (ProjectGalleryImage | undefined)[] = new Array(files.length).fill(undefined);
    const problems =
      picked.length > room ? [`Only ${room} more image(s) fit; the rest were skipped.`] : [];
    let next = 0;

    setUploadError(null);
    setProgress({ done: 0, total: files.length });
    onUploadingChange(true);

    async function worker() {
      while (next < files.length) {
        const index = next;
        next += 1;
        try {
          results[index] = await uploadOne(files[index]);
        } catch (failure) {
          problems.push(
            failure instanceof Error ? failure.message : `${files[index].name}: the upload failed.`,
          );
        }
        setProgress((current) => current && { ...current, done: current.done + 1 });
      }
    }

    await Promise.all(Array.from({ length: PARALLEL_UPLOADS }, worker));

    const uploaded = results.filter((item) => item !== undefined);
    if (uploaded.length > 0) onChange((current) => [...current, ...uploaded]);
    if (problems.length > 0) {
      setUploadError(problems.join(" "));
      onError(problems.length > 1 ? `${problems.length} images were not added.` : problems[0]);
    }
    setProgress(null);
    onUploadingChange(false);
  }

  function handleDrop(event: DragEvent) {
    event.preventDefault();
    setDropping(false);
    void addFiles(event.dataTransfer.files);
  }

  if (isChinese) {
    return (
      <div className="flex flex-col gap-5">
        {items.map((item, index) => (
          <ChineseField
            key={item.src}
            label={`Image ${index + 1}: description`}
            source={item.alt}
            picture={item.src}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <button
        type="button"
        disabled={disabled}
        id={id}
        data-problem={missing ? "" : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => {
          event.preventDefault();
          setDropping(true);
        }}
        onDragLeave={() => setDropping(false)}
        onDrop={handleDrop}
        className={cn(
          "flex flex-col items-center gap-2 rounded-xl border border-dashed px-6 py-8 text-center transition-colors disabled:cursor-not-allowed disabled:opacity-60",
          dropping
            ? "border-accent bg-accent/10"
            : error
              ? "border-[#ff8a8a] bg-white/[0.02]"
              : "border-white/20 bg-white/[0.02] hover:border-white/40",
        )}
      >
        <ImagePlus size={22} strokeWidth={1.5} className="text-accent" />
        <span aria-live="polite" className="text-[14px] font-medium text-white">
          {progress
            ? `Uploading ${progress.done} of ${progress.total}…`
            : room <= 0
              ? `Limit of ${max} images reached`
              : "Drop images here, or click to choose"}
        </span>
        <span className="text-[12px] text-white/60">
          You can add many at once. Best at 2400px wide, or 1200px for half width.
        </span>
      </button>
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={acceptedImageTypes.join(",")}
        className="sr-only"
        tabIndex={-1}
        aria-label="Choose gallery images"
        onChange={(event) => void addFiles(event.target.files)}
      />

      {items.length > 0 ? (
        <Reorder.Group
          axis="y"
          values={items.map((item) => item.src)}
          onReorder={(order: string[]) =>
            onChange((current) =>
              [...current].sort((a, b) => order.indexOf(a.src) - order.indexOf(b.src)),
            )
          }
          className="flex flex-col gap-2"
        >
          {items.map((item, index) => (
            <GalleryRow
              key={item.src}
              item={item}
              index={index}
              count={items.length}
              onPatch={(patch) =>
                onChange((current) =>
                  current.map((row) => (row.src === item.src ? { ...row, ...patch } : row)),
                )
              }
              onMove={(to) => onChange((current) => move(current, index, to))}
              onRemove={() => onChange((current) => current.filter((row) => row.src !== item.src))}
              onUploadingChange={onUploadingChange}
              onError={onError}
            />
          ))}
        </Reorder.Group>
      ) : null}

      <Hint>
        {items.length} of {max} images. Drag to reorder. Two “half” images in a row sit side by side.
      </Hint>
    </div>
  );
}

function GalleryRow({
  item,
  index,
  count,
  onPatch,
  onMove,
  onRemove,
  onUploadingChange,
  onError,
}: {
  item: ProjectGalleryImage;
  index: number;
  count: number;
  onPatch: (patch: Partial<ProjectGalleryImage>) => void;
  onMove: (to: number) => void;
  onRemove: () => void;
  onUploadingChange: (busy: boolean) => void;
  onError: (message: string) => void;
}) {
  const controls = useDragControls();
  const fileRef = useRef<HTMLInputElement>(null);
  const [replacing, setReplacing] = useState(false);

  async function replace(file: File | undefined) {
    if (fileRef.current) fileRef.current.value = "";
    if (!file) return;

    setReplacing(true);
    onUploadingChange(true);
    try {
      const { src, width, height } = await uploadOne(file);
      onPatch({ src, width, height });
    } catch (error) {
      onError(error instanceof Error ? error.message : "The upload failed.");
    } finally {
      setReplacing(false);
      onUploadingChange(false);
    }
  }

  return (
    <Reorder.Item
      value={item.src}
      dragListener={false}
      dragControls={controls}
      className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0b151d] p-2.5"
    >
      <button
        type="button"
        onPointerDown={(event) => controls.start(event)}
        className="cursor-grab touch-none rounded-md p-1 text-white/60 hover:text-white active:cursor-grabbing"
        onKeyDown={(event) => {
          const to = index + (event.key === "ArrowUp" ? -1 : event.key === "ArrowDown" ? 1 : 0);
          if (to === index) return;
          event.preventDefault();
          if (to >= 0 && to < count) onMove(to);
        }}
        aria-label={`Move image ${index + 1}. Drag, or use the up and down arrow keys.`}
      >
        <GripVertical size={16} strokeWidth={1.75} />
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.src}
        alt=""
        draggable={false}
        loading="lazy"
        className="h-20 w-24 shrink-0 sm:w-32 rounded-md bg-white/[0.04] object-cover"
      />
      <span className="flex-1" />
      <div role="group" aria-label={`Image ${index + 1} width`} className="flex rounded-lg border border-white/[0.12] p-0.5">
        {(["full", "half"] as const).map((span) => (
          <button
            key={span}
            type="button"
            aria-pressed={item.span === span}
            onClick={() => onPatch({ span })}
            className={cn(
              "rounded-md px-3 py-1.5 text-[12px] font-medium capitalize transition-colors",
              item.span === span ? "bg-accent text-navy" : "text-white/60 hover:text-white",
            )}
          >
            {span}
          </button>
        ))}
      </div>
      <button
        type="button"
        disabled={replacing}
        onClick={() => fileRef.current?.click()}
        className="rounded-md p-1.5 text-white/60 transition-colors hover:bg-white/[0.06] hover:text-white disabled:opacity-50"
        aria-label={`Replace image ${index + 1}`}
        title="Replace"
      >
        <RefreshCw size={14} strokeWidth={1.75} className={cn(replacing && "animate-spin")} />
      </button>
      <button
        type="button"
        onClick={onRemove}
        className="rounded-md p-2 text-white/60 transition-colors hover:bg-[#ff8a8a]/10 hover:text-[#ff8a8a]"
        aria-label={`Remove image ${index + 1}`}
        title="Remove"
      >
        <X size={16} strokeWidth={2} />
      </button>
      <input
        ref={fileRef}
        type="file"
        accept={acceptedImageTypes.join(",")}
        className="sr-only"
        tabIndex={-1}
        aria-label={`Replacement for image ${index + 1}`}
        onChange={(event) => void replace(event.target.files?.[0])}
      />
    </Reorder.Item>
  );
}
