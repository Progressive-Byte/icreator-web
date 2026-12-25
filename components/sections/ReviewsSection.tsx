import { getT } from "@/lib/i18n/server";
import { Reveal } from "@/components/ui/Reveal";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { TextReveal } from "@/components/ui/TextReveal";
import { EASE_FOOTER } from "@/lib/motion";
import type { HomepageContent, HomepageReview } from "@/types";
import { twoLine } from "./shared/primitives";

const eyebrowClass =
  "text-[12px] font-medium uppercase leading-none tracking-[0.2em] text-white";
const headingClass =
  "text-center font-normal leading-none tracking-[-0.02em] text-white whitespace-nowrap";

/** Card entrance: rises 150px and fades in, like the rest of the site's scroll reveals. */
function CardReveal({ review, index = 0 }: { review: HomepageReview; index?: number }) {
  return (
    <Reveal offset={150} amount={0.3} ease={EASE_FOOTER}>
      <ReviewCard review={review} index={index} />
    </Reveal>
  );
}

/**
 * Client reviews. On wide screens the heading stays pinned in the middle of the viewport while
 * two columns of cards scroll past on either side; smaller screens stack heading and cards.
 */
export async function ReviewsSection({ content }: { content: HomepageContent["reviews"] }) {
  const t = await getT();
  const headingSegments = twoLine(content.heading, content.accent);
  const indexed = content.items.map((review, index) => ({ review, index }));
  const leftColumn = indexed.filter(({ index }) => index % 2 === 0);
  const rightColumn = indexed.filter(({ index }) => index % 2 === 1);

  return (
    <section id="reviews" aria-label={t("Client reviews")} className="relative isolate">
      <div className="mx-auto w-shell rounded-[24px] bg-hero-sweep">
        {/* Wide screens: pinned heading between two scrolling columns. */}
        <div className="hidden items-start justify-center gap-12 px-8 pt-[140px] pb-[200px] xl:flex 2xl:gap-[72px]">
          <div className="flex w-full max-w-[396px] flex-col pt-[200px]">
            <div className="sticky top-[250px] flex flex-col gap-12">
              {leftColumn.map(({ review, index }) => (
                <CardReveal key={index} review={review} index={index} />
              ))}
            </div>
          </div>

          <div className="sticky top-[250px] h-[156px] w-[302px] shrink-0">
            <Reveal offset={-40} className="absolute top-0 left-1/2 -translate-x-1/2">
              <p className={eyebrowClass}>{content.eyebrow}</p>
            </Reveal>
            <TextReveal
              as="h2"
              delay={1}
              stagger={0.012}
              segments={headingSegments}
              accentClassName="italic text-[#01a2ff]"
              className={`absolute bottom-0 left-1/2 -translate-x-1/2 text-[64px] ${headingClass}`}
            />
          </div>

          <div className="sticky top-[300px] flex w-full max-w-[396px] flex-col gap-12 pt-[200px]">
            {rightColumn.map(({ review, index }) => (
              <CardReveal key={index} review={review} index={index} />
            ))}
          </div>
        </div>

        {/* Smaller screens: heading on top, then the cards in one column. */}
        <div className="flex flex-col items-center gap-6 px-4 pt-12 pb-[100px] sm:px-8 sm:pt-[140px] sm:pb-[120px] xl:hidden">
          <div className="flex flex-col items-center gap-3 pb-6">
            <Reveal offset={-40}>
              <p className={eyebrowClass}>{content.eyebrow}</p>
            </Reveal>
            <TextReveal
              as="h2"
              stagger={0.012}
              segments={headingSegments}
              accentClassName="italic text-[#01a2ff]"
              className={`text-[28px] sm:text-[48px] ${headingClass}`}
            />
          </div>

          <div className="flex w-full max-w-[560px] flex-col gap-6 sm:gap-8">
            {indexed.map(({ review, index }) => (
              <CardReveal key={index} review={review} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
