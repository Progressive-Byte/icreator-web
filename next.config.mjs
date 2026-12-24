import { createRequire } from "node:module";

const nodeRequire = createRequire(import.meta.url);

/** @type {import("next").NextConfig} */
const nextConfig = {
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
