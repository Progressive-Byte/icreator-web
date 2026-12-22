import Image from "next/image";
import type { PrefooterContent } from "@/types";

/**
 * The mask that sits on the seam between a page and the footer, centred and
 * overlapping both. Rendered once by the site layout so every page gets it.
 */
export function FooterMask({ content }: { content: PrefooterContent }) {
  return (
    <>
      {/* Below lg the mask rises above the footer, so leave it room on every page. */}
      <div aria-hidden className="h-24 bg-white sm:h-28 lg:hidden" />
      <div aria-hidden className="pointer-events-none relative z-20 h-0">
        <div className="absolute bottom-[-96px] left-1/2 -translate-x-1/2 lg:bottom-[-256px]">
          <Image
            src={content.logo.src}
            alt={content.logo.alt}
            width={247}
            height={266}
            style={{ opacity: content.opacity }}
            className="block h-auto w-[150px] sm:w-[190px] lg:w-[246.5px]"
          />
        </div>
      </div>
    </>
  );
}
