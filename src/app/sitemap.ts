import type { MetadataRoute } from "next";
import { getAllPosts, getAllTags } from "@/lib/posts";
import { site, topics } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latest = posts[0]?.updated ?? posts[0]?.date;
  const tags = new Set([...topics.map((t) => t.tag), ...getAllTags()]);
  return [
    { url: site.url, lastModified: latest, changeFrequency: "daily", priority: 1 },
    { url: `${site.url}/posts`, lastModified: latest, changeFrequency: "daily", priority: 0.9 },
    ...posts.map((p) => ({
      url: `${site.url}/posts/${p.slug}`,
      lastModified: p.updated ?? p.date,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...[...tags].map((t) => ({ url: `${site.url}/topics/${t}`, changeFrequency: "daily" as const, priority: 0.5 })),
    ...["about", "methodology", "corrections", "privacy", "contact"].map((p) => ({
      url: `${site.url}/${p}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
