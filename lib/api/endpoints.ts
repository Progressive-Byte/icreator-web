import type {
  AboutContent,
  BlogPageContent,
  ClientLogosContent,
  ContactInput,
  ContactPageContent,
  HomepageContent,
  HowWeWorkContent,
  Post,
  PostSummary,
  PrefooterContent,
  Project,
  ServiceRecord,
  ServicesPageContent,
  ShowcasesContent,
  TranslationEntry,
  UploadedImage,
  VideosPageContent,
} from "@/types";
import type { ChineseLocale } from "@/lib/i18n/config";
import { apiRequest } from "./client";

/** Project reads give up after this long, so a hung backend falls back instead of stalling pages. */
const PROJECT_TIMEOUT_MS = 8_000;
const HOMEPAGE_TIMEOUT_MS = 8_000;
const SERVICES_TIMEOUT_MS = 8_000;
const HOW_WE_WORK_TIMEOUT_MS = 8_000;
const ABOUT_TIMEOUT_MS = 8_000;
const CLIENT_LOGOS_TIMEOUT_MS = 8_000;
const CONTACT_PAGE_TIMEOUT_MS = 8_000;
const PREFOOTER_TIMEOUT_MS = 8_000;
const SHOWCASES_TIMEOUT_MS = 8_000;
const TRANSLATIONS_TIMEOUT_MS = 8_000;
const BLOG_TIMEOUT_MS = 8_000;
const VIDEOS_TIMEOUT_MS = 8_000;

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

export function getContactPage() {
  return apiRequest<ContactPageContent>("/contact-page", {
    next: { revalidate: 60, tags: ["contact-page"] },
    signal: AbortSignal.timeout(CONTACT_PAGE_TIMEOUT_MS),
  });
}

export function getClientLogosPage() {
  return apiRequest<ClientLogosContent>("/client-logos", {
    next: { revalidate: 60, tags: ["client-logos"] },
    signal: AbortSignal.timeout(CLIENT_LOGOS_TIMEOUT_MS),
  });
}

export function getPrefooter() {
  return apiRequest<PrefooterContent>("/prefooter", {
    next: { revalidate: 60, tags: ["prefooter"] },
    signal: AbortSignal.timeout(PREFOOTER_TIMEOUT_MS),
  });
}

export function getTranslations(locale: ChineseLocale) {
  return apiRequest<TranslationEntry[]>(`/translations?locale=${locale}`, {
    next: { revalidate: 60, tags: ["translations"] },
    signal: AbortSignal.timeout(TRANSLATIONS_TIMEOUT_MS),
  });
}

export function getShowcases() {
  return apiRequest<ShowcasesContent>("/showcases", {
    next: { revalidate: 60, tags: ["showcases"] },
    signal: AbortSignal.timeout(SHOWCASES_TIMEOUT_MS),
  });
}

export function getBlogPage() {
  return apiRequest<BlogPageContent>("/blog-page", {
    next: { revalidate: 60, tags: ["blog-page"] },
    signal: AbortSignal.timeout(BLOG_TIMEOUT_MS),
  });
}

export function getVideosPage() {
  return apiRequest<VideosPageContent>("/videos-page", {
    next: { revalidate: 60, tags: ["videos-page"] },
    signal: AbortSignal.timeout(VIDEOS_TIMEOUT_MS),
  });
}

export function getServicesPage() {
  return apiRequest<ServicesPageContent>("/services-page", {
    next: { revalidate: 60, tags: ["services-page"] },
    signal: AbortSignal.timeout(SERVICES_TIMEOUT_MS),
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
    next: { revalidate: 60, tags: ["projects"] },
    signal: AbortSignal.timeout(PROJECT_TIMEOUT_MS),
  });
}

export function getProject(slug: string) {
  return apiRequest<Project>(`/projects/${slug}`, {
    next: { revalidate: 60, tags: ["projects"] },
    signal: AbortSignal.timeout(PROJECT_TIMEOUT_MS),
  });
}

export function getPosts() {
  return apiRequest<PostSummary[]>("/posts", {
    next: { revalidate: 60, tags: ["posts"] },
    signal: AbortSignal.timeout(BLOG_TIMEOUT_MS),
  });
}

export function getPost(slug: string) {
  return apiRequest<Post>(`/posts/${encodeURIComponent(slug)}`, {
    next: { revalidate: 60, tags: ["posts"] },
    signal: AbortSignal.timeout(BLOG_TIMEOUT_MS),
  });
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
