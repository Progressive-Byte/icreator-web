export type PostStatus = "draft" | "published";

export type MessageStatus = "new" | "read" | "archived";

export type UserRole = "admin" | "editor";

export type Project = {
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
