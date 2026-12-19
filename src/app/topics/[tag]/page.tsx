import type { Metadata } from "next";
import { FeatureCard, PostCard } from "@/components/PostCard";
import { Sidebar } from "@/components/Sidebar";
import { getAllPosts, getAllTags, getPostsByTag } from "@/lib/posts";
import { topicOf, topics } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const tags = new Set([...topics.map((t) => t.tag), ...getAllTags()]);
  return [...tags].map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: PageProps<"/topics/[tag]">): Promise<Metadata> {
  const { tag } = await params;
  const t = topicOf(tag);
  return {
    title: `${t.name} charts`,
    description: t.blurb || `Charts and data stories about ${t.name.toLowerCase()}.`,
    alternates: { canonical: `/topics/${tag}` },
  };
}

export default async function TopicPage({ params }: PageProps<"/topics/[tag]">) {
  const { tag } = await params;
  const posts = getPostsByTag(tag);
  const t = topicOf(tag);
  const [first, ...rest] = posts;
  return (
    <>
      <header className="mb-8 rounded-2xl px-6 py-8 sm:px-10" style={{ background: t.tint }}>
        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: t.color }}>Topic</p>
        <h1 className="mt-1 font-serif text-4xl font-bold tracking-tight" style={{ color: t.color }}>{t.name}</h1>
        {t.blurb && <p className="mt-2 max-w-xl text-zinc-700">{t.blurb}</p>}
      </header>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          {first ? (
            <>
              <FeatureCard post={first} />
              {rest.length > 0 && (
                <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {rest.map((p) => (
                    <PostCard key={p.slug} post={p} />
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="card p-8 text-zinc-500">No charts on this topic yet. New ones arrive every day.</p>
          )}
        </div>
        <Sidebar latest={getAllPosts().filter((p) => !p.tags.includes(tag)).slice(0, 5)} />
      </div>
    </>
  );
}
