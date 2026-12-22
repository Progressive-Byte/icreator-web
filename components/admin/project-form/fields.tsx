"use client";

import { ArrowDown, ArrowUp, Crop, Plus, Upload, X } from "lucide-react";
import {
  useId,
  useRef,
  useState,
  type FocusEventHandler,
  type PointerEventHandler,
  type ReactNode,
} from "react";
import { adminInput, adminLabel, adminPanel, adminTextarea } from "@/components/admin/styles";
import { buttonStyles } from "@/components/ui/Button";
import { uploadAdminImages } from "@/lib/api/admin";
import { cn } from "@/lib/utils";
import type { ProjectMedia } from "@/types";

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export function Section({
  id,
  title,
  description,
  children,
  onFocusCapture,
  onPointerDownCapture,
}: {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
  onFocusCapture?: FocusEventHandler<HTMLElement>;
  onPointerDownCapture?: PointerEventHandler<HTMLElement>;
}) {
  return (
    <section
      id={id}
      className={cn(adminPanel, "scroll-mt-24 p-5 sm:p-6")}
      onFocusCapture={onFocusCapture}
      onPointerDownCapture={onPointerDownCapture}
    >
      <h2 className="text-[15px] font-medium text-white">{title}</h2>
      {description ? <p className="mt-1 text-[13px] text-white/45">{description}</p> : null}
      <div className="mt-5 flex flex-col gap-5">{children}</div>
    </section>
  );
}

export function Row({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}

export function Hint({ children }: { children: ReactNode }) {
  return <span className="text-[12px] font-normal text-white/40">{children}</span>;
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
};

export function TextField({ label, value, onChange, hint, placeholder, maxLength, required }: TextProps) {
  const id = useId();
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
        className={adminInput}
      />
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
}: TextProps & { rows?: number }) {
  const id = useId();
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
        className={adminTextarea}
      />
      <span className="flex items-start justify-between gap-3">
        {hint ? <Hint>{hint}</Hint> : <span />}
        {counter && maxLength ? (
          <span className="shrink-0 text-[12px] font-normal tabular-nums text-white/40">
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
  const full = value.length >= max;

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
        <span className="text-[12px] font-normal tabular-nums text-white/40">
          {value.length}/{max}
        </span>
      </span>
    </div>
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
  options: readonly string[];
  value: string[];
  onChange: (value: string[]) => void;
  hint?: ReactNode;
  required?: boolean;
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-[13px] font-medium text-mist">
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const checked = value.includes(option);
          return (
            <label
              key={option}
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
                onChange={(event) =>
                  onChange(
                    event.target.checked
                      ? // Keep the filter list's order so the site shows them consistently.
                        options.filter((item) => item === option || value.includes(item))
                      : value.filter((item) => item !== option),
                  )
                }
                className="sr-only"
              />
              {option}
            </label>
          );
        })}
      </div>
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

export function RowActions({
  index,
  count,
  onMove,
  onRemove,
}: {
  index: number;
  count: number;
  onMove: (to: number) => void;
  onRemove: () => void;
}) {
  const button =
    "rounded-md p-1.5 text-white/45 transition-colors hover:bg-white/[0.06] hover:text-white disabled:pointer-events-none disabled:opacity-25";
  return (
    <div className="flex shrink-0 items-center">
      <button type="button" className={button} disabled={index === 0} onClick={() => onMove(index - 1)} aria-label="Move up">
        <ArrowUp size={14} strokeWidth={1.75} />
      </button>
      <button type="button" className={button} disabled={index === count - 1} onClick={() => onMove(index + 1)} aria-label="Move down">
        <ArrowDown size={14} strokeWidth={1.75} />
      </button>
      <button type="button" className={cn(button, "hover:text-[#ff8a8a]")} onClick={onRemove} aria-label="Remove">
        <X size={14} strokeWidth={2} />
      </button>
    </div>
  );
}

export function AddButton({ label, onClick, disabled }: { label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex items-center gap-1.5 self-start rounded-md px-2 py-1.5 text-[13px] font-medium text-accent transition-colors hover:bg-white/[0.05] disabled:pointer-events-none disabled:text-white/30"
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
  max: number;
  addLabel: string;
  widths?: string;
}) {
  const blank = { [keys[0]]: "", [keys[1]]: "" } as T;
  return (
    <div className="flex flex-col gap-2">
      <span className="flex justify-between gap-3 text-[13px] font-medium text-mist">
        {label}
        <span className="text-[12px] font-normal tabular-nums text-white/40">
          {items.length}/{max}
        </span>
      </span>
      {items.length > 0 ? (
        <ol className="flex flex-col gap-2">
          {items.map((item, index) => (
            <li key={index} className="flex items-center gap-2">
              <div className={cn("grid flex-1 gap-2", widths)}>
                {keys.map((key, k) => (
                  <input
                    key={key}
                    value={item[key]}
                    onChange={(event) =>
                      onChange(items.map((row, i) => (i === index ? { ...row, [key]: event.target.value } : row)))
                    }
                    placeholder={placeholders[k]}
                    aria-label={`${label} ${index + 1} ${placeholders[k]}`}
                    className={adminInput}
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
  return (
    <div className="flex flex-col gap-2">
      <span className="flex justify-between gap-3 text-[13px] font-medium text-mist">
        {label}
        <span className="text-[12px] font-normal tabular-nums text-white/40">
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

/**
 * One image: preview, URL, upload to Cloudinary and alt text. Seeded images carry a crop taken
 * from the Figma design; it is kept while the image is unchanged and dropped when it is replaced.
 */
export function ImageField({
  label,
  hint,
  value,
  onChange,
  required,
  showAlt = true,
  onUploadingChange,
  onError,
  previewClassName = "aspect-[16/9] w-40",
}: {
  label: string;
  hint?: ReactNode;
  value: ProjectMedia;
  onChange: (value: ProjectMedia) => void;
  required?: boolean;
  showAlt?: boolean;
  previewClassName?: string;
} & UploadState) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const urlId = useId();
  const altId = useId();

  const setSrc = (src: string) => onChange({ src, alt: value.alt });

  async function upload(files: FileList | null) {
    const file = files?.[0];
    if (!file) return;

    setUploading(true);
    onUploadingChange(true);

    try {
      const [image] = await uploadAdminImages([file]);
      if (image) setSrc(image.url);
    } catch (error) {
      onError(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setUploading(false);
      onUploadingChange(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="text-[13px] font-medium text-mist">
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </span>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <span
          className={cn(
            "relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]",
            previewClassName,
          )}
        >
          {value.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value.src} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="text-[11px] uppercase tracking-wide text-white/30">No image</span>
          )}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <input
            id={urlId}
            value={value.src}
            onChange={(event) => setSrc(event.target.value)}
            className={adminInput}
            placeholder="https://res.cloudinary.com/… or /images/…"
            aria-label={`${label} URL`}
          />
          {showAlt ? (
            <input
              id={altId}
              value={value.alt}
              onChange={(event) => onChange({ ...value, alt: event.target.value })}
              className={adminInput}
              maxLength={300}
              placeholder="Alt text: what the image shows"
              aria-label={`${label} alt text`}
            />
          ) : null}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className={buttonStyles({ variant: "secondary", size: "md", className: "h-9 gap-2 px-3 text-[12px]" })}
            >
              <Upload size={14} strokeWidth={1.75} />
              {uploading ? "Uploading…" : value.src ? "Replace" : "Upload"}
            </button>
            {value.src ? (
              <button
                type="button"
                onClick={() => onChange({ src: "", alt: "" })}
                className="text-[12px] font-medium text-white/45 transition-colors hover:text-[#ff8a8a]"
              >
                Remove
              </button>
            ) : null}
            {value.crop ? (
              <span className="inline-flex items-center gap-1.5 text-[12px] text-white/45">
                <Crop size={12} strokeWidth={1.75} />
                Framed as in the design
                <button
                  type="button"
                  onClick={() => onChange({ src: value.src, alt: value.alt })}
                  className="font-medium text-white/60 underline-offset-2 hover:text-white hover:underline"
                >
                  Use full image
                </button>
              </span>
            ) : null}
          </div>
          {hint ? <Hint>{hint}</Hint> : null}
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          className="sr-only"
          onChange={(event) => void upload(event.target.files)}
        />
      </div>
    </div>
  );
}

/** Up to `max` images for a case-study media row. */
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
  return (
    <div className="flex flex-col gap-3">
      <span className="flex justify-between gap-3 text-[13px] font-medium text-mist">
        {label}
        <span className="text-[12px] font-normal tabular-nums text-white/40">
          {items.length}/{max}
        </span>
      </span>
      {items.map((item, index) => (
        <div key={index} className="flex items-start gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
          <div className="min-w-0 flex-1">
            <ImageField
              label={`Image ${index + 1}`}
              value={item}
              onChange={(next) => onChange(items.map((row, i) => (i === index ? next : row)))}
              onUploadingChange={onUploadingChange}
              onError={onError}
              previewClassName="aspect-[4/3] w-32"
            />
          </div>
          <RowActions
            index={index}
            count={items.length}
            onMove={(to) => onChange(move(items, index, to))}
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          />
        </div>
      ))}
      <AddButton
        label="Add image"
        disabled={items.length >= max}
        onClick={() => onChange([...items, { src: "", alt: "" }])}
      />
      {hint ? <Hint>{hint}</Hint> : null}
    </div>
  );
}
