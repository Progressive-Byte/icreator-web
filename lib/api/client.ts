import type { ApiResponse } from "@/types";
import { getApiUrl } from "./base";


type NextRequestInit = RequestInit & {
  next?: { revalidate?: number | false; tags?: string[] };
};

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code = "API_ERROR",
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiRequest<T>(path: string, init?: NextRequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  const isFormData = typeof FormData !== "undefined" && init?.body instanceof FormData;

  if (!isFormData && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${getApiUrl()}${path}`, { ...init, headers });

  let payload: ApiResponse<T> | null = null;
  try {
    payload = (await response.json()) as ApiResponse<T>;
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const message =
      payload && payload.success === false
        ? payload.error.message
        : `Request failed with status ${response.status}`;
    throw new ApiError(message, response.status);
  }

  if (!payload) {
    throw new ApiError("The API returned an empty response", 502);
  }

  if (payload.success === false) {
    throw new ApiError(payload.error.message, response.status, payload.error.code);
  }

  return payload.data;
}
