import {
  homepageLimits,
  normalizeHomepageContent,
} from "@/lib/content/homepage";
import type {
  HomepageContent,
  HomepageInput,
  HomepageRecord,
  HomepageReview,
  ProjectMedia,
} from "@/types";

export const starOptions = [5, 4, 3, 2, 1].map((value) => ({
  value: String(value),
  label: `${value} star${value === 1 ? "" : "s"}`,
}));

export function emptyMedia(): ProjectMedia {
  return { src: "", alt: "" };
}

export function emptyReview(): HomepageReview {
  return {
    quote: "",
    rating: 5,
    name: "",
    role: "",
    image: emptyMedia(),
  };
}

const filled = (...values: string[]) => values.some((value) => value.trim() !== "");

const trimMedia = (item: ProjectMedia): ProjectMedia => ({
  src: item.src.trim(),
  alt: item.alt.trim(),
  ...(item.crop ? { crop: item.crop } : {}),
});

/** Builds fresh form state from a stored record (or the defaults when none exists yet). */
export function fromRecord(record?: HomepageRecord | null): HomepageContent {
  const content = normalizeHomepageContent(record?.content);

  return {
    ...content,
    reviews: {
      items: content.reviews.items.map((review) => ({
        ...review,
        image: review.image ? { ...review.image } : emptyMedia(),
      })),
    },
  };
}

/** Form state to API input: trims text, drops empty image rows and blank reviews. */
export function toInput(state: HomepageContent): HomepageInput {
  return {
    hero: {
      eyebrow: state.hero.eyebrow.trim(),
      heading: state.hero.heading.trim(),
      accent: state.hero.accent.trim(),
      paragraph: state.hero.paragraph.trim(),
      buttonLabel: state.hero.buttonLabel.trim(),
      buttonHref: state.hero.buttonHref.trim(),
      gallery: {
        rowOne: state.hero.gallery.rowOne
          .map(trimMedia)
          .filter((item) => item.src !== ""),
        rowTwo: state.hero.gallery.rowTwo
          .map(trimMedia)
          .filter((item) => item.src !== ""),
      },
    },
    video: {
      eyebrow: state.video.eyebrow.trim(),
      heading: state.video.heading.trim(),
      accent: state.video.accent.trim(),
      videoUrl: state.video.videoUrl.trim(),
      cover: trimMedia(state.video.cover),
      paragraph: state.video.paragraph.trim(),
    },
    reviews: {
      items: state.reviews.items
        .filter((review) =>
          filled(review.quote, review.name, review.role, review.image?.src ?? ""),
        )
        .map((review) => {
          const image = review.image ? trimMedia(review.image) : undefined;
          return {
            quote: review.quote.trim(),
            rating: review.rating,
            name: review.name.trim(),
            role: review.role.trim(),
            ...(image && image.src ? { image } : {}),
          };
        }),
    },
  };
}

const linkPattern = /^(https?:\/\/|\/|#|mailto:|tel:)/i;
const videoPattern = /^(https?:\/\/|\/)/i;
const imagePattern = /^(https?:\/\/|\/)/i;

/** Checks the API would reject anyway, caught before the round trip with friendlier wording. */
export function validate(state: HomepageContent): string | null {
  const hero = state.hero;
  if (!hero.eyebrow.trim()) return "Add the small label above the heading.";
  if (!hero.heading.trim()) return "Add the hero heading.";
  if (!hero.paragraph.trim()) return "Add the hero paragraph.";
  if (!hero.buttonLabel.trim()) return "Add the hero button label.";
  if (!hero.buttonHref.trim()) return "Add the hero button link.";
  if (!linkPattern.test(hero.buttonHref.trim())) {
    return "The hero button link must start with https://, /, #, mailto: or tel:.";
  }

  for (const item of [...hero.gallery.rowOne, ...hero.gallery.rowTwo]) {
    if (item.src.trim() && !imagePattern.test(item.src.trim())) {
      return "Marquee image URLs must start with https:// or /.";
    }
  }

  const video = state.video;
  if (!video.eyebrow.trim()) return "Add the video subheading.";
  if (!video.heading.trim()) return "Add the video heading.";
  if (!video.videoUrl.trim()) return "Add the video link.";
  if (!videoPattern.test(video.videoUrl.trim())) {
    return "The video link must start with https:// or /.";
  }
  if (!video.cover.src.trim()) return "Add a cover image for the video.";
  if (!imagePattern.test(video.cover.src.trim())) {
    return "The video cover URL must start with https:// or /.";
  }

  for (let index = 0; index < state.reviews.items.length; index += 1) {
    const review = state.reviews.items[index];
    const hasContent = filled(review.quote, review.name, review.role, review.image?.src ?? "");
    if (!hasContent) continue;

    if (!review.quote.trim()) return `Add review text for review ${index + 1}.`;
    if (!review.name.trim()) return `Add a client name for review ${index + 1}.`;
    if (!review.role.trim()) return `Add a designation for review ${index + 1}.`;
    if (review.rating < 1 || review.rating > 5) {
      return `Review ${index + 1} needs a rating from ${1} to ${5}.`;
    }
  }

  if (state.reviews.items.length > homepageLimits.reviews) {
    return `Keep reviews to ${homepageLimits.reviews} or fewer.`;
  }

  return null;
}
