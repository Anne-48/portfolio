/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // 404 for urls that match no route, see src/app/global-not-found.tsx
  experimental: {
    globalNotFound: true,
  },
  // the host builds in standalone mode, which only copies the files it finds by import
  // the db is opened by path, so it has to be listed
  outputFileTracingIncludes: { "/**": ["./data/portfolio.db"] },
  // project images are served from the assets domain
  images: {
    remotePatterns: [{ protocol: "https", hostname: "assets.anne48.dev" }],
  },
};

export default nextConfig;
