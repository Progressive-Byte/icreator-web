import { ApiError } from "@/lib/api/client";
import { clearAdminSession, getAdminToken } from "@/lib/admin/session";
import type { ChineseLocale } from "@/lib/i18n/config";
import type {
  AboutInput,
  AboutRecord,
  ClientLogosInput,
  ClientLogosRecord,
  ContactPageInput,
  ContactPageRecord,
  AdminLoginResponse,
  AdminMessageFilters,
  AdminProjectFilters,
  AdminServiceFilters,
  AdminStats,
  AdminUser,
  BlogPageContent,
  BlogPageRecord,
  ApiResponse,
  ContactMessage,
  HomepageInput,
  HomepageRecord,
  HowWeWorkInput,
  HowWeWorkRecord,
  MessageStatus,
  Paginated,
  PostInput,
  PostRecord,
  PrefooterInput,
  PrefooterRecord,
  ProjectInput,
  ProjectRecord,
  ServiceInput,
  ServiceRecord,
  ServicesPageInput,
  ServicesPageRecord,
  ShowcasesInput,
  ShowcasesRecord,
  TranslationEntry,
  TranslationsRecord,
  UploadedImage,
  VideosPageContent,
  VideosPageRecord,
} from "@/types";
import { getApiUrl } from "./base";


type RequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  signal?: AbortSignal;
};

export async function adminRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers = new Headers();
  const token = getAdminToken();

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  let body: BodyInit | undefined;

  if (options.body instanceof FormData) {
    body = options.body;
  } else if (options.body !== undefined) {
    headers.set("Content-Type", "application/json");
    body = JSON.stringify(options.body);
  }

  let response: Response;

  try {
    response = await fetch(`${getApiUrl()}${path}`, {
      method: options.method ?? "GET",
      headers,
      body,
      signal: options.signal,
      cache: "no-store",
    });
  } catch (error) {
    throw new ApiError(
      error instanceof Error && error.name === "AbortError"
        ? "Request cancelled"
        : "Could not reach the API. Is the server running?",
      0,
    );
  }

  let payload: ApiResponse<T> | null = null;

  try {
    payload = (await response.json()) as ApiResponse<T>;
  } catch {
    payload = null;
  }

  if (response.status === 401) {
    clearAdminSession();

    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("icreator:admin-unauthorized"));
    }
  }

  if (!response.ok) {
    const message =
      payload && payload.success === false
        ? payload.error.message
        : `Request failed with status ${response.status}`;
    const code = payload && payload.success === false ? payload.error.code : "API_ERROR";
    throw new ApiError(message, response.status, code);
  }

  if (!payload) {
    throw new ApiError("The API returned an empty response", 502);
  }

  if (payload.success === false) {
    throw new ApiError(payload.error.message, response.status, payload.error.code);
  }

  return payload.data;
}

function toQuery(params: Record<string, string | number | undefined>) {
  const search = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") {
      search.set(key, String(value));
    }
  }

  const query = search.toString();
  return query ? `?${query}` : "";
}

export function adminLogin(email: string, password: string) {
  return adminRequest<AdminLoginResponse>("/auth/login", {
    method: "POST",
    body: { email, password },
  });
}

export function getAdminSession() {
  return adminRequest<AdminUser>("/auth/me");
}

export function getAdminStats() {
  return adminRequest<AdminStats>("/admin/stats");
}

export function getAdminHomepage() {
  return adminRequest<HomepageRecord>("/admin/homepage");
}

export function updateAdminHomepage(input: HomepageInput) {
  return adminRequest<HomepageRecord>("/admin/homepage", {
    method: "PATCH",
    body: input,
  });
}

export function getAdminHowWeWork() {
  return adminRequest<HowWeWorkRecord>("/admin/how-we-work");
}

export function updateAdminHowWeWork(input: HowWeWorkInput) {
  return adminRequest<HowWeWorkRecord>("/admin/how-we-work", {
    method: "PATCH",
    body: input,
  });
}

export function getAdminAbout() {
  return adminRequest<AboutRecord>("/admin/about");
}

export function updateAdminAbout(input: AboutInput) {
  return adminRequest<AboutRecord>("/admin/about", {
    method: "PATCH",
    body: input,
  });
}

export function getAdminContactPage() {
  return adminRequest<ContactPageRecord>("/admin/contact-page");
}

export function updateAdminContactPage(input: ContactPageInput) {
  return adminRequest<ContactPageRecord>("/admin/contact-page", {
    method: "PATCH",
    body: input,
  });
}

export function getAdminClientLogos() {
  return adminRequest<ClientLogosRecord>("/admin/client-logos");
}

export function updateAdminClientLogos(input: ClientLogosInput) {
  return adminRequest<ClientLogosRecord>("/admin/client-logos", {
    method: "PATCH",
    body: input,
  });
}

export function getAdminShowcases() {
  return adminRequest<ShowcasesRecord>("/admin/showcases");
}

export function updateAdminShowcases(input: ShowcasesInput) {
  return adminRequest<ShowcasesRecord>("/admin/showcases", {
    method: "PATCH",
    body: input,
  });
}

export function getAdminBlogPage() {
  return adminRequest<BlogPageRecord>("/admin/blog-page");
}

export function updateAdminBlogPage(input: BlogPageContent) {
  return adminRequest<BlogPageRecord>("/admin/blog-page", { method: "PATCH", body: input });
}

export function getAdminVideosPage() {
  return adminRequest<VideosPageRecord>("/admin/videos-page");
}

export function updateAdminVideosPage(input: VideosPageContent) {
  return adminRequest<VideosPageRecord>("/admin/videos-page", { method: "PATCH", body: input });
}

export function listAdminPosts(filters: { page?: number; pageSize?: number } = {}) {
  return adminRequest<Paginated<PostRecord>>(`/admin/posts${toQuery(filters)}`);
}

export function getAdminPost(id: string) {
  return adminRequest<PostRecord>(`/admin/posts/${id}`);
}

export function createAdminPost(input: PostInput) {
  return adminRequest<PostRecord>("/admin/posts", { method: "POST", body: input });
}

export function updateAdminPost(id: string, input: PostInput) {
  return adminRequest<PostRecord>(`/admin/posts/${id}`, { method: "PATCH", body: input });
}

export function deleteAdminPost(id: string) {
  return adminRequest<{ id: string }>(`/admin/posts/${id}`, { method: "DELETE" });
}

export function getAdminTranslations(locale: ChineseLocale = "zh-hant") {
  return adminRequest<TranslationsRecord>(`/admin/translations?locale=${locale}`);
}

/** Saves only the given texts. An empty text goes back to the Chinese that comes with the site. */
export function updateAdminTranslations(locale: ChineseLocale, changes: TranslationEntry[]) {
  return adminRequest<TranslationsRecord>("/admin/translations", {
    method: "PATCH",
    body: { locale, changes },
  });
}

export function getAdminServicesPage() {
  return adminRequest<ServicesPageRecord>("/admin/services-page");
}

export function updateAdminServicesPage(input: ServicesPageInput) {
  return adminRequest<ServicesPageRecord>("/admin/services-page", {
    method: "PATCH",
    body: input,
  });
}

/** Copies the site's built-in services into an empty database. */
export function loadDefaultServices() {
  return adminRequest<{ created: number }>("/admin/services/defaults", { method: "POST" });
}

export function getAdminPrefooter() {
  return adminRequest<PrefooterRecord>("/admin/prefooter");
}

export function updateAdminPrefooter(input: PrefooterInput) {
  return adminRequest<PrefooterRecord>("/admin/prefooter", {
    method: "PATCH",
    body: input,
  });
}

export function listAdminMessages(filters: AdminMessageFilters = {}) {
  const status = filters.status && filters.status !== "all" ? filters.status : undefined;
  return adminRequest<Paginated<ContactMessage>>(
    `/admin/messages${toQuery({
      status,
      q: filters.q?.trim(),
      page: filters.page,
      pageSize: filters.pageSize,
    })}`,
  );
}

export function getAdminMessage(id: string) {
  return adminRequest<ContactMessage>(`/admin/messages/${id}`);
}

export function updateMessageStatus(id: string, status: MessageStatus) {
  return adminRequest<ContactMessage>(`/admin/messages/${id}`, {
    method: "PATCH",
    body: { status },
  });
}

export function deleteAdminMessage(id: string) {
  return adminRequest<{ id: string }>(`/admin/messages/${id}`, { method: "DELETE" });
}

export function listAdminProjects(filters: AdminProjectFilters = {}) {
  return adminRequest<Paginated<ProjectRecord>>(
    `/admin/projects${toQuery({
      q: filters.q?.trim(),
      page: filters.page,
      pageSize: filters.pageSize,
    })}`,
  );
}

export function getAdminProject(id: string) {
  return adminRequest<ProjectRecord>(`/admin/projects/${id}`);
}

export function createAdminProject(input: ProjectInput) {
  return adminRequest<ProjectRecord>("/admin/projects", { method: "POST", body: input });
}

export function updateAdminProject(id: string, input: Partial<ProjectInput>) {
  return adminRequest<ProjectRecord>(`/admin/projects/${id}`, {
    method: "PATCH",
    body: input,
  });
}

export function deleteAdminProject(id: string) {
  return adminRequest<{ id: string }>(`/admin/projects/${id}`, { method: "DELETE" });
}

export function listAdminServices(filters: AdminServiceFilters = {}) {
  return adminRequest<Paginated<ServiceRecord>>(
    `/admin/services${toQuery({
      q: filters.q?.trim(),
      page: filters.page,
      pageSize: filters.pageSize,
    })}`,
  );
}

export function getAdminService(id: string) {
  return adminRequest<ServiceRecord>(`/admin/services/${id}`);
}

export function createAdminService(input: ServiceInput) {
  return adminRequest<ServiceRecord>("/admin/services", { method: "POST", body: input });
}

export function updateAdminService(id: string, input: Partial<ServiceInput>) {
  return adminRequest<ServiceRecord>(`/admin/services/${id}`, {
    method: "PATCH",
    body: input,
  });
}

export function deleteAdminService(id: string) {
  return adminRequest<{ id: string }>(`/admin/services/${id}`, { method: "DELETE" });
}

/** `keepEdges` skips the server's trimming of transparent edges, which would cut into logos. */
export function uploadAdminImages(files: File[], { keepEdges = false } = {}) {
  const formData = new FormData();

  for (const file of files) {
    formData.append("files", file);
  }

  return adminRequest<UploadedImage[]>(`/uploads${keepEdges ? "?keepEdges=1" : ""}`, { method: "POST", body: formData });
}
