import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { FeatureCard, PostCard } from "@/components/PostCard";
import { SearchForm } from "@/components/SearchForm";
import { Sidebar } from "@/components/Sidebar";
import { getAllPosts, type PostMeta } from "@/lib/posts";
import { organization, authorNodes, website } from "@/lib/schema";
import { popular, site, topics } from "@/lib/site";

// The newest stories beside the sidebar. Cards show a preview image and the
// headline, never the full chart: the chart is what the reader clicks through for.
const NEWEST = 5;
// Cards in each topic row.
const PER_TOPIC = 4;

// A row of cards: swiped sideways on a phone, a grid on wider screens.
const SHELF =
  "mt-5 flex snap-x gap-4 overflow-x-auto pb-3 max-sm:-mx-4 max-sm:px-4 max-sm:[&>article]:w-[80%] max-sm:[&>article]:shrink-0 max-sm:[&>article]:snap-center sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-4";

export default function Home() {
  const posts = getAllPosts();
  const used = new Set<string>();
  // Each story appears once on the page, in the first section that wants it.
  const take = (list: PostMeta[], n: number) => {
    const picked = list.filter((p) => !used.has(p.slug)).slice(0, n);
    picked.forEach((p) => used.add(p.slug));
    return picked;
  };
  const stories = posts.filter((p) => p.chart);
  const [lead, ...newest] = take(stories, NEWEST);
  const top = take(popular.flatMap((slug) => stories.find((p) => p.slug === slug) ?? []), 8);
  const rows = topics
    .map((t) => ({ topic: t, posts: take(stories.filter((p) => p.tags[0] === t.tag), PER_TOPIC), total: posts.filter((p) => p.tags.includes(t.tag)).length }))
    .filter((r) => r.posts.length > 0);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [website(), organization(), ...authorNodes()] }} />

      <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#dcebfd] via-[#eef3fb] to-[#fdf0e3] px-6 py-8 sm:px-10 sm:py-12">
        <div
          className="absolute inset-y-0 right-0 hidden w-[62%] bg-[url('/hero.webp')] bg-cover bg-[right_35%] [mask-image:linear-gradient(90deg,transparent,#000_45%)] md:block"
          aria-hidden="true"
        />
        <div className="relative">
        <h1 className="max-w-md font-serif text-[2.1rem] font-bold leading-[1.08] tracking-tight sm:text-5xl">The world, one chart at a time.</h1>
        <p className="mt-3 max-w-md text-lg text-zinc-700">
          How countries compare on money, work, health and more. Find yours.
        </p>
        <div className="mt-5">
          <SearchForm count={stories.length} />
        </div>
        </div>
      </section>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section aria-labelledby="newest" className="min-w-0">
          <h2 id="newest" className="mb-4 font-serif text-2xl font-bold">New on {site.name}</h2>
          {lead ? <FeatureCard post={lead} lead /> : <p className="card p-8 text-zinc-500">The first charts are on the way.</p>}
          {newest.length > 0 && (
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {newest.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          )}
        </section>
        <Sidebar latest={posts.slice(NEWEST, NEWEST + 6)} showAbout />
      </div>

      {top.length > 0 && (
        <section aria-labelledby="popular" className="mt-14">
          <h2 id="popular" className="font-serif text-2xl font-bold">The big rankings</h2>
          <div className={SHELF}>
            {top.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}

      {rows.map(({ topic, posts: list, total }) => (
        <section key={topic.tag} aria-labelledby={`t-${topic.tag}`} className="mt-14">
          <div className="flex items-baseline justify-between gap-4 border-b-2 pb-2" style={{ borderColor: topic.color }}>
            <h2 id={`t-${topic.tag}`} className="font-serif text-2xl font-bold" style={{ color: topic.color }}>{topic.name}</h2>
            <Link href={`/topics/${topic.tag}`} className="shrink-0 text-sm font-semibold hover:underline" style={{ color: topic.color }}>
              All {total} charts <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className={SHELF}>
            {list.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      ))}

      <p className="mt-12 text-center">
        <Link href="/posts" className="inline-flex items-center gap-1 rounded-full bg-[var(--dw-blue-text)] px-6 py-3 font-semibold text-white hover:brightness-110">
          See all {posts.length} charts <span aria-hidden="true">→</span>
        </Link>
      </p>

      <AdSlot kind="wide" slot={site.adSlots.home} className="mt-16" />
    </>
  );
}
