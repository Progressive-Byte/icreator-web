"use client";

import { PictureDesign, photoSketch } from "@/components/admin/editor/PictureDesign";
import { SelectField } from "@/components/admin/project-form/fields";
import { ContentImageField } from "@/components/admin/service-form/fields";
import { serviceSurfaces } from "@/components/ui/service-surfaces";
import { serviceTones } from "@/types/content";
import type { ServiceCardStyle, ServiceTone } from "@/types";
import type { ServiceFormState } from "./model";

const toneOptions = serviceTones.map((tone) => ({
  value: tone,
  label: tone.charAt(0).toUpperCase() + tone.slice(1),
}));

type CardDesignProps = {
  form: ServiceFormState;
  onChange: (fields: Partial<ServiceFormState>) => void;
  onUploadingChange: (busy: boolean) => void;
  onError: (message: string) => void;
};

/** Chooses how the service's card looks everywhere on the site. */
export function CardDesign({ form, onChange, ...uploads }: CardDesignProps) {
  return (
    <div className="flex flex-col gap-6">
      <PictureDesign
        value={{ cardStyle: form.cardStyle, photo: form.cardImage, focus: form.cardFocus }}
        onChange={({ cardStyle, photo, focus }) =>
          onChange({
            ...(cardStyle ? { cardStyle } : {}),
            ...(photo !== undefined ? { cardImage: photo } : {}),
            ...(focus ? { cardFocus: focus } : {}),
          })
        }
        options={{
          art: {
            title: "Color with floating image",
            text: "A transparent picture floats on the right.",
            sketch: <DesignSketch style="art" tone={form.tone} />,
          },
          cover: {
            title: "Full photo",
            text: "A photo fills the card. The text stays on top.",
            sketch: <DesignSketch style="cover" tone={form.tone} />,
          },
        }}
        photoHint="A wide photo without text on it, at least 2000 px wide. It is darkened behind the title and tags so they stay readable."
        photoPreviewClassName="aspect-[33/23] w-full sm:w-56"
        {...uploads}
      >
        <ContentImageField
          label="Floating image"
          src={form.art.src}
          onChange={(media) => onChange({ art: { src: media.src, alt: "" } })}
          required
          keepEdges
          previewClassName="aspect-square w-32 bg-[#05070C]"
          hint="A square PNG or WebP with a transparent background. About 1000 × 1000 px."
          {...uploads}
        />
      </PictureDesign>

      <SelectField
        label="Color"
        required
        value={form.tone}
        options={toneOptions}
        onChange={(value) => onChange({ tone: value as ServiceTone })}
        hint={
          form.cardStyle === "art"
            ? "The color behind the floating image."
            : "A soft glow in the corner of the photo."
        }
      />
    </div>
  );
}

/** A tiny drawing of each design. */
function DesignSketch({ style, tone }: { style: ServiceCardStyle; tone: ServiceTone }) {
  return (
    <span
      aria-hidden
      className="relative block h-24 overflow-hidden rounded-lg bg-[#05070C]"
      style={
        style === "art"
          ? { backgroundImage: serviceSurfaces[tone] }
          : {
              backgroundImage: `linear-gradient(90deg, rgba(2,12,19,0.75), rgba(2,12,19,0) 80%), ${photoSketch}`,
            }
      }
    >
      <span className="absolute top-3 left-3 h-2 w-16 rounded-full bg-white" />
      <span className="absolute top-7 left-3 h-2 w-10 rounded-full bg-white/80" />
      {style === "art" ? (
        <span className="absolute top-1/2 right-5 size-12 -translate-y-1/2 rotate-12 rounded-xl border border-white/50 bg-white/25" />
      ) : null}
      <span className="absolute right-3 bottom-2.5 flex gap-1">
        <span className="h-2.5 w-7 rounded-full border border-white/80" />
        <span className="h-2.5 w-7 rounded-full border border-white/80" />
      </span>
    </span>
  );
}
