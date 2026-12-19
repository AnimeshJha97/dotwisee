import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";
import { site, topics } from "@/lib/site";

export default function Home() {
  const posts = getAllPosts();
  const [lead, ...rest] = posts;
  return (
    <div>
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
      <section className="mb-12 max-w-3xl">
        <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          The world, one chart at a time.
        </h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
          Short, sourced data stories on how countries compare, with India always in the frame. Find your dot.
        </p>
      </section>

      {lead ? (
        <>
          <section aria-label="Latest" className="border-b border-zinc-200 pb-12 dark:border-zinc-800">
            <PostCard post={lead} large />
          </section>
          {rest.length > 0 && (
            <section aria-label="More charts" className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((p, i) => (
                <div key={p.slug} className="contents">
                  <PostCard post={p} />
                  {i === 5 && site.adSlots.feed && (
                    <div className="sm:col-span-2 lg:col-span-3">
                      <AdSlot client={site.adsenseClient} slot={site.adSlots.feed} className="!my-0" />
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}
        </>
      ) : (
        <p className="text-zinc-500">The first charts are on the way.</p>
      )}

      <section aria-label="Topics" className="mt-20 rounded-2xl bg-[var(--dw-surface-2)] p-8">
        <h2 className="font-serif text-2xl font-semibold">Browse by topic</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {topics.map((t) => (
            <li key={t.tag}>
              <Link href={`/topics/${t.tag}`} className="font-semibold hover:underline">{t.name}</Link>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{t.blurb}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
