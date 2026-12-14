import { createRequire } from "node:module";

const nodeRequire = createRequire(import.meta.url);

/** @type {import("next").NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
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
