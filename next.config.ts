import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 404 for urls that match no route, see src/app/global-not-found.tsx
  experimental: {
    globalNotFound: true,
  },
  // project images are served from the assets domain
  images: {
    remotePatterns: [{ protocol: "https", hostname: "assets.anne48.dev" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
