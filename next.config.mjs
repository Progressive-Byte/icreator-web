import { createRequire } from "node:module";

const nodeRequire = createRequire(import.meta.url);

/** @type {import("next").NextConfig} */
const nextConfig = {
  // English pages have no language in their address: /about shows app/[lang]/about with "en".
  // Addresses of files, the API, the admin and other languages are left alone.
  redirects: async () => [
    { source: "/en", destination: "/", permanent: true },
    { source: "/en/:path*", destination: "/:path*", permanent: true },
  ],
  rewrites: async () => ({
    beforeFiles: [
      { source: "/", destination: "/en" },
      {
        source: "/:path((?!(?:en|zh-hant|zh-hans|admin|api|_next|_vercel)(?:/|$))(?!.*\\.[a-z0-9]+$).*)",
        destination: "/en/:path",
      },
    ],
  }),
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 75 is the default everywhere; project artwork asks for 90 to keep fine detail.
    qualities: [75, 90],
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: [nodeRequire.resolve("@tailwindcss/turbopack")],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
