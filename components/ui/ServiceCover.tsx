import Image from "next/image";
import { toneGlow, type ServiceTone } from "@/components/ui/service-surfaces";
import { cn } from "@/lib/utils";
import type { ServiceCover as Cover } from "@/types";

/**
 * Shades that keep white text readable on any photo, even a white one: dark behind the title
 * (top left), dark behind the tags (bottom), and the middle right left clear for the picture.
 */
const textShade = [
  "linear-gradient(90deg, rgba(2,12,19,0.72) 0%, rgba(2,12,19,0.5) 40%, rgba(2,12,19,0) 78%)",
  "linear-gradient(0deg, rgba(2,12,19,0.65) 0%, rgba(2,12,19,0) 42%)",
  "linear-gradient(180deg, rgba(2,12,19,0.62) 0%, rgba(2,12,19,0.5) 20%, rgba(2,12,19,0) 55%)",
].join(", ");

/** Without text the photo stays almost untouched. */
const plainShade = "linear-gradient(0deg, rgba(2,12,19,0.4) 0%, rgba(2,12,19,0) 40%)";

/**
 * The photo design of a service card: a full-bleed picture that drifts slowly, the shades above
 * and a glow in the service's colour, so it still belongs with the cards that have no photo.
 * Place it first inside a `relative overflow-hidden` box that is a hover `group`.
 */
export function ServiceCover({
  cover,
  tone,
  sizes,
  withText = false,
}: {
  cover: Cover;
  tone: ServiceTone;
  sizes: string;
  /** The card's title and tags sit directly on the photo. */
  withText?: boolean;
}) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="cover-drift absolute inset-0">
        <Image
          src={cover.src}
          alt=""
          fill
          quality={90}
          sizes={sizes}
          style={{ objectPosition: `${cover.focus.x}% ${cover.focus.y}%` }}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
        />
      </div>
      <div
        className={cn("absolute inset-0", !withText && "opacity-60")}
        style={{ backgroundImage: toneGlow(tone) }}
      />
      <div
        className="absolute inset-0"
        style={{ backgroundImage: withText ? textShade : plainShade }}
      />
    </div>
  );
}
