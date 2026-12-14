import type { ContactMessage, MessageStatus } from "./content";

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

export type ProjectRecord = {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  tech: string[];
  coverImage?: string;
  images: string[];
  liveUrl?: string;
  repoUrl?: string;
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
  description?: string;
  tech?: string[];
  coverImage?: string;
  images?: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  order?: number;
  publishedAt?: string;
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

export type AdminStats = {
  messages: { total: number; new: number; read: number; archived: number };
  projects: { total: number; featured: number };
  recentMessages: ContactMessage[];
  recentProjects: ProjectRecord[];
};
