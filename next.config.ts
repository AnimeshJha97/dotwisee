import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Decap CMS editor: /admin serves public/admin/index.html.
  async rewrites() {
    return [{ source: "/admin", destination: "/admin/index.html" }];
  },
  // Posts that were replaced by a newer-data version keep their old address working.
  async redirects() {
    return [
      { source: "/posts/electricity-use-per-person-2024", destination: "/posts/electricity-use-per-person-2025", permanent: true },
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
