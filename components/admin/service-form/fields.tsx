"use client";

import { EMPTY, FieldError, useFieldError } from "@/components/admin/editor/field-errors";
import { useId, type ReactNode } from "react";
import { Hint, ImageField } from "@/components/admin/project-form/fields";
import { adminInput, adminLabel } from "@/components/admin/styles";
import type { ImageCrop } from "@/lib/image-crop";
import type { ProjectMedia } from "@/types";

type UploadHandlers = {
  onUploadingChange: (busy: boolean) => void;
  onError: (message: string) => void;
};

/** Wraps `ImageField` for the string/crop image fields used by service detail content. */
export function ContentImageField({
  label,
  src,
  crop,
  alt,
  showAlt = false,
  keepEdges,
  onChange,
  required,
  hint,
  previewClassName,
  onUploadingChange,
  onError,
}: {
  label: string;
  src?: string;
  crop?: ImageCrop;
  alt?: string;
  showAlt?: boolean;
  keepEdges?: boolean;
  onChange: (next: { src: string; crop?: ImageCrop; alt?: string }) => void;
  required?: boolean;
  hint?: ReactNode;
  previewClassName?: string;
} & UploadHandlers) {
  const value: ProjectMedia = {
    src: src ?? "",
    alt: alt ?? "",
    ...(crop ? { crop } : {}),
  };

  return (
    <ImageField
      label={label}
      hint={hint}
      value={value}
      required={required}
      showAlt={showAlt}
      keepEdges={keepEdges}
      previewClassName={previewClassName}
      onUploadingChange={onUploadingChange}
      onError={onError}
      onChange={(media) =>
        onChange({
          src: media.src,
          ...(media.crop ? { crop: media.crop } : {}),
          ...(showAlt ? { alt: media.alt } : {}),
        })
      }
    />
  );
}

export function NumberField({
  label,
  value,
  onChange,
  hint,
  required,
  placeholder,
  min,
  max,
  step = 1,
}: {
  label: string;
  value: number | undefined;
  onChange: (value: number | undefined) => void;
  hint?: ReactNode;
  required?: boolean;
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
}) {
  const id = useId();
  const problem =
    value === undefined || Number.isNaN(value)
      ? required
        ? EMPTY
        : null
      : min !== undefined && value < min
        ? `Use ${min} or more.`
        : null;
  const error = useFieldError(id, problem);
  return (
    <label className={adminLabel} htmlFor={id}>
      <span>
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </span>
      <input
        id={id}
        type="number"
        data-problem={problem ? "" : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        value={value === undefined || Number.isNaN(value) ? "" : String(value)}
        onChange={(event) => {
          const raw = event.target.value;
          if (raw === "") {
            onChange(undefined);
            return;
          }
          const parsed = Number(raw);
          if (Number.isFinite(parsed)) onChange(parsed);
        }}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        className={adminInput}
      />
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
      {hint ? <Hint>{hint}</Hint> : null}
    </label>
  );
}
