import type {
  AboutContent,
  ContactInput,
  HomepageContent,
  HowWeWorkContent,
  Post,
  PrefooterContent,
  Project,
  ServiceRecord,
  ShowcasesContent,
  UploadedImage,
} from "@/types";
import { apiRequest } from "./client";

/** Project reads give up after this long, so a hung backend falls back instead of stalling pages. */
const PROJECT_TIMEOUT_MS = 8_000;
const HOMEPAGE_TIMEOUT_MS = 8_000;
const SERVICES_TIMEOUT_MS = 8_000;
const HOW_WE_WORK_TIMEOUT_MS = 8_000;
const ABOUT_TIMEOUT_MS = 8_000;
const PREFOOTER_TIMEOUT_MS = 8_000;
const SHOWCASES_TIMEOUT_MS = 8_000;

export function getHomepage() {
  return apiRequest<HomepageContent>("/homepage", {
    next: { revalidate: 60, tags: ["homepage"] },
    signal: AbortSignal.timeout(HOMEPAGE_TIMEOUT_MS),
  });
}

export function getHowWeWorkPage() {
  return apiRequest<HowWeWorkContent>("/how-we-work", {
    next: { revalidate: 60, tags: ["how-we-work"] },
    signal: AbortSignal.timeout(HOW_WE_WORK_TIMEOUT_MS),
  });
}

export function getAboutPage() {
  return apiRequest<AboutContent>("/about", {
    next: { revalidate: 60, tags: ["about"] },
    signal: AbortSignal.timeout(ABOUT_TIMEOUT_MS),
  });
}

export function getPrefooter() {
  return apiRequest<PrefooterContent>("/prefooter", {
    next: { revalidate: 60, tags: ["prefooter"] },
    signal: AbortSignal.timeout(PREFOOTER_TIMEOUT_MS),
  });
}

export function getShowcases() {
  return apiRequest<ShowcasesContent>("/showcases", {
    next: { revalidate: 60, tags: ["showcases"] },
    signal: AbortSignal.timeout(SHOWCASES_TIMEOUT_MS),
  });
}

export function getServices() {
  return apiRequest<ServiceRecord[]>("/services", {
    next: { revalidate: 60, tags: ["services"] },
    signal: AbortSignal.timeout(SERVICES_TIMEOUT_MS),
  });
}

export function getService(slug: string) {
  return apiRequest<ServiceRecord>(`/services/${slug}`, {
    next: { revalidate: 60, tags: ["services"] },
    signal: AbortSignal.timeout(SERVICES_TIMEOUT_MS),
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
