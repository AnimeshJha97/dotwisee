import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { FeatureCard, PostCard } from "@/components/PostCard";
import { Sidebar } from "@/components/Sidebar";
import { getAllPosts } from "@/lib/posts";
import { site } from "@/lib/site";

// The lead story plus the cards beside the sidebar. Cards show a preview image and the
// headline, never the full chart: the chart is what the reader clicks through for.
const FEATURED = 5;
// How many compact cards follow before the "See all charts" link (the rest live on /posts).
const MORE = 8;

export default function Home() {
  const posts = getAllPosts();
  const featured = posts.slice(0, FEATURED);
  const more = posts.slice(FEATURED, FEATURED + MORE);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          url: site.url,
          description: site.description,
          publisher: { "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/icon.svg` },
        }}
      />
      <h1 className="sr-only">{site.name}: the world in charts</h1>
      <div className="mb-6 flex items-center gap-3 text-sm text-zinc-600">
        <span className="flex shrink-0 gap-1" aria-hidden="true">
          {["#c3ccd8", "#c3ccd8", "#257de0", "#c3ccd8"].map((c, i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
          ))}
        </span>
        <p>
          <span className="font-semibold text-zinc-900">The world, one chart at a time.</span> How countries compare,
          so you can <span className="font-semibold text-[var(--dw-blue-text)]">find your dot</span>.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-8">
          {featured.length === 0 && <p className="card p-8 text-zinc-500">The first charts are on the way.</p>}
          {featured[0] && <FeatureCard post={featured[0]} lead />}
          {featured.length > 1 && (
            <div className="grid gap-6 sm:grid-cols-2">
              {featured.slice(1).map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          )}
        </div>
        <Sidebar latest={posts.slice(FEATURED, FEATURED + 5)} showAbout />
      </div>

      {more.length > 0 && (
        <section aria-labelledby="more" className="mt-16">
          <h2 id="more" className="font-serif text-2xl font-bold">More charts</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}

      {posts.length > FEATURED && (
        <p className="mt-8">
          <Link href="/posts" className="inline-flex items-center gap-1 font-semibold text-[var(--dw-blue-text)] hover:underline">
            See all {posts.length} charts <span aria-hidden="true">→</span>
          </Link>
        </p>
      )}

      <AdSlot kind="wide" slot={site.adSlots.home} className="mt-16" />

      <section aria-label="Topics" className="mt-12">
        <p className="text-sm text-zinc-600">
          Browse by topic:{" "}
          <Link href="/topics/money" className="font-semibold hover:underline">money</Link>,{" "}
          <Link href="/topics/careers" className="font-semibold hover:underline">careers</Link>,{" "}
          <Link href="/topics/tech" className="font-semibold hover:underline">tech</Link>,{" "}
          <Link href="/topics/climate" className="font-semibold hover:underline">climate</Link>,{" "}
          <Link href="/topics/people" className="font-semibold hover:underline">people</Link> and{" "}
          <Link href="/topics/countries" className="font-semibold hover:underline">countries</Link>.
        </p>
      </section>
    </>
  );
}
