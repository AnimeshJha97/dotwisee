import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/PostCard";
import { PostFilter, type FilterItem } from "@/components/PostFilter";
import { getAllPosts, type PostMeta } from "@/lib/posts";
import { postList } from "@/lib/schema";
import { site, topicOf } from "@/lib/site";

export const metadata: Metadata = {
  title: "All charts",
  description: `Every ${site.name} chart and country ranking. Search for a country or a topic.`,
  alternates: { canonical: "/posts" },
};

/** What a search looks through: the words of the post, its topics, and every country or item named in its charts. */
function searchText(p: PostMeta): string {
  const names = new Set(p.charts.flatMap((c) => (c.type === "line" ? c.series.map((s) => s.name) : c.data.map((d) => d.label))));
  return [p.title, p.summary, p.poster ?? "", ...p.tags.map((t) => topicOf(t).name), ...names].join(" ");
}

// The full list of posts, newest first. Every post published from the CMS or the daily task appears here
// on the next build.
export default function AllPostsPage() {
  const posts = getAllPosts();
  const items: FilterItem[] = posts.map((p) => ({ slug: p.slug, tags: p.tags, text: searchText(p) }));
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `All ${site.name} charts`,
          url: `${site.url}/posts`,
          mainEntity: postList(posts),
        }}
      />
      <header className="mb-6">
        <h1 className="font-serif text-4xl font-bold tracking-tight">All charts</h1>
        <p className="mt-2 text-zinc-600">Look up your country to see every chart it appears in.</p>
      </header>
      <PostFilter items={items}>
        <ul id="charts" className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {posts.map((p) => (
            <li key={p.slug} data-slug={p.slug} className="[&>article]:h-full">
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </PostFilter>
    </>
  );
}
