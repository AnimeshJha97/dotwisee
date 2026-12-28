import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { FeatureCard, PostCard } from "@/components/PostCard";
import { Sidebar } from "@/components/Sidebar";
import { getAllPosts, getAllTags, getPostsByTag, questionId } from "@/lib/posts";
import { breadcrumbs, organization, postList, website } from "@/lib/schema";
import { site, topicOf, topics } from "@/lib/site";

// How many questions a topic page lists.
const QUESTIONS = 16;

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
  // Posts whose main topic is this one come first; each contributes its lead question.
  const questions = [...posts.filter((p) => p.tags[0] === tag), ...posts.filter((p) => p.tags[0] !== tag)]
    .filter((p) => p.faq.length > 0)
    .slice(0, QUESTIONS);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              name: `${t.name} charts`,
              url: `${site.url}/topics/${tag}`,
              description: t.intro ?? t.blurb,
              isPartOf: { "@id": `${site.url}/#website` },
              mainEntity: postList(posts),
            },
            breadcrumbs([{ name: "Home", path: "" }, { name: t.name, path: `/topics/${tag}` }]),
            organization(),
            website(),
          ],
        }}
      />
      <header className="mb-8 rounded-2xl px-6 py-8 sm:px-10" style={{ background: t.tint }}>
        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: t.color }}>Topic</p>
        <h1 className="mt-1 font-serif text-4xl font-bold tracking-tight" style={{ color: t.color }}>{t.name}</h1>
        {t.blurb && <p className="mt-2 max-w-xl text-zinc-700">{t.blurb}</p>}
        {t.intro && <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-700">{t.intro}</p>}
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
              {questions.length > 0 && (
                <section aria-labelledby="questions" className="mt-12">
                  <h2 id="questions" className="font-serif text-2xl font-bold">Questions these charts answer</h2>
                  <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                    {questions.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/posts/${p.slug}#${questionId(p.faq[0].q)}`} className="text-[var(--dw-blue-text)] hover:underline">
                          {p.faq[0].q}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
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
