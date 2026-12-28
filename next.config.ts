import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Server routes that read post files at request time (stats, likes, new-post emails).
  outputFileTracingIncludes: {
    "/api/**": ["./content/posts/**/*.md"],
    "/stats": ["./content/posts/**/*.md"],
  },
  // Decap CMS editor: /admin serves public/admin/index.html.
  async rewrites() {
    return [{ source: "/admin", destination: "/admin/index.html" }];
  },
  // Posts that were replaced by a newer-data version keep their old address working.
  async redirects() {
    return [
      { source: "/posts/electricity-use-per-person-2024", destination: "/posts/electricity-use-per-person-2025", permanent: true },
      { source: "/posts/ai-models-by-country-2025", destination: "/posts/ai-models-by-country-2026", permanent: true },
      // The "India vs the world" topic was retired on 20 Dec 2026 (the site no longer singles out a country).
      { source: "/topics/india", destination: "/posts", permanent: true },
    ];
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
