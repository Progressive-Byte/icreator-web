import type {
  AboutContent,
  BlogPageContent,
  ClientLogosContent,
  ContactMessage,
  ContactPageContent,
  HomepageContent,
  HowWeWorkContent,
  MessageStatus,
  Post,
  PostStatus,
  PrefooterContent,
  ImageFocus,
  ServiceCardStyle,
  ServicesPageContent,
  ShowcasesContent,
  TranslationEntry,
  ProjectContent,
  ServiceDetailContent,
  ServiceRecent,
  ServiceTone,
  VideosPageContent,
} from "./content";

export type AdminUser = {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "editor";
  lastLoginAt?: string;
};

export type AdminLoginResponse = {
  token: string;
  user: AdminUser;
};

/** A project as the admin API stores it. `content` is partial for records made before it existed. */
export type ProjectRecord = {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  coverImage?: string;
  content?: Partial<ProjectContent>;
  featured: boolean;
  order: number;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
};

export type ProjectInput = {
  title: string;
  slug?: string;
  summary: string;
  featured?: boolean;
  order?: number;
  publishedAt?: string;
  content: ProjectContent;
};

export type BlogPageRecord = {
  content: BlogPageContent;
  updatedAt: string | null;
};

export type VideosPageRecord = {
  content: VideosPageContent;
  updatedAt: string | null;
};

/** An article as the admin sees it, drafts and unfinished languages included. */
export type PostRecord = Post & { title: string; status: PostStatus };

export type PostInput = {
  slug?: string;
  coverImage: string;
  /** Left out, the article keeps the setting it has. New articles show the cover. */
  showCover?: boolean;
  status: PostStatus;
  publishedAt: string;
  versions: Post["versions"];
};

export type AdminMessageFilters = {
  status?: MessageStatus | "all";
  q?: string;
  page?: number;
  pageSize?: number;
};

export type AdminProjectFilters = {
  q?: string;
  page?: number;
  pageSize?: number;
};

export type HomepageRecord = {
  content: HomepageContent;
  updatedAt: string | null;
};

export type HomepageInput = HomepageContent;

export type HowWeWorkRecord = {
  content: HowWeWorkContent;
  updatedAt: string | null;
};

export type HowWeWorkInput = HowWeWorkContent;

export type AboutRecord = {
  content: AboutContent;
  updatedAt: string | null;
};

export type AboutInput = AboutContent;

export type ContactPageRecord = {
  content: ContactPageContent;
  updatedAt: string | null;
};

export type ContactPageInput = ContactPageContent;

export type ClientLogosRecord = {
  content: ClientLogosContent;
  updatedAt: string | null;
};

export type ClientLogosInput = ClientLogosContent;

export type PrefooterRecord = {
  content: PrefooterContent;
  updatedAt: string | null;
};

export type PrefooterInput = PrefooterContent;

export type ShowcasesRecord = {
  content: ShowcasesContent;
  updatedAt: string | null;
};

export type ShowcasesInput = ShowcasesContent;

export type ServicesPageRecord = {
  content: ServicesPageContent;
  updatedAt: string | null;
};

export type ServicesPageInput = ServicesPageContent;

export type AdminServiceFilters = {
  q?: string;
  page?: number;
  pageSize?: number;
};

export type ServiceInput = {
  slug?: string;
  order?: number;
  title: string;
  shortTitle: string;
  exploreLabel: string;
  description: string;
  art: string;
  cardStyle?: ServiceCardStyle;
  cardImage?: string;
  cardFocus?: ImageFocus;
  shortDescription?: string;
  onHomepage?: boolean;
  homepageLink?: string;
  pageLink?: string;
  tone: ServiceTone;
  chips: string[];
  recent: ServiceRecent;
  content: ServiceDetailContent;
};

export type AdminStats = {
  messages: { total: number; new: number; read: number; archived: number };
  projects: { total: number; featured: number };
  recentMessages: ContactMessage[];
  recentProjects: ProjectRecord[];
};

export type TranslationsRecord = {
  entries: TranslationEntry[];
  updatedAt: string | null;
};
