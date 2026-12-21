import type { ImageCrop } from "../lib/image-crop";
export type PostStatus = "draft" | "published";

export type MessageStatus = "new" | "read" | "archived";

export type UserRole = "admin" | "editor";

export type ProjectMedia = {
  src: string;
  alt: string;
  crop?: ImageCrop;
};

export type ProjectFact = {
  label: string;
  value: string;
};

export type ProjectHighlight = {
  value: string;
  caption: string;
};

export type ProjectMetric = {
  title: string;
  caption: string;
};

export type ProjectStory = {
  eyebrow: string;
  title: string;
  description: string;
};

export type ProjectTestimonial = {
  quote: string;
  name: string;
  role: string;
  rating: number;
  avatar: [string, string];
};

export type Project = {
  _id: string;
  slug: string;
  order: number;
  featured: boolean;
  publishedAt: string;

  title: string;
  heroTitle: string;
  heroAccent: string;
  sector: string;
  sectorKey: string;
  caseType: string;
  categories: string[];
  tags: string[];
  resultLine: string;
  summary: string;
  cover: ProjectMedia;
  workLead?: ProjectMedia;

  heroTags: string[];
  facts: ProjectFact[];
  highlights: ProjectHighlight[];

  challenge: ProjectStory;
  idea: {
    eyebrow: string;
    quote: string;
    description: string;
    steps: string[];
  };
  narrative: ProjectStory & { media: ProjectMedia[] };
  launch: ProjectStory & { media: ProjectMedia[] };
  results: ProjectStory & { metrics: ProjectMetric[] };

  testimonial: ProjectTestimonial;
  nextProjectSlug: string;
};

/**
 * The case-study content an editor manages, stored in the project document's `content` field.
 * Everything a work card or case-study page renders, apart from the top-level record fields.
 */
export type ProjectContent = Omit<
  Project,
  "_id" | "slug" | "order" | "featured" | "publishedAt" | "title" | "summary"
>;

export type HomepageReview = {
  quote: string;
  rating: number;
  name: string;
  role: string;
  image?: ProjectMedia;
};

export type HomepageContent = {
  hero: {
    eyebrow: string;
    heading: string;
    accent: string;
    paragraph: string;
    buttonLabel: string;
    buttonHref: string;
    gallery: {
      rowOne: ProjectMedia[];
      rowTwo: ProjectMedia[];
    };
  };
  video: {
    eyebrow: string;
    heading: string;
    accent: string;
    videoUrl: string;
    cover: ProjectMedia;
  };
  reviews: {
    items: HomepageReview[];
  };
};

export type Post = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  tags: string[];
  status: PostStatus;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
};

export type ContactMessage = {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  intent?: string;
  company?: string;
  phone?: string;
  service?: string;
  timeframe?: string;
  status: MessageStatus;
  createdAt: string;
  updatedAt: string;
};

export type ContactInput = {
  intent?: string;
  name: string;
  company?: string;
  email: string;
  phone?: string;
  service?: string;
  timeframe?: string;
  subject?: string;
  message: string;
};

export type UploadedImage = {
  url: string;
  publicId: string;
  width: number;
  height: number;
  format: string;
};

export type User = {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
};
