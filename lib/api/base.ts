/**
 * Base URL of the API (`.../api`).
 *
 * - NEXT_PUBLIC_API_URL wins when set (e.g. a separate local Express server on :4000).
 * - In the browser the API is same-origin: `/api`.
 * - On the server (build and rendering) an absolute URL is needed: on Vercel the production
 *   domain (or the preview URL), locally the Next dev server.
 */
export function getApiUrl() {
  const configured = process.env.NEXT_PUBLIC_API_URL;
  if (configured) return configured.replace(/\/$/, "");

  if (typeof window !== "undefined") return "/api";

  const vercelHost =
    process.env.VERCEL_ENV === "production"
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : process.env.VERCEL_URL;
  if (vercelHost) return `https://${vercelHost}/api`;

  return `http://localhost:${process.env.PORT ?? 3000}/api`;
}
