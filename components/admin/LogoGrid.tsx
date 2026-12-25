"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CountHeader } from "@/components/admin/editor/ListCard";
import { FieldError } from "@/components/admin/editor/field-errors";
import { AddButton, Hint } from "@/components/admin/project-form/fields";
import { acceptedImageTypes, prepareImage } from "@/components/admin/project-form/prepare-image";
import { uploadAdminImages } from "@/lib/api/admin";
import { logoLimits } from "@/lib/content/client-logos";
import type { ClientLogo } from "@/types";

type LogoGridProps = {
  logos: ClientLogo[];
  onChange: (logos: ClientLogo[]) => void;
  onUploadingChange: (busy: boolean) => void;
  onError: (message: string) => void;
};

/** Partner logos as small tiles: add several at once, name them, remove them. */
export function LogoGrid({ logos, onChange, onUploadingChange, onError }: LogoGridProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const latest = useRef(logos);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    latest.current = logos;
  }, [logos]);

  async function add(list: FileList | null) {
    const files = Array.from(list ?? []).slice(0, logoLimits.logos - logos.length);
    if (fileRef.current) fileRef.current.value = "";
    if (files.length === 0) return;

    setUploadError(null);
    setUploading(true);
    onUploadingChange(true);
    try {
      // One request each: together they could exceed the host's request size limit.
      for (const file of files) {
        const [image] = await uploadAdminImages([await prepareImage(file)], { keepEdges: true });
        if (!image) continue;
        const aspect = image.width > 0 && image.height > 0 ? image.width / image.height : 1;
        // New logos go first, right under the button, so they are easy to find and name.
        latest.current = [{ name: "", src: image.url, aspect }, ...latest.current];
        onChange(latest.current);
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

  function remove(index: number) {
    const name = logos[index].name.trim() || "this logo";
    if (window.confirm(`Remove ${name}?`)) onChange(logos.filter((_, i) => i !== index));
  }

  return (
    <div className="flex flex-col gap-3">
      <CountHeader label="Partner logos" count={logos.length} max={logoLimits.logos} />
      <Hint>Best as a PNG or WebP with a transparent background, cropped close to the logo.</Hint>
      <AddButton
        label={uploading ? "Uploading…" : "Add logos"}
        disabled={uploading || logos.length >= logoLimits.logos}
        onClick={() => fileRef.current?.click()}
      />
      {uploadError ? <FieldError>{uploadError}</FieldError> : null}
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {logos.map((logo, index) => (
          <li
            key={index}
            className="overflow-hidden rounded-lg border border-white/[0.12] bg-white/[0.04] focus-within:border-accent"
          >
            <div className="relative flex h-20 items-center justify-center bg-white px-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo.src}
                alt=""
                loading="lazy"
                className="max-h-11 max-w-full object-contain"
              />
              <button
                type="button"
                onClick={() => remove(index)}
                aria-label={`Remove ${logo.name || `logo ${index + 1}`}`}
                title="Remove"
                className="absolute top-1.5 right-1.5 rounded-full bg-navy/80 p-1 text-white transition-colors hover:bg-[#c62f3f]"
              >
                <X size={12} strokeWidth={2.25} />
              </button>
            </div>
            <input
              value={logo.name}
              onChange={(event) =>
                onChange(
                  logos.map((row, i) => (i === index ? { ...row, name: event.target.value } : row)),
                )
              }
              maxLength={logoLimits.name}
              placeholder="Company name"
              aria-label={`Name of logo ${index + 1}`}
              className="h-9 w-full bg-transparent px-3 text-[13px] text-white placeholder:text-white/40 focus:outline-none"
            />
          </li>
        ))}
      </ul>
      <input
        ref={fileRef}
        type="file"
        multiple
        accept={acceptedImageTypes.join(",")}
        className="hidden"
        aria-label="Add partner logos"
        onChange={(event) => void add(event.target.files)}
      />
    </div>
  );
}
