import { getT } from "@/lib/i18n/server";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro, twoLine } from "@/components/sections/shared/primitives";
import { cn } from "@/lib/utils";

export type MomentItem = {
  image: string;
  number: string;
  title: string;
  /** Figma image crop inside the card's image box (percentages); omitted = object-cover. */
  crop?: Pick<CSSProperties, "left" | "top" | "width" | "height">;
};

type LandingMomentsProps = {
  items: MomentItem[];
  /** Italic second line colour of the heading. */
  accentClassName: string;
  /** Image box ratio: 312 × 372 (page 1) or 312 × 560 (page 2). */
  imageClassName: string;
  /** Card width per row as flex basis classes. */
  cardClassName: string;
  titleClassName?: string;
  className?: string;
};

/** "When to call us": section heading over image cards with a number and a title. */
export async function LandingMoments({
  items,
  accentClassName,
  imageClassName,
  cardClassName,
  titleClassName,
  className,
}: LandingMomentsProps) {
  const t = await getT();
  return (
    <section aria-label={t("When to call us")} className={cn("bg-white", className)}>
      <div className="mx-auto flex w-full max-w-[1392px] flex-col items-center gap-12 px-5 sm:px-8 lg:gap-16 xl:px-12">
        <SectionIntro
          eyebrow={t("When to call us")}
          title={twoLine(
            t("Looking for a creative partner"),
            t("who understands your brand"),
          )}
          align="center"
          accentClassName={accentClassName}
        />

        <ul className="flex w-full max-w-[1296px] flex-wrap justify-center gap-x-4 gap-y-4">
          {items.map((item, index) => (
            <li key={`${item.number}-${item.title}`} className={cn("min-w-0", cardClassName)}>
              <Reveal offset={50} delay={0.06 * (index % 4)} amount={0.2} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-[#f3f6f9] transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_18px_36px_-20px_rgba(3,13,20,0.35)] motion-reduce:transition-none">
                  <div className={cn("relative w-full overflow-hidden", imageClassName)}>
                    <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none">
                      {item.crop ? (
                        <span className="absolute block max-w-none" style={item.crop}>
                          <Image
                            src={item.image}
                            alt={t(item.title)}
                            fill
                            sizes="(min-width: 1280px) 312px, (min-width: 480px) 46vw, 92vw"
                            className="object-fill"
                          />
                        </span>
                      ) : (
                        <Image
                          src={item.image}
                          alt={t(item.title)}
                          fill
                          sizes="(min-width: 1280px) 312px, (min-width: 480px) 46vw, 92vw"
                          className="object-cover"
                        />
                      )}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col items-center justify-center gap-[10px] px-4 pt-6 pb-7 text-center sm:px-6">
                    <p className="text-[14px] font-medium leading-[1.45] text-[#0071d6]">{item.number}</p>
                    <h3
                      className={cn(
                        "text-[20px] font-normal leading-[1.2] tracking-[-0.01em] text-navy sm:text-[24px]",
                        titleClassName,
                      )}
                    >
                      {t(item.title)}
                    </h3>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
