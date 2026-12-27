"use client";

import { Check } from "lucide-react";
import { useId, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { useChineseMode } from "@/components/admin/editor/chinese";
import { Hint, ImageField } from "@/components/admin/project-form/fields";
import { isSiteImage } from "@/lib/image-crop";
import { cn } from "@/lib/utils";
import type { ImageFocus, ServiceCardStyle } from "@/types";

type DesignOption = { title: string; text: string; sketch: ReactNode };

type PictureDesignValue = { cardStyle: ServiceCardStyle; photo: string; focus: ImageFocus };

/**
 * The choice between a transparent picture on a colored card and a photo that fills it, with the
 * photo's upload and focal point. `children` are the fields of the transparent design.
 */
export function PictureDesign({
  label = "Card design",
  value,
  onChange,
  options,
  photoLabel = "Card photo",
  photoHint,
  photoPreviewClassName,
  onUploadingChange,
  onError,
  children,
}: {
  label?: string;
  value: PictureDesignValue;
  onChange: (fields: Partial<PictureDesignValue>) => void;
  options: Record<ServiceCardStyle, DesignOption>;
  photoLabel?: string;
  photoHint: string;
  photoPreviewClassName: string;
  onUploadingChange: (busy: boolean) => void;
  onError: (message: string) => void;
  children: ReactNode;
}) {
  const name = useId();
  // Whatever the design: the description of the transparent picture is the only text.
  if (useChineseMode()) return children;

  return (
    <>
      <fieldset>
        <legend className="mb-2 text-[13px] font-medium text-mist">{label}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {(["art", "cover"] as const).map((style) => {
            const { title, text, sketch } = options[style];
            const checked = value.cardStyle === style;
            return (
              <label
                key={style}
                className={cn(
                  "relative flex cursor-pointer flex-col gap-3 rounded-xl border p-3 transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent",
                  checked
                    ? "border-accent bg-accent/10"
                    : "border-white/[0.12] hover:border-white/30",
                )}
              >
                <input
                  type="radio"
                  name={name}
                  checked={checked}
                  onChange={() => onChange({ cardStyle: style })}
                  className="sr-only"
                />
                {sketch}
                <span>
                  <span className="flex items-center gap-1.5 text-[14px] font-medium text-white">
                    {title}
                    {checked ? (
                      <Check aria-hidden size={14} strokeWidth={2.5} className="text-accent" />
                    ) : null}
                  </span>
                  <span className="mt-0.5 block text-[12px] leading-[1.45] text-white/60">
                    {text}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {value.cardStyle === "art" ? (
        children
      ) : (
        <>
          <ImageField
            label={photoLabel}
            value={{ src: value.photo, alt: "" }}
            onChange={(media) => onChange({ photo: media.src, focus: { x: 50, y: 50 } })}
            required
            showAlt={false}
            previewClassName={photoPreviewClassName}
            hint={photoHint}
            onUploadingChange={onUploadingChange}
            onError={onError}
          />
          {isSiteImage(value.photo) ? (
            <FocusPicker
              src={value.photo}
              value={value.focus}
              onChange={(focus) => onChange({ focus })}
            />
          ) : null}
        </>
      )}
    </>
  );
}

/** A small landscape, standing in for any photo in the design sketches. */
export const photoSketch =
  "radial-gradient(circle at 78% 30%, #ffe9c4 0 9%, transparent 10%), linear-gradient(170deg, transparent 58%, #35566b 59%), linear-gradient(195deg, transparent 48%, #5d8197 49%), linear-gradient(#8fb8cf, #dfeaf0)";

const clamp = (value: number) => Math.min(100, Math.max(0, Math.round(value)));

const arrows: Record<string, [number, number]> = {
  ArrowLeft: [-5, 0],
  ArrowRight: [5, 0],
  ArrowUp: [0, -5],
  ArrowDown: [0, 5],
};

/** The same photo is cropped wide on the homepage and tall on the service page. */
function FocusPicker({
  src,
  value,
  onChange,
}: {
  src: string;
  value: ImageFocus;
  onChange: (value: ImageFocus) => void;
}) {
  function pick(event: MouseEvent<HTMLButtonElement>) {
    if (event.detail === 0) return; // Pressed with the keyboard, so there is no position.
    const box = event.currentTarget.getBoundingClientRect();
    onChange({
      x: clamp(((event.clientX - box.left) / box.width) * 100),
      y: clamp(((event.clientY - box.top) / box.height) * 100),
    });
  }

  function nudge(event: KeyboardEvent) {
    const step = arrows[event.key];
    if (!step) return;
    event.preventDefault();
    onChange({ x: clamp(value.x + step[0]), y: clamp(value.y + step[1]) });
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="text-[13px] font-medium text-mist">Most important part of the photo</span>
      <button
        type="button"
        onClick={pick}
        onKeyDown={nudge}
        aria-label={`Most important part of the photo: ${value.x}% from the left, ${value.y}% from the top. Use the arrow keys to move it.`}
        className="relative w-fit max-w-full cursor-crosshair self-start overflow-hidden rounded-lg border border-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" draggable={false} className="block max-h-64 max-w-full" />
        <span
          aria-hidden
          style={{ left: `${value.x}%`, top: `${value.y}%` }}
          className="pointer-events-none absolute size-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-accent/50 shadow-[0_0_0_2px_rgba(2,12,19,0.6)]"
        />
      </button>
      <Hint>Click it. It stays in view where the card is cropped wide, tall or small.</Hint>
    </div>
  );
}
