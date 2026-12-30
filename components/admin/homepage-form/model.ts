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

const trimList = (items: string[]) => items.map((item) => item.trim()).filter(Boolean);

function trimAll<T extends Record<string, string>>(fields: T): T {
  return Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, value.trim()]),
  ) as T;
}

/** Builds fresh form state from a stored record (or the defaults when none exists yet). */
export function fromRecord(record?: HomepageRecord | null): HomepageContent {
  const content = normalizeHomepageContent(record?.content);

  return {
    ...content,
    reviews: {
      ...content.reviews,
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
    services: trimAll(state.services),
    partners: {
      heading: state.partners.heading.trim(),
      accent: state.partners.accent.trim(),
      tags: state.partners.tags,
      buttonLabel: state.partners.buttonLabel.trim(),
      buttonHref: state.partners.buttonHref.trim(),
    },
    why: {
      eyebrow: state.why.eyebrow.trim(),
      heading: state.why.heading.trim(),
      accent: state.why.accent.trim(),
      problemsTitle: state.why.problemsTitle.trim(),
      problems: trimList(state.why.problems),
      resultsTitle: state.why.resultsTitle.trim(),
      results: trimList(state.why.results),
    },
    blog: trimAll(state.blog),
    consult: trimAll(state.consult),
    reviews: {
      eyebrow: state.reviews.eyebrow.trim(),
      heading: state.reviews.heading.trim(),
      accent: state.reviews.accent.trim(),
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

  const { services, partners, reviews, why, blog, consult } = state;

  if (!services.eyebrow.trim()) return "Add the small label of the services section.";
  if (!services.heading.trim()) return "Add the heading of the services section.";

  if (!partners.heading.trim()) return "Add the heading of the partners section.";
  if (partners.tags.some((tag) => tag.length > homepageLimits.tag)) {
    return `Keep each partner tag under ${homepageLimits.tag} characters.`;
  }
  if (!partners.buttonLabel.trim()) return "Add the button text of the partners section.";
  if (!linkPattern.test(partners.buttonHref.trim())) {
    return "The partners button needs a page like /contact or a full web address.";
  }

  if (!why.eyebrow.trim()) return "Add the small label of the Why us section.";
  if (!why.heading.trim()) return "Add the heading of the Why us section.";
  if (!why.problemsTitle.trim() || !why.resultsTitle.trim()) return "Add a title to both Why us cards.";
  if (trimList(why.problems).length === 0 || trimList(why.results).length === 0) {
    return "Add at least one point to both Why us cards.";
  }
  if ([...why.problems, ...why.results].some((point) => point.trim().length > homepageLimits.point)) {
    return `Keep each Why us point under ${homepageLimits.point} characters.`;
  }

  if (!blog.eyebrow.trim()) return "Add the small label of the blog section.";
  if (!blog.heading.trim()) return "Add the heading of the blog section.";
  if (!blog.buttonLabel.trim()) return "Add the button text of the blog section.";

  if (!consult.eyebrow.trim()) return "Add the small label of the contact form section.";
  if (!consult.heading.trim()) return "Add the heading of the contact form section.";
  if (!consult.paragraph.trim()) return "Add the text of the contact form section.";
  if (!consult.buttonLabel.trim()) return "Add the button text of the contact form section.";

  if (!reviews.eyebrow.trim()) return "Add the small label of the reviews section.";
  if (!reviews.heading.trim()) return "Add the heading of the reviews section.";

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
