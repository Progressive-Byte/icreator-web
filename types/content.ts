import type { ImageCrop } from "../lib/image-crop";
import type { Locale } from "../lib/i18n/config";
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
  /** Id of a sector filter. */
  sectorKey: string;
  /** Id of a case type filter in the API; lib/data replaces it with the name to show. */
  caseType: string;
  /** The case type's id once `caseType` holds its name. */
  caseTypeId?: string;
  /** Ids of the category filters. */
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
  "_id" | "slug" | "order" | "featured" | "publishedAt" | "title" | "summary" | "caseTypeId"
>;

export type HomepageReview = {
  quote: string;
  rating: number;
  name: string;
  role: string;
  image?: ProjectMedia;
};

export type ClientLogo = {
  name: string;
  src: string;
  /** Width / height of the artwork, so every logo can be drawn at a similar visual size. */
  aspect: number;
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
  /** The text above the service cards; the cards come from the managed services. */
  services: {
    eyebrow: string;
    heading: string;
    accent: string;
    paragraph: string;
  };
  partners: {
    heading: string;
    accent: string;
    tags: string[];
    buttonLabel: string;
    buttonHref: string;
  };
  reviews: {
    eyebrow: string;
    heading: string;
    accent: string;
    items: HomepageReview[];
  };
  why: {
    eyebrow: string;
    heading: string;
    accent: string;
    problemsTitle: string;
    problems: string[];
    resultsTitle: string;
    results: string[];
  };
  /** The text around the newest articles; hidden while nothing is published. */
  blog: {
    eyebrow: string;
    heading: string;
    accent: string;
    paragraph: string;
    buttonLabel: string;
  };
  consult: {
    eyebrow: string;
    heading: string;
    accent: string;
    paragraph: string;
    buttonLabel: string;
  };
};

/** Everything on /contact except the offices, which belong to AboutContent. */
export type ContactPageContent = {
  hero: { eyebrow: string; heading: string; accent: string; paragraph: string };
  form: {
    heading: string;
    /** "What is this about?" choices; the first one is preselected. */
    topics: string[];
    timeframes: string[];
    buttonLabel: string;
  };
  /** The card beside the form, also on the landing pages. Empty details are hidden. */
  direct: {
    name: string;
    role: string;
    photo: ProjectMedia;
    note: string;
    email: string;
    phones: { label: string; number: string }[];
    whatsapp: string;
    whatsappQr: ProjectMedia;
    wechatId: string;
    wechatQr: ProjectMedia;
    hours: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    accent: string;
    paragraph: string;
    items: { question: string; answer: string }[];
  };
};

/** The moving partner logos on the homepage and the About page. */
export type ClientLogosContent = { logos: ClientLogo[] };

/** Everything on /services except the services themselves. */
export type ServicesPageContent = {
  hero: {
    heading: string;
    accent: string;
    paragraph: string;
    /** Leads to the situations section; empty hides it. */
    linkLabel: string;
    leftArt: ProjectMedia;
    rightArt: ProjectMedia;
  };
  situations: { eyebrow: string; heading: string; accent: string; items: Situation[] };
  ways: {
    eyebrow: string;
    heading: string;
    accent: string;
    paragraph: string;
    items: { title: string; description: string; note: string; highlight: boolean }[];
    linkLabel: string;
    linkHref: string;
  };
  quote: { lead: string; highlight: string; name: string; role: string };
  faq: { eyebrow: string; heading: string; accent: string; paragraph: string; items: FaqEntry[] };
};

/** One choice of a Showcases filter. Projects and services store the id, so the label can change. */
export type ProjectFilterOption = { id: string; label: string };

export type ProjectFilters = {
  /** Not "categories": that name marks ids on projects, which are never translated. */
  workCategories: ProjectFilterOption[];
  sectors: ProjectFilterOption[];
  caseTypes: ProjectFilterOption[];
};

/** Hero text and project filters of the Showcases page (/work). */
export type ShowcasesContent = {
  eyebrow: string;
  heading: string;
  /** Second heading line, in blue italic. May be empty. */
  accent: string;
  paragraph: string;
  /** The short facts under the text, e.g. "5+1" service areas. An empty list hides the row. */
  stats: Array<{ value: string; label: string }>;
  filters: ProjectFilters;
};

export type FooterLink = { label: string; href: string };

export type FooterOffice = {
  city: string;
  /** Line breaks are kept. */
  address: string;
};

export type FooterContent = {
  heading: string;
  accent: string;
  paragraph: string;
  buttonLabel: string;
  buttonHref: string;
  /** Contact details; empty ones are hidden. Also shown beside the "Book a consult" form. */
  email: string;
  phones: string[];
  whatsapp: string;
  wechatId: string;
  offices: FooterOffice[];
  companyLinks: FooterLink[];
  socialLinks: FooterLink[];
  /** Follows the © and the current year. */
  copyright: string;
};

/** The emblem on the seam above the footer, the wide logo below it, and the footer itself. */
export type PrefooterContent = {
  logo: ProjectMedia;
  /** Visibility of the emblem, 0 to 1. */
  opacity: number;
  wordmark: ProjectMedia;
  footer: FooterContent;
};

export type AboutStatContent = {
  value: string;
  label: string;
};

/**
 * A card picture with two designs, like the service cards: "art" shows `image` (transparent) on the
 * card's own background, "cover" fills the card with `photo`. The unused picture is kept.
 */
export type CardPicture = {
  cardStyle: ServiceCardStyle;
  image: ProjectMedia;
  photo: string;
  focus: ImageFocus;
};

export type AboutTeamMemberContent = CardPicture & {
  role: string;
  tag: string;
  bio: string;
  /** Behind the transparent portrait. */
  color: string;
};

export type AboutBeliefContent = CardPicture & { title: string; description: string };

export type AboutOfficeContent = {
  city: string;
  address: string;
  phone: string;
  image: ProjectMedia;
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
  beliefs: { eyebrow: string; heading: string; accent: string; items: AboutBeliefContent[] };
  /** The cards come from the services themselves. */
  serviceAreas: { eyebrow: string; heading: string; accent: string; copy: string };
  team: {
    eyebrow: string;
    heading: string;
    accent: string;
    copy: string;
    members: AboutTeamMemberContent[];
  };
  /** Also shown on the Contact page. */
  offices: {
    eyebrow: string;
    heading: string;
    accent: string;
    copy: string;
    items: AboutOfficeContent[];
  };
  /** The logos are shared with the homepage; see ClientLogosContent. */
  partners: { heading: string; accent: string; buttonLabel: string; buttonHref: string };
};

export const serviceTones = ["blue", "magenta", "green", "violet", "orange", "gold"] as const;

export type ServiceTone = (typeof serviceTones)[number];

export type ServiceRecent = {
  project: string;
  company: string;
  thumb: string;
  thumbCrop?: ImageCrop;
};

/** "art": tone colours with a floating object. "cover": a photo fills the card behind the text. */
export type ServiceCardStyle = "art" | "cover";

/** The point of a photo that stays in view when it is cropped, in percent from the top left. */
export type ImageFocus = { x: number; y: number };

export type ServiceCover = { src: string; focus: ImageFocus };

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
  /** Set when the card uses the photo design. */
  cover?: ServiceCover;
  tone: ServiceTone;
  chips: string[];
  recent: ServiceRecent;
  /** One line for the small cards on About. */
  shortDescription: string;
  onHomepage: boolean;
  /** Where the homepage card leads. */
  homepageLink: string;
  /** Where every other link to the service leads: its own page, or the one that replaces it. */
  href: string;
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
  /** The label and heading fall back to "What's included / What you get at the end." */
  included: { eyebrow?: string; title?: [string, string]; copy: string; items: string[] };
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
  cardStyle?: ServiceCardStyle;
  /** The photo of the "cover" design. Kept while the other design is in use. */
  cardImage?: string;
  cardFocus?: ImageFocus;
  shortDescription?: string;
  onHomepage?: boolean;
  homepageLink?: string;
  /** The page to open instead of the service's own one. Empty: its own page. */
  pageLink?: string;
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

export type PostHeadingBlock = { type: "heading"; text: string };
/** Paragraphs are separated by an empty line. */
export type PostTextBlock = { type: "text"; text: string };
/** How wide a picture in an article is shown. "original" is the size of the file itself. */
export type PostImageSize = "small" | "medium" | "full" | "original";
/** The width and height of the file may be missing for pictures added with a link. */
export type PostImageBlock = {
  type: "image";
  src: string;
  alt: string;
  width?: number;
  height?: number;
  /** Missing means "full". */
  size?: PostImageSize;
};
export type PostBlock = PostHeadingBlock | PostTextBlock | PostImageBlock;

/** An article as written in one language. */
export type PostVersion = { title: string; excerpt: string; blocks: PostBlock[] };

type PostBase = {
  _id: string;
  slug: string;
  coverImage: string;
  /** Whether the cover is also shown at the top of the article. The Blog page always shows it. */
  showCover: boolean;
  publishedAt: string;
  updatedAt: string;
};

/** An article with everything needed to read it, in the languages it was written in. */
export type Post = PostBase & { versions: Partial<Record<Locale, PostVersion>> };

/** An article in a list: only the languages that are finished, without the text. */
export type PostSummary = PostBase & {
  versions: Partial<Record<Locale, Pick<PostVersion, "title" | "excerpt">>>;
};

/** The text around the articles on /blog. */
export type BlogPageContent = {
  hero: {
    heading: string;
    /** Second heading line, in blue. May be empty. */
    accent: string;
    paragraph: string;
    /** Empty hides the link. */
    linkLabel: string;
    linkHref: string;
  };
  /** The large text above the cards. The accent is grey. */
  intro: { heading: string; accent: string };
};

export type VideoItem = {
  title: string;
  /** Picture of the card. */
  thumb: string;
  /** A YouTube or Vimeo link, or a video file. */
  videoUrl: string;
};

export type VideoCategory = { title: string; text: string; videos: VideoItem[] };

/** Everything on /videos. Categories without videos are not shown. */
export type VideosPageContent = {
  hero: {
    heading: string;
    /** Second heading line, in blue. May be empty. */
    accent: string;
    paragraph: string;
  };
  /** Not called "categories": the translations skip that name (see lib/i18n/translate.ts). */
  groups: VideoCategory[];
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

/** A Chinese text changed in the admin, found by its English original. */
export type TranslationEntry = {
  source: string;
  text: string;
  /** The Chinese of an older version of the English. Visitors see the English until it is checked. */
  review?: boolean;
};
