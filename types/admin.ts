import type { ContactMessage, HomepageContent, MessageStatus, ProjectContent } from "./content";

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

export type AdminStats = {
  messages: { total: number; new: number; read: number; archived: number };
  projects: { total: number; featured: number };
  recentMessages: ContactMessage[];
  recentProjects: ProjectRecord[];
};
