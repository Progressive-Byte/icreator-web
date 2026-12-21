import type { ContactInput, HomepageContent, Post, Project, UploadedImage } from "@/types";
import { apiRequest } from "./client";

/** Project reads give up after this long, so a hung backend falls back instead of stalling pages. */
const PROJECT_TIMEOUT_MS = 8_000;
const HOMEPAGE_TIMEOUT_MS = 8_000;

export function getHomepage() {
  return apiRequest<HomepageContent>("/homepage", {
    next: { revalidate: 60, tags: ["homepage"] },
    signal: AbortSignal.timeout(HOMEPAGE_TIMEOUT_MS),
  });
}

export function getProjects(options: { featured?: boolean; limit?: number } = {}) {
  const params = new URLSearchParams();
  if (options.featured) {
    params.set("featured", "true");
  }
  if (options.limit) {
    params.set("limit", String(options.limit));
  }
  const query = params.toString();
  return apiRequest<Project[]>(`/projects${query ? `?${query}` : ""}`, {
    next: { revalidate: 60 },
    signal: AbortSignal.timeout(PROJECT_TIMEOUT_MS),
  });
}

export function getProject(slug: string) {
  return apiRequest<Project>(`/projects/${slug}`, {
    next: { revalidate: 60 },
    signal: AbortSignal.timeout(PROJECT_TIMEOUT_MS),
  });
}

export function getPosts(limit?: number) {
  const query = limit ? `?limit=${limit}` : "";
  return apiRequest<Post[]>(`/posts${query}`);
}

export function getPost(slug: string) {
  return apiRequest<Post>(`/posts/${slug}`);
}

export function sendContactMessage(input: ContactInput) {
  return apiRequest<{ id: string }>("/contact", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function uploadImages(files: File[], adminKey: string) {
  const formData = new FormData();

  for (const file of files) {
    formData.append("files", file);
  }

  return apiRequest<UploadedImage[]>("/uploads", {
    method: "POST",
    body: formData,
    headers: { "x-admin-key": adminKey },
  });
}

export function deleteUpload(publicId: string, adminKey: string) {
  return apiRequest<{ result: string }>(`/uploads?publicId=${encodeURIComponent(publicId)}`, {
    method: "DELETE",
    headers: { "x-admin-key": adminKey },
  });
}
