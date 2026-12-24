import type { ImageCrop } from "../lib/image-crop";
export type PostStatus = "draft" | "published";

export type MessageStatus = "new" | "read" | "archived";

export type UserRole = "admin" | "editor";

export type ProjectMedia = {
  src: string;
  alt: string;
  crop?: ImageCrop;
};

/** An image in a project's gallery. Its real size is stored so the page keeps its shape uncropped. */
export type ProjectGalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Two consecutive "half" images share a row; everything else fills the width. */
  span: "full" | "half";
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
  /** Service labels shown on top of the cover on work cards. */
  imageTags: string[];

  heroTags: string[];
  /** The page body: images stacked in order, with no gaps. */
  gallery: ProjectGalleryImage[];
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
    /** Shown under the video; empty hides it. */
    paragraph: string;
  };
  reviews: {
    items: HomepageReview[];
  };
};

/** Hero text of the Showcases page (/work). */
export type ShowcasesContent = {
  eyebrow: string;
  heading: string;
  /** Second heading line, in blue italic. May be empty. */
  accent: string;
  paragraph: string;
};

export type PrefooterContent = {
  logo: ProjectMedia;
  opacity: number;
};

export type AboutStatContent = {
  value: string;
  label: string;
};

export type AboutTeamMemberContent = {
  role: string;
  tag: string;
  bio: string;
  image: ProjectMedia;
  color: string;
};

export type AboutContent = {
  hero: {
    eyebrow: string;
    heading: string;
    accent: string;
    paragraph: string;
    image: ProjectMedia;
  };
  whoWeAre: {
    eyebrow: string;
    heading: string;
    accent: string;
    paragraphs: string[];
    image: ProjectMedia;
    stats: AboutStatContent[];
  };
  team: {
    eyebrow: string;
    heading: string;
    accent: string;
    copy: string;
    members: AboutTeamMemberContent[];
  };
};

export const serviceTones = ["blue", "magenta", "green", "violet", "orange", "gold"] as const;

export type ServiceTone = (typeof serviceTones)[number];

export type ServiceRecent = {
  project: string;
  company: string;
  thumb: string;
  thumbCrop?: ImageCrop;
};

export type ServiceEntry = {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  exploreLabel: string;
  description: string;
  image: string;
  /** Glass 3D object (1024², transparent PNG). */
  art: string;
  /** Picture that replaces the whole card on /services; empty uses the built-in design. */
  cardImage?: string;
  tone: ServiceTone;
  chips: string[];
  recent: ServiceRecent;
};

export type Situation = {
  title: string;
  description: string;
  suggest: string[];
};

export type WorkModel = {
  index: string;
  title: string;
  description: string;
  note: string;
  core?: boolean;
};

export type FaqEntry = {
  question: string;
  answer: string;
};

/** A point/card inside a service detail page; `image` is optional. */
export type DetailPoint = {
  title: string;
  description: string;
  image?: string;
  crop?: ImageCrop;
};

export type DetailFaq = { question: string; answer: string };

type ColumnCards = {
  kind: "types";
  eyebrow: string;
  title: [string, string];
  stats: { value: string; label: string }[];
  items: DetailPoint[];
};

export type ServiceFeature =
  | {
      kind: "moments";
      eyebrow: string;
      title: [string, string];
      items: (DetailPoint & { image: string; crop?: ImageCrop })[];
    }
  | {
      kind: "channels";
      eyebrow: string;
      title: [string, string];
      groups: { title: string; caption: string; tags: string[]; image?: string }[];
      stats: { value: string; label: string }[];
    }
  | ColumnCards
  | {
      kind: "system";
      eyebrow: string;
      title: [string, string];
    }
  | {
      kind: "situations";
      eyebrow: string;
      title: [string, string];
      copy: string;
      items: {
        title: string;
        description: string;
        includes: string[];
        badge?: string;
        featured?: boolean;
      }[];
    };

export type ServiceCase = {
  company: string;
  title: string;
  tags: string[];
  result: string;
  image: string;
  crop?: ImageCrop;
  alt: string;
};

export type ServiceDetail = {
  /** Matches the service slug. */
  id: string;
  /** Category used to pull matching cases from the projects API. */
  workCategory: string;
  pill: string;
  hero: {
    title: [string, string];
    copy: string;
    primary: string;
    secondary: string;
    facts: [{ value: string; label: string }, { value: string; label: string }];
    /** Optional larger art (event art is drawn at 450px in Figma). */
    artSize?: number;
  };
  why: { statement: string; muted: string; points: DetailPoint[]; maxWidth?: number };
  included: { copy: string; items: string[] };
  feature: ServiceFeature;
  process: { title: [string, string]; pill: string; steps: DetailPoint[] };
  selectedWork: {
    title: [string, string];
    linkLabel: string;
    limit?: number;
    cases?: ServiceCase[];
  };
  testimonial: { lead: string; highlight: string; name: string; role: string };
  faqs: DetailFaq[];
  pairs: { note: string; items: { id: string; description: string }[] };
  consult: {
    title: [string, string];
    copy: string;
    service: string;
    button: string;
    introWidth: number;
    gap: number;
  };
};

export type ServiceDetailContent = Omit<ServiceDetail, "id">;

export type ServiceRecord = {
  _id: string;
  slug: string;
  order: number;
  title: string;
  shortTitle: string;
  exploreLabel: string;
  description: string;
  art: string;
  /** Picture that replaces the whole card on /services; empty uses the built-in design. */
  cardImage?: string;
  tone: ServiceTone;
  chips: string[];
  recent: ServiceRecent;
  content: ServiceDetailContent;
  createdAt: string;
  updatedAt: string;
};

export type HowWeWorkPlanContent = {
  name: string;
  price: string;
  priceNote: string;
  description: string;
  includes: string[];
  cta: string;
  core?: boolean;
  badge?: string;
};

export type HowWeWorkAllianceSideContent = {
  title: string;
  caption: string;
  image: ProjectMedia;
  tags: string[];
};

export type HowWeWorkStatContent = {
  value: string;
  label: string;
};

export type HowWeWorkStepContent = {
  title: string;
  description: string;
};

export type HowWeWorkResponsePointContent = {
  label?: string;
  title: string;
  description: string;
  image?: ProjectMedia;
};

export type HowWeWorkFaqContent = {
  question: string;
  answer: string;
};

export type HowWeWorkContent = {
  hero: {
    heading: string;
    accent: string;
    copy: string;
    linkLabel: string;
    linkHref: string;
  };
  plans: {
    navLabel: string;
    eyebrow: string;
    heading: string;
    accent: string;
    copy: string;
    items: HowWeWorkPlanContent[];
  };
  alliance: {
    navLabel: string;
    eyebrow: string;
    heading: string;
    accent: string;
    sides: HowWeWorkAllianceSideContent[];
    stats: HowWeWorkStatContent[];
  };
  process: {
    navLabel: string;
    eyebrow: string;
    heading: string;
    accent: string;
    pill: string;
    steps: HowWeWorkStepContent[];
  };
  growCare: {
    navLabel: string;
    eyebrow: string;
    heading: string;
    accent: string;
    stats: HowWeWorkStatContent[];
    image: ProjectMedia;
    steps: HowWeWorkStepContent[];
  };
  response: {
    navLabel: string;
    statement: string;
    muted: string;
    points: HowWeWorkResponsePointContent[];
  };
  languages: {
    navLabel: string;
    heading: string;
    accent: string;
    image: ProjectMedia;
    items: string[];
    ctaLabel: string;
    ctaHref: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    accent: string;
    copy: string;
    items: HowWeWorkFaqContent[];
  };
  consult: {
    heading: string;
    accent: string;
    copy: string;
    service: string;
    button: string;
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
