import type { Metadata } from "next";
import { PostCard } from "@/components/PostCard";
import { getAllTags, getPostsByTag } from "@/lib/posts";
import { topicName, topics } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const tags = new Set([...topics.map((t) => t.tag), ...getAllTags()]);
  return [...tags].map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: PageProps<"/topics/[tag]">): Promise<Metadata> {
  const { tag } = await params;
  const t = topics.find((x) => x.tag === tag);
  return {
    title: `${topicName(tag)} charts`,
    description: t?.blurb ?? `Charts and data stories about ${topicName(tag).toLowerCase()}.`,
    alternates: { canonical: `/topics/${tag}` },
  };
}

export default async function TopicPage({ params }: PageProps<"/topics/[tag]">) {
  const { tag } = await params;
  const posts = getPostsByTag(tag);
  const t = topics.find((x) => x.tag === tag);
  return (
    <div>
      <header className="mb-12 max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-wider text-[var(--dw-blue-text)]">Topic</p>
        <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight">{topicName(tag)}</h1>
        {t && <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">{t.blurb}</p>}
      </header>
      {posts.length > 0 ? (
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      ) : (
        <p className="text-zinc-500">No charts on this topic yet. New ones arrive every day.</p>
      )}
    </div>
  );
}
