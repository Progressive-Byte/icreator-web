import Image from "next/image";
import type { CSSProperties } from "react";
import type { ImageCrop } from "@/lib/image-crop";
import { cn } from "@/lib/utils";

type FigmaImageProps = {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Figma crop transform (STRETCH / crop fill). When omitted the image is object-cover. */
  crop?: ImageCrop;
  /** Use object-fill for uncropped STRETCH fills. */
  stretch?: boolean;
};

export function cropStyle(crop: ImageCrop): CSSProperties {
  return {
    position: "absolute",
    left: `${((-crop.m02 / crop.m00) * 100).toFixed(3)}%`,
    top: `${((-crop.m12 / crop.m11) * 100).toFixed(3)}%`,
    width: `${((1 / crop.m00) * 100).toFixed(3)}%`,
    height: `${((1 / crop.m11) * 100).toFixed(3)}%`,
    maxWidth: "none",
  };
}

/** Next Image filling its relative parent, matching Figma's image fill / crop transform. */
export function FigmaImage({
  src,
  alt,
  sizes,
  priority,
  className,
  crop,
  stretch,
}: FigmaImageProps) {
  if (crop) {
    return (
      <span className={cn("block", className)} style={cropStyle(crop)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-fill"
        />
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn(stretch ? "object-fill" : "object-cover object-center", className)}
    />
  );
}
