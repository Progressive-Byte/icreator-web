"use client";

import { Plus, Upload, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChineseField, ChineseList, useChineseMode } from "@/components/admin/editor/chinese";
import { CountHeader, ListCard } from "@/components/admin/editor/ListCard";
import {
  checkFile,
  EMPTY,
  FieldError,
  useFieldError,
} from "@/components/admin/editor/field-errors";
import { RowActions } from "@/components/admin/editor/RowActions";
import { acceptedImageTypes, prepareImage } from "@/components/admin/project-form/prepare-image";
import { adminInput, adminLabel, adminTextarea } from "@/components/admin/styles";
import { buttonStyles } from "@/components/ui/Button";
import { uploadAdminImages } from "@/lib/api/admin";
import { isTranslatable } from "@/lib/i18n/translate";
import { cn } from "@/lib/utils";
import type { ProjectMedia, UploadedImage } from "@/types";

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export function Row({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}

export function Hint({ children }: { children: ReactNode }) {
  return <span className="text-[12px] font-normal leading-[1.45] text-white/60">{children}</span>;
}

/* ------------------------------------------------------------------ */
/* Single values                                                       */
/* ------------------------------------------------------------------ */

type TextProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: ReactNode;
  placeholder?: string;
  maxLength?: number;
  required?: boolean;
  counter?: boolean;
  /** Returns what is wrong with a filled-in value, or null. */
  check?: (value: string) => string | null;
  /** False for a value that is the same in every language, such as an ID or a phone number. */
  translate?: boolean;
};

export function TextField({
  label,
  value,
  onChange,
  hint,
  placeholder,
  maxLength,
  required,
  check,
  // A value with a fixed format is a link, a color or an address.
  translate = !check,
}: TextProps) {
  const isChinese = useChineseMode();
  const id = useId();
  const problem = required && !value.trim() ? EMPTY : (check?.(value) ?? null);
  const error = useFieldError(id, problem);
  if (isChinese) return translate ? <ChineseField label={label} source={value} /> : null;

  return (
    <label className={adminLabel} htmlFor={id}>
      <span>
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </span>
      <input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        required={required}
        data-problem={problem ? "" : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={adminInput}
      />
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
      {hint ? <Hint>{hint}</Hint> : null}
    </label>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  hint,
  placeholder,
  maxLength,
  required,
  counter,
  rows = 4,
}: Omit<TextProps, "check" | "translate"> & { rows?: number }) {
  const isChinese = useChineseMode();
  const id = useId();
  const problem = required && !value.trim() ? EMPTY : null;
  const error = useFieldError(id, problem);
  if (isChinese) return <ChineseField label={label} source={value} multiline />;

  return (
    <label className={adminLabel} htmlFor={id}>
      <span>
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </span>
      <textarea
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        required={required}
        rows={rows}
        data-problem={problem ? "" : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={adminTextarea}
      />
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
      <span className="flex items-start justify-between gap-3">
        {hint ? <Hint>{hint}</Hint> : <span />}
        {counter && maxLength ? (
          <span className="shrink-0 text-[12px] font-normal tabular-nums text-white/55">
            {value.length}/{maxLength}
          </span>
        ) : null}
      </span>
    </label>
  );
}

export function SelectField({
  label,
  value,
  options,
  onChange,
  hint,
  required,
}: {
  label: string;
  value: string;
  options: readonly (string | { value: string; label: string })[];
  onChange: (value: string) => void;
  hint?: ReactNode;
  required?: boolean;
}) {
  const id = useId();
  const problem = required && !value.trim() ? "Choose an option." : null;
  const error = useFieldError(id, problem);
  return (
    <label className={adminLabel} htmlFor={id}>
      <span>
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </span>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        data-problem={problem ? "" : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(adminInput, "cursor-pointer [&>option]:bg-navy")}
      >
        {options.map((option) => {
          const item = typeof option === "string" ? { value: option, label: option } : option;
          return (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          );
        })}
      </select>
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
      {hint ? <Hint>{hint}</Hint> : null}
    </label>
  );
}

/* ------------------------------------------------------------------ */
/* Lists of strings                                                    */
/* ------------------------------------------------------------------ */

/** Tags as chips: type and press Enter or comma to add. */
export function TagInput({
  label,
  value,
  onChange,
  max,
  hint,
  placeholder = "Type and press Enter",
}: {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  max: number;
  hint?: ReactNode;
  placeholder?: string;
}) {
  const id = useId();
  const [draft, setDraft] = useState("");
  const isChinese = useChineseMode();
  const full = value.length >= max;

  if (isChinese) {
    return (
      <ChineseList
        label={label}
        items={value.map((source, index) => ({ source, name: `${label} ${index + 1}` }))}
      />
    );
  }

  function commit() {
    const next = draft
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item && !value.includes(item));

    if (next.length > 0) onChange([...value, ...next].slice(0, max));
    setDraft("");
  }

  return (
    <div className={adminLabel}>
      <label htmlFor={id}>{label}</label>
      <div className="flex min-h-11 flex-wrap items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.04] px-2 py-1.5 transition-colors focus-within:border-accent hover:border-white/25">
        {value.map((tag) => (
          <span
            key={tag}
            className="inline-flex h-7 items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] pl-3 pr-1 text-[13px] font-normal text-white"
          >
            {tag}
            <button
              type="button"
              onClick={() => onChange(value.filter((item) => item !== tag))}
              className="rounded-full p-1 text-white/50 hover:text-[#ff8a8a]"
              aria-label={`Remove ${tag}`}
            >
              <X size={12} strokeWidth={2} />
            </button>
          </span>
        ))}
        <input
          id={id}
          value={draft}
          disabled={full}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === ",") {
              event.preventDefault();
              commit();
            } else if (event.key === "Backspace" && !draft && value.length > 0) {
              onChange(value.slice(0, -1));
            }
          }}
          onBlur={commit}
          placeholder={full ? `Limit of ${max} reached` : placeholder}
          className="h-7 min-w-[140px] flex-1 bg-transparent px-1 text-[14px] text-white placeholder:text-white/35 focus:outline-none disabled:cursor-not-allowed"
        />
      </div>
      <span className="flex justify-between gap-3">
        {hint ? <Hint>{hint}</Hint> : <span />}
        <span className="text-[12px] font-normal tabular-nums text-white/55">
          {value.length}/{max}
        </span>
      </span>
    </div>
  );
}

/** One yes/no setting. */
export function CheckField({
  label,
  checked,
  onChange,
  hint,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  hint?: ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 text-[14px] text-white">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#0A8FE8]"
      />
      <span className="flex flex-col gap-0.5">
        {label}
        {hint ? <Hint>{hint}</Hint> : null}
      </span>
    </label>
  );
}

export function CheckboxGroup({
  label,
  options,
  value,
  onChange,
  hint,
  required,
}: {
  label: string;
  options: readonly { id: string; label: string }[];
  value: string[];
  onChange: (value: string[]) => void;
  hint?: ReactNode;
  required?: boolean;
}) {
  const id = useId();
  const problem = required && value.length === 0 ? "Pick at least one." : null;
  const error = useFieldError(id, problem);
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-[13px] font-medium text-mist">
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option, index) => {
          const checked = value.includes(option.id);
          return (
            <label
              key={option.id}
              className={cn(
                "inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border px-3.5 text-[13px] transition-colors",
                checked
                  ? "border-accent bg-accent/15 text-white"
                  : "border-white/15 text-white/60 hover:border-white/30 hover:text-white",
              )}
            >
              <input
                type="checkbox"
                checked={checked}
                id={index === 0 ? id : undefined}
                data-problem={index === 0 && problem ? "" : undefined}
                onChange={(event) =>
                  onChange(
                    event.target.checked
                      ? // Keep the filter list's order so the site shows them consistently.
                        options
                          .map((item) => item.id)
                          .filter((item) => item === option.id || value.includes(item))
                      : value.filter((item) => item !== option.id),
                  )
                }
                className="sr-only"
              />
              {option.label}
            </label>
          );
        })}
      </div>
      {error ? <FieldError>{error}</FieldError> : null}
      {hint ? <Hint>{hint}</Hint> : null}
    </fieldset>
  );
}

/* ------------------------------------------------------------------ */
/* Repeatable rows                                                     */
/* ------------------------------------------------------------------ */

export function move<T>(items: T[], from: number, to: number) {
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export function AddButton({ label, onClick, disabled }: { label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex h-10 items-center gap-1.5 self-start rounded-lg border border-white/15 px-3.5 text-[13px] font-medium text-white transition-colors hover:border-white/35 hover:bg-white/[0.05] disabled:pointer-events-none disabled:text-white/30"
    >
      <Plus size={14} strokeWidth={2} />
      {label}
    </button>
  );
}

/** Rows of two text fields: facts (label/value), highlights and metrics (value/caption). */
export function PairList<T extends Record<string, string>>({
  label,
  hint,
  items,
  onChange,
  keys,
  placeholders,
  check,
  max,
  addLabel,
  widths = "sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]",
}: {
  label: string;
  hint?: ReactNode;
  items: T[];
  onChange: (items: T[]) => void;
  keys: [keyof T & string, keyof T & string];
  placeholders: [string, string];
  /** Format check for the second field. */
  check?: (value: string) => string | null;
  max: number;
  addLabel: string;
  widths?: string;
}) {
  const blank = { [keys[0]]: "", [keys[1]]: "" } as T;
  if (useChineseMode()) {
    return (
      <ChineseList
        label={label}
        items={items.flatMap((item, index) =>
          keys
            // The second field has a format of its own when it is checked, like a link.
            .filter((key, k) => isTranslatable(key, item[key]) && !(k === 1 && check))
            .map((key) => ({ source: item[key], name: `${label} ${index + 1}` })),
        )}
      />
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="flex justify-between gap-3 text-[13px] font-medium text-mist">
        {label}
        <span className="text-[12px] font-normal tabular-nums text-white/55">
          {items.length}/{max}
        </span>
      </span>
      {items.length > 0 ? (
        <ol className="flex flex-col gap-2">
          {items.map((item, index) => (
            <li key={index} className="flex items-center gap-2">
              <div className={cn("grid flex-1 gap-2", widths)}>
                {keys.map((key, k) => (
                  <PairInput
                    key={key}
                    value={item[key]}
                    onChange={(value) =>
                      onChange(items.map((row, i) => (i === index ? { ...row, [key]: value } : row)))
                    }
                    placeholder={placeholders[k]}
                    label={`${label} ${index + 1} ${placeholders[k]}`}
                    problem={
                      !item[key].trim()
                        ? keys.some((other) => item[other].trim())
                          ? EMPTY
                          : null
                        : k === 1
                          ? (check?.(item[key]) ?? null)
                          : null
                    }
                  />
                ))}
              </div>
              <RowActions
                index={index}
                count={items.length}
                onMove={(to) => onChange(move(items, index, to))}
                onRemove={() => onChange(items.filter((_, i) => i !== index))}
              />
            </li>
          ))}
        </ol>
      ) : null}
      <AddButton label={addLabel} disabled={items.length >= max} onClick={() => onChange([...items, blank])} />
      {hint ? <Hint>{hint}</Hint> : null}
    </div>
  );
}

export function PairInput({
  value,
  onChange,
  placeholder,
  label,
  problem,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
  problem: string | null;
}) {
  const id = useId();
  const error = useFieldError(id, problem);
  const isChinese = useChineseMode();
  if (isChinese) return <ChineseField source={value} name={label} />;

  return (
    <div className="flex flex-col gap-1.5">
      <input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={label}
        data-problem={problem ? "" : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={adminInput}
      />
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
    </div>
  );
}

/** Ordered single-line rows, e.g. the idea's numbered steps. */
export function StringList({
  label,
  hint,
  items,
  onChange,
  max,
  placeholder,
  addLabel,
}: {
  label: string;
  hint?: ReactNode;
  items: string[];
  onChange: (items: string[]) => void;
  max: number;
  placeholder: string;
  addLabel: string;
}) {
  if (useChineseMode()) {
    return (
      <ChineseList
        label={label}
        items={items.map((source, index) => ({ source, name: `${label} ${index + 1}` }))}
      />
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="flex justify-between gap-3 text-[13px] font-medium text-mist">
        {label}
        <span className="text-[12px] font-normal tabular-nums text-white/55">
          {items.length}/{max}
        </span>
      </span>
      {items.length > 0 ? (
        <ol className="flex flex-col gap-2">
          {items.map((item, index) => (
            <li key={index} className="flex items-center gap-2">
              <span className="w-6 shrink-0 text-[13px] font-medium tabular-nums text-[#9ad6ff]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <input
                value={item}
                onChange={(event) => onChange(items.map((row, i) => (i === index ? event.target.value : row)))}
                placeholder={placeholder}
                aria-label={`${label} ${index + 1}`}
                className={adminInput}
              />
              <RowActions
                index={index}
                count={items.length}
                onMove={(to) => onChange(move(items, index, to))}
                onRemove={() => onChange(items.filter((_, i) => i !== index))}
              />
            </li>
          ))}
        </ol>
      ) : null}
      <AddButton label={addLabel} disabled={items.length >= max} onClick={() => onChange([...items, ""])} />
      {hint ? <Hint>{hint}</Hint> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Images                                                              */
/* ------------------------------------------------------------------ */

type UploadState = { onUploadingChange: (busy: boolean) => void; onError: (message: string) => void };

/** One image: picture, upload and description. Pasting a link is possible but folded away. */
export function ImageField({
  label,
  hint,
  value,
  onChange,
  required,
  showAlt = true,
  keepEdges,
  onUploadingChange,
  onError,
  onUploaded,
  previewClassName = "aspect-[16/9] w-40",
}: {
  label: string;
  hint?: ReactNode;
  value: ProjectMedia;
  onChange: (value: ProjectMedia) => void;
  required?: boolean;
  showAlt?: boolean;
  /** For pictures with a transparent background, which uploads would otherwise crop. */
  keepEdges?: boolean;
  /** Called after `onChange`, for forms that also keep the size of the picture. */
  onUploaded?: (image: UploadedImage) => void;
  previewClassName?: string;
} & UploadState) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [showLink, setShowLink] = useState(false);
  const isChinese = useChineseMode();
  const altId = useId();
  const id = useId();
  const [uploadError, setUploadError] = useState<string | null>(null);
  const problem = required && !value.src.trim() ? "Add an image." : checkFile(value.src);
  const flagged = useFieldError(id, problem);
  const error = uploadError ?? flagged;
  const latest = useRef(value);

  useEffect(() => {
    latest.current = value;
  }, [value]);

  // Seeded images carry a crop from the design; it only fits the image it was made for.
  const setSrc = (src: string) => onChange({ src, alt: latest.current.alt });

  async function upload(files: FileList | null) {
    const file = files?.[0];
    if (!file) return;

    setUploadError(null);
    setUploading(true);
    onUploadingChange(true);

    try {
      const [image] = await uploadAdminImages([await prepareImage(file)], { keepEdges });
      if (image) {
        setSrc(image.url);
        onUploaded?.(image);
      }
    } catch (failure) {
      const message = failure instanceof Error ? failure.message : "Upload failed.";
      setUploadError(message);
      onError(message);
    } finally {
      setUploading(false);
      onUploadingChange(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  // A picture is shared by both languages; only its description is a text.
  if (isChinese) {
    return <ChineseField label={`${label}: description`} source={value.alt} picture={value.src} />;
  }

  const textButton =
    "text-[13px] font-medium text-white/60 underline-offset-2 transition-colors hover:text-white hover:underline";

  return (
    <div className="flex flex-col gap-2">
      <span className="text-[13px] font-medium text-mist">
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </span>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          id={id}
          data-problem={problem ? "" : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          aria-label={`${value.src ? "Replace" : "Upload"} ${label}`}
          className={cn(
            "relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-white/[0.04] transition-colors hover:border-accent focus-visible:border-accent",
            error
              ? "border-[#ff8a8a]"
              : value.src
                ? "border-white/10"
                : "border-dashed border-white/30",
            previewClassName,
          )}
        >
          {value.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value.src} alt="" className={cn("h-full w-full", keepEdges ? "object-contain" : "object-cover")} />
          ) : (
            <Upload size={18} strokeWidth={1.75} className="text-white/60" />
          )}
        </button>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className={buttonStyles({ variant: "secondary", size: "md", className: "h-9 gap-2 px-3.5 text-[13px]" })}
            >
              <Upload size={14} strokeWidth={1.75} />
              {uploading ? "Uploading…" : value.src ? "Replace" : "Upload image"}
            </button>
            {value.src ? (
              <button
                type="button"
                onClick={() => onChange({ src: "", alt: "" })}
                className={cn(textButton, "hover:text-[#ff8a8a]")}
              >
                Remove
              </button>
            ) : null}
            {value.crop ? (
              <button
                type="button"
                onClick={() => onChange({ src: value.src, alt: value.alt })}
                className={textButton}
              >
                Undo design crop
              </button>
            ) : null}
            <button
              type="button"
              aria-expanded={showLink}
              onClick={() => setShowLink((open) => !open)}
              className={textButton}
            >
              Use a link
            </button>
          </div>
          {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
          {showLink ? (
            <input
              value={value.src}
              onChange={(event) => setSrc(event.target.value)}
              className={adminInput}
              placeholder="https://res.cloudinary.com/…"
              aria-label={`${label} link`}
            />
          ) : null}
          {showAlt && value.src ? (
            <label className={adminLabel} htmlFor={altId}>
              Describe the image
              <input
                id={altId}
                value={value.alt}
                onChange={(event) => onChange({ ...value, alt: event.target.value })}
                className={adminInput}
                maxLength={300}
                placeholder="What it shows, for screen readers and search"
              />
            </label>
          ) : null}
          {hint ? <Hint>{hint}</Hint> : null}
        </div>
        <input
          ref={fileRef}
          type="file"
          accept={acceptedImageTypes.join(",")}
          className="hidden"
          onChange={(event) => void upload(event.target.files)}
        />
      </div>
    </div>
  );
}

/** An ordered set of images, added several at a time. */
export function MediaList({
  label,
  hint,
  items,
  onChange,
  max,
  onUploadingChange,
  onError,
}: {
  label: string;
  hint?: ReactNode;
  items: ProjectMedia[];
  onChange: (items: ProjectMedia[]) => void;
  max: number;
} & UploadState) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const latest = useRef(items);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    latest.current = items;
  }, [items]);

  async function add(list: FileList | null) {
    const files = Array.from(list ?? []).slice(0, max - items.length);
    if (fileRef.current) fileRef.current.value = "";
    if (files.length === 0) return;

    setUploadError(null);
    setUploading(true);
    onUploadingChange(true);
    try {
      // One request each: together they could exceed the host's request size limit.
      for (const file of files) {
        const [image] = await uploadAdminImages([await prepareImage(file)]);
        if (image) {
          latest.current = [...latest.current, { src: image.url, alt: "" }];
          onChange(latest.current);
        }
      }
    } catch (failure) {
      const message = failure instanceof Error ? failure.message : "Upload failed.";
      setUploadError(message);
      onError(message);
    } finally {
      setUploading(false);
      onUploadingChange(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <CountHeader label={label} count={items.length} max={max} />
      {hint ? <Hint>{hint}</Hint> : null}
      {items.map((item, index) => (
        <ListCard
          key={index}
          label={`Image ${index + 1}`}
          title={item.alt.trim() || (item.src ? `Image ${index + 1}` : "")}
          thumb={item.src}
          index={index}
          count={items.length}
          onMove={(to) => onChange(move(items, index, to))}
          onRemove={() => onChange(items.filter((_, i) => i !== index))}
        >
          <ImageField
            label="Image"
            value={item}
            onChange={(next) => onChange(latest.current.map((row, i) => (i === index ? next : row)))}
            onUploadingChange={onUploadingChange}
            onError={onError}
            previewClassName="aspect-[4/3] w-40"
          />
        </ListCard>
      ))}
      <AddButton
        label={uploading ? "Uploading…" : "Add images"}
        disabled={uploading || items.length >= max}
        onClick={() => fileRef.current?.click()}
      />
      {uploadError ? <FieldError>{uploadError}</FieldError> : null}
      <input
        ref={fileRef}
        type="file"
        multiple
        accept={acceptedImageTypes.join(",")}
        className="hidden"
        aria-label={`Add to ${label}`}
        onChange={(event) => void add(event.target.files)}
      />
    </div>
  );
}
