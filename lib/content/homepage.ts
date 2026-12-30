import type { HomepageContent, HomepageReview, ProjectMedia } from "../../types";
import type { ImageCrop } from "../image-crop";

/** Limits shared by the admin form validation and the API schema. */
export const homepageLimits = {
  heroEyebrow: 80,
  heading: 160,
  accent: 160,
  paragraph: 800,
  buttonLabel: 60,
  buttonHref: 300,
  marqueePerRow: 20,
  videoEyebrow: 80,
  videoUrl: 500,
  reviewQuote: 600,
  reviewName: 80,
  reviewRole: 120,
  reviews: 24,
  eyebrow: 60,
  /** The reviews heading sits between two columns of cards, so its lines must stay short. */
  reviewsHeading: 14,
  tags: 12,
  tag: 40,
  cardTitle: 60,
  points: 8,
  point: 200,
  alt: 300,
  mediaUrl: 500,
} as const;

const galleryPath = "/images/hero/gallery";

const heroRowOneNames = [
  "perfume",
  "conference",
  "tablet",
  "model-launch",
  "serum",
  "sneaker",
  "monitor",
  "keynote",
  "camera",
  "arch",
];

const heroRowTwoNames = [
  "laptop",
  "keynote",
  "monitor",
  "book-ring",
  "red-book",
  "tech-fest",
  "dashboard",
  "conference",
  "bottle",
  "stationery",
];

function galleryRow(names: string[]): ProjectMedia[] {
  return names.map((name) => ({ src: `${galleryPath}/${name}.jpg`, alt: "" }));
}

export const defaultHomepageContent: HomepageContent = {
  hero: {
    eyebrow: "Sci-tech brand growth partner",
    heading: "Co-creating brand value",
    accent: "for long-term growth.",
    paragraph:
      "We help AI, large-model, Agent, SaaS and hard-tech teams turn complex technology into a brand people understand, trust and choose.",
    buttonLabel: "Book a free consultation",
    buttonHref: "/contact",
    gallery: {
      rowOne: galleryRow(heroRowOneNames),
      rowTwo: galleryRow(heroRowTwoNames),
    },
  },
  video: {
    eyebrow: "Selected work",
    heading: "Sci-tech brands we helped",
    accent: "explain, launch and grow.",
    videoUrl: "https://qiniu.icreatorevent.com/3MG/icreator%20video3.mp4",
    cover: { src: "/images/hero/showreel-cover.jpg", alt: "iCreator showreel" },
    paragraph:
      "iCreator is a strategic growth partner for technology and innovation companies. Starting from the company's stage of growth, market opportunity and key audiences, we help clients translate complex technology, products and commercial value into a clear and credible brand positioning, core narrative and content system.",
  },
  services: {
    eyebrow: "Services",
    heading: "Everything your brand needs,",
    accent: "under one roof.",
    paragraph:
      "Five service areas plus custom growth co-creation. Start with one, or combine them into one plan.",
  },
  partners: {
    heading: "Built for sci-tech teams",
    accent: "at every stage of growth.",
    tags: ["AI", "Large models", "AI Agents", "SaaS", "Hard tech", "One-person AI companies"],
    buttonLabel: "Book a free consultation",
    buttonHref: "/contact",
  },
  why: {
    eyebrow: "Why iCreator",
    heading: "Great technology deserves",
    accent: "a story people trust.",
    problemsTitle: "What usually gets in the way",
    problems: [
      "The product has real value, but the story, audiences and key messages are not aligned.",
      "Launches, fundraising and releases pile up, with no ongoing plan or content in reserve.",
      "PR, events, content and design sit with different vendors, so the message drifts.",
      "When a project ends, little of it becomes reusable brand equity.",
      "The team is small and is not ready to build a full marketing department.",
    ],
    resultsTitle: "What changes",
    results: [
      "One positioning, one set of key messages and one external story.",
      "Content and communication built around your key business moments.",
      "One cross-functional team, with far fewer repeated briefings.",
      "Staged delivery and reviews that turn the work into reusable brand assets.",
    ],
  },
  blog: {
    eyebrow: "Blog",
    heading: "Latest from",
    accent: "Creative Notes.",
    paragraph: "Regular insights on animation, brand visuals and B2B video marketing.",
    buttonLabel: "View All Articles",
  },
  consult: {
    eyebrow: "Book a consult",
    heading: "Tell us what",
    accent: "you're building.",
    paragraph:
      "Share your goals, timing and budget range. A project lead replies within one working day.",
    buttonLabel: "Book a call",
  },
  reviews: {
    eyebrow: "Client reviews",
    heading: "Hear it from",
    accent: "our clients.",
    items: [
      {
        quote: "They're very cooperative and deliver on time.",
        rating: 5,
        name: "Shang CC.",
        role: "Senior Lead of AI Content Creation, Lenovo",
      },
      {
        quote:
          "We love it! Our manager couldn't stop praising it, saying it's exactly the video he pictured!",
        rating: 5,
        name: "Product video",
        role: "Client",
      },
      {
        quote:
          "Lots of people said the video looks awesome. The house modeling is gorgeous, way nicer than we expected.",
        rating: 5,
        name: "3D property film",
        role: "Client",
      },
      {
        quote:
          "Your team is fantastic, thanks so much for all your hard work! We had 8 videos in total, and this one got started last. You got it done on time, the video is well-rounded and polished, and our manager is really happy with it.",
        rating: 5,
        name: "Video series",
        role: "Client",
      },
      {
        quote:
          "It was drizzling at the event, but many parents brought their kids to see the light sculpture. The kids absolutely loved it!",
        rating: 5,
        name: "Light sculpture event",
        role: "Client",
      },
      {
        quote:
          "Final version approved. We all think it turned out really well. You're super professional and have great taste.",
        rating: 5,
        name: "Creative project",
        role: "Client",
      },
      {
        quote:
          "Our business team thinks the video is great, better than work from our past partners. They loved it!!",
        rating: 5,
        name: "Brand video",
        role: "Client",
      },
      {
        quote:
          "They turned our model's technical story into one clear message. Investors and customers finally hear the same thing.",
        rating: 5,
        name: "Grace Lam",
        role: "Founder & CEO, AI infrastructure startup",
      },
    ],
  },
};

/**
 * Splits the video paragraph for its two-column layout: the first sentence is the large lead
 * (the words after its first "for" take the accent style), and the rest is supporting copy.
 */
export function splitVideoParagraph(paragraph: string) {
  const text = paragraph.trim();
  const [, first = text, rest = ""] = text.match(/^([\s\S]+?(?:[.!?]\s|[。！？]))\s*([\s\S]+)$/) ?? [];
  const [, lead = first, accent = ""] = first.match(/^([\s\S]+? for |[\s\S]+的)([\s\S]+)$/) ?? [];
  return { lead, accent, rest };
}

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asText(value: unknown, fallback: string) {
  return typeof value === "string" ? value : fallback;
}

function asCrop(value: unknown): ImageCrop | undefined {
  if (!isRecord(value)) return undefined;

  const { m00, m11, m02, m12 } = value;
  if (
    typeof m00 !== "number" ||
    typeof m11 !== "number" ||
    typeof m02 !== "number" ||
    typeof m12 !== "number"
  ) {
    return undefined;
  }

  return { m00, m11, m02, m12 };
}

function cloneMedia(media: ProjectMedia): ProjectMedia {
  const crop = asCrop(media.crop);
  return { src: media.src, alt: media.alt, ...(crop ? { crop: { ...crop } } : {}) };
}

function asMedia(value: unknown): ProjectMedia | null {
  if (!isRecord(value)) return null;

  const src = typeof value.src === "string" ? value.src.trim() : "";
  if (!src) return null;

  const alt = asText(value.alt, "");
  const crop = asCrop(value.crop);
  return { src, alt, ...(crop ? { crop } : {}) };
}

function asMediaFallback(value: unknown, fallback: ProjectMedia): ProjectMedia {
  return asMedia(value) ?? cloneMedia(fallback);
}

function asMediaList(value: unknown, fallback: ProjectMedia[]): ProjectMedia[] {
  if (!Array.isArray(value)) return fallback.map(cloneMedia);

  return value
    .map(asMedia)
    .filter((item): item is ProjectMedia => item !== null);
}

function asRating(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return 5;
  return Math.min(5, Math.max(1, Math.round(value)));
}

function cloneReview(review: HomepageReview): HomepageReview {
  return {
    quote: review.quote,
    rating: review.rating,
    name: review.name,
    role: review.role,
    ...(review.image ? { image: cloneMedia(review.image) } : {}),
  };
}

function asReview(value: UnknownRecord, fallback: HomepageReview): HomepageReview {
  const image = asMedia(value.image);
  return {
    quote: asText(value.quote, fallback.quote),
    rating: asRating(value.rating),
    name: asText(value.name, fallback.name),
    role: asText(value.role, fallback.role),
    ...(image ? { image } : {}),
  };
}

function asReviewList(value: unknown, fallback: HomepageReview[]): HomepageReview[] {
  if (!Array.isArray(value)) return fallback.map(cloneReview);

  return value.filter(isRecord).map((item, index) => asReview(item, fallback[index] ?? fallback[0] ?? {
    quote: "",
    rating: 5,
    name: "",
    role: "",
  }));
}

function asTextList(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) return [...fallback];
  return value.filter((item): item is string => typeof item === "string" && item.trim() !== "");
}

/**
 * Fills missing or malformed homepage fields from the defaults, while keeping explicit empty
 * strings and arrays (so an editor can intentionally clear a field or remove all images).
 */
export function normalizeHomepageContent(value: unknown): HomepageContent {
  const defaults = defaultHomepageContent;
  const root = isRecord(value) ? value : {};
  const hero = isRecord(root.hero) ? root.hero : {};
  const gallery = isRecord(hero.gallery) ? hero.gallery : {};
  const video = isRecord(root.video) ? root.video : {};
  const services = isRecord(root.services) ? root.services : {};
  const partners = isRecord(root.partners) ? root.partners : {};
  const reviews = isRecord(root.reviews) ? root.reviews : {};
  const why = isRecord(root.why) ? root.why : {};
  const blog = isRecord(root.blog) ? root.blog : {};
  const consult = isRecord(root.consult) ? root.consult : {};

  return {
    hero: {
      eyebrow: asText(hero.eyebrow, defaults.hero.eyebrow),
      heading: asText(hero.heading, defaults.hero.heading),
      accent: asText(hero.accent, defaults.hero.accent),
      paragraph: asText(hero.paragraph, defaults.hero.paragraph),
      buttonLabel: asText(hero.buttonLabel, defaults.hero.buttonLabel),
      buttonHref: asText(hero.buttonHref, defaults.hero.buttonHref),
      gallery: {
        rowOne: asMediaList(gallery.rowOne, defaults.hero.gallery.rowOne),
        rowTwo: asMediaList(gallery.rowTwo, defaults.hero.gallery.rowTwo),
      },
    },
    video: {
      eyebrow: asText(video.eyebrow, defaults.video.eyebrow),
      heading: asText(video.heading, defaults.video.heading),
      accent: asText(video.accent, defaults.video.accent),
      videoUrl: asText(video.videoUrl, defaults.video.videoUrl),
      cover: asMediaFallback(video.cover, defaults.video.cover),
      paragraph: asText(video.paragraph, defaults.video.paragraph),
    },
    services: {
      eyebrow: asText(services.eyebrow, defaults.services.eyebrow),
      heading: asText(services.heading, defaults.services.heading),
      accent: asText(services.accent, defaults.services.accent),
      paragraph: asText(services.paragraph, defaults.services.paragraph),
    },
    partners: {
      heading: asText(partners.heading, defaults.partners.heading),
      accent: asText(partners.accent, defaults.partners.accent),
      tags: asTextList(partners.tags, defaults.partners.tags),
      buttonLabel: asText(partners.buttonLabel, defaults.partners.buttonLabel),
      buttonHref: asText(partners.buttonHref, defaults.partners.buttonHref),
    },
    reviews: {
      eyebrow: asText(reviews.eyebrow, defaults.reviews.eyebrow),
      heading: asText(reviews.heading, defaults.reviews.heading),
      accent: asText(reviews.accent, defaults.reviews.accent),
      items: asReviewList(reviews.items, defaults.reviews.items),
    },
    why: {
      eyebrow: asText(why.eyebrow, defaults.why.eyebrow),
      heading: asText(why.heading, defaults.why.heading),
      accent: asText(why.accent, defaults.why.accent),
      problemsTitle: asText(why.problemsTitle, defaults.why.problemsTitle),
      problems: asTextList(why.problems, defaults.why.problems),
      resultsTitle: asText(why.resultsTitle, defaults.why.resultsTitle),
      results: asTextList(why.results, defaults.why.results),
    },
    blog: {
      eyebrow: asText(blog.eyebrow, defaults.blog.eyebrow),
      heading: asText(blog.heading, defaults.blog.heading),
      accent: asText(blog.accent, defaults.blog.accent),
      paragraph: asText(blog.paragraph, defaults.blog.paragraph),
      buttonLabel: asText(blog.buttonLabel, defaults.blog.buttonLabel),
    },
    consult: {
      eyebrow: asText(consult.eyebrow, defaults.consult.eyebrow),
      heading: asText(consult.heading, defaults.consult.heading),
      accent: asText(consult.accent, defaults.consult.accent),
      paragraph: asText(consult.paragraph, defaults.consult.paragraph),
      buttonLabel: asText(consult.buttonLabel, defaults.consult.buttonLabel),
    },
  };
}
