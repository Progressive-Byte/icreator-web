import { getT } from "@/lib/i18n/server";
import Image from "next/image";
import type { ProjectGalleryImage } from "@/types";
import { cn } from "@/lib/utils";

/** Pairs consecutive half-width images; a half without a partner fills the width. */
function toRows(images: ProjectGalleryImage[]) {
  const rows: ProjectGalleryImage[][] = [];

  for (let index = 0; index < images.length; index += 1) {
    const image = images[index];
    const next = images[index + 1];

    if (image.span === "half" && next?.span === "half") {
      rows.push([image, next]);
      index += 1;
    } else {
      rows.push([image]);
    }
  }

  return rows;
}

type ProjectGalleryProps = {
  images: ProjectGalleryImage[];
  /** Names images that have no alt text of their own. */
  title: string;
  className?: string;
};

/** The project page body: artwork stacked edge to edge, each image at its own proportions. */
export async function ProjectGallery({ images, title, className }: ProjectGalleryProps) {
  const t = await getT();
  return (
    <div className={cn("flex flex-col", className)}>
      {toRows(images).map((row, rowIndex) => (
        // The 1px overlap hides hairlines where row heights land on fractions of a pixel.
        <div key={row[0].src} className={cn("flex", rowIndex > 0 && "-mt-px")}>
          {row.map((image) => (
            // Growing by aspect ratio gives a pair equal heights without cropping either image.
            // Scaled up because flex items only fill the row when their grow values total at least 1.
            <div
              key={image.src}
              className="min-w-0 basis-0"
              style={{ flexGrow: (100 * image.width) / image.height }}
            >
              <Image
                src={image.src}
                alt={image.alt || t("{title}, image {number}", { title, number: images.indexOf(image) + 1 })}
                width={image.width}
                height={image.height}
                quality={90}
                preload={rowIndex === 0}
                sizes={
                  row.length > 1
                    ? "(min-width: 1440px) 656px, 50vw"
                    : "(min-width: 1440px) 1312px, 100vw"
                }
                className="block h-auto w-full"
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
