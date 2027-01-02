import type { NextConfig } from "next";
import moved from "./src/lib/moved.json";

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
      // Post addresses carried a year until 2 Jan 2027. Now a post keeps one address and is updated in place.
      ...Object.entries(moved).map(([from, to]) => ({ source: `/posts/${from}`, destination: `/posts/${to}`, permanent: true })),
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
