import { Reveal } from "@/components/ui/Reveal";
import { ReviewCard, type Review } from "@/components/ui/ReviewCard";
import { TextReveal } from "@/components/ui/TextReveal";
import { EASE_FOOTER } from "@/lib/motion";

const reviews: Review[] = [
  {
    quote: (
      <>
        They turned our model&apos;s technical story into <strong>one clear message</strong>.
        Investors and customers <strong>finally hear the same thing</strong>.
      </>
    ),
    name: "Grace Lam",
    role: "Founder & CEO, AI infrastructure startup",
    avatar: ["#3A5E7E", "#9DB4C8"],
  },
  {
    quote: (
      <>
        Clear strategy, sharp visuals and an honest monthly review. It feels like{" "}
        <strong>our own in-house team</strong>.
      </>
    ),
    name: "Daniel Cheung",
    role: "COO, AI Agent platform",
    avatar: ["#2E5A52", "#9DC8BC"],
  },
  {
    quote: (
      <>
        Launch, press and content ran as one plan. Our release{" "}
        <strong>reached the right developers</strong>, not just more people.
      </>
    ),
    name: "Kevin Wong",
    role: "Head of Marketing, SaaS platform",
    avatar: ["#5E4B3A", "#C8B49D"],
  },
  {
    quote: (
      <>
        Our whitepaper finally reads like it was <strong>written for buyers</strong>, not
        engineers. <strong>Sales use it every week</strong>.
      </>
    ),
    name: "Vivian Ho",
    role: "VP Marketing, Hard-tech company",
    avatar: ["#6E3A55", "#C89DB4"],
  },
  {
    quote: (
      <>
        They ran our roadshow across five cities. Stage, booth, content and press,{" "}
        <strong>all on time</strong>.
      </>
    ),
    name: "Li Na",
    role: "Brand Manager, Robotics company",
    avatar: ["#3A3E7E", "#A59DC8"],
  },
  {
    quote: (
      <>
        As a one-person company, I got <strong>a whole brand team without hiring one</strong>.
        Fast, calm and honest.
      </>
    ),
    name: "Marcus Tsang",
    role: "Independent AI developer",
    avatar: ["#4A4A4A", "#BDBDBD"],
  },
];

const leftColumn = reviews.filter((_, index) => index % 2 === 0);
const rightColumn = reviews.filter((_, index) => index % 2 === 1);

const eyebrowClass =
  "text-[12px] font-medium uppercase leading-none tracking-[0.2em] text-white";
const headingClass =
  "text-center font-normal leading-none tracking-[-0.02em] text-white whitespace-nowrap";
const headingSegments = [
  { text: "Hear it from" },
  { text: "", break: true },
  { text: "our clients.", accent: true },
];

/** Card entrance: rises 150px and fades in, like the rest of the site's scroll reveals. */
function CardReveal({ review, index = 0 }: { review: Review; index?: number }) {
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
export function ReviewsSection() {
  return (
    <section id="reviews" aria-label="Client reviews" className="relative isolate">
      <div className="mx-auto w-[calc(100%-2rem)] rounded-[24px] bg-[linear-gradient(180deg,#020c13_31%,#1b4d7d_133%)] sm:w-[97%]">
        {/* Wide screens: pinned heading between two scrolling columns. */}
        <div className="hidden items-start justify-center gap-12 px-8 pt-[140px] pb-[200px] xl:flex 2xl:gap-[72px]">
          <div className="flex w-full max-w-[396px] flex-col pt-[200px]">
            <div className="sticky top-[250px] flex flex-col gap-12">
              {leftColumn.map((review) => (
                <CardReveal key={review.name} review={review} index={reviews.indexOf(review)} />
              ))}
            </div>
          </div>

          <div className="sticky top-[250px] h-[156px] w-[302px] shrink-0">
            <Reveal offset={-40} className="absolute top-0 left-1/2 -translate-x-1/2">
              <p className={eyebrowClass}>Client reviews</p>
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
            {rightColumn.map((review) => (
              <CardReveal key={review.name} review={review} index={reviews.indexOf(review)} />
            ))}
          </div>
        </div>

        {/* Smaller screens: heading on top, then the cards in one column. */}
        <div className="flex flex-col items-center gap-6 px-4 pt-12 pb-[100px] sm:px-8 sm:pt-[140px] sm:pb-[120px] xl:hidden">
          <div className="flex flex-col items-center gap-3 pb-6">
            <Reveal offset={-40}>
              <p className={eyebrowClass}>Client reviews</p>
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
            {reviews.map((review) => (
              <CardReveal key={review.name} review={review} index={reviews.indexOf(review)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
