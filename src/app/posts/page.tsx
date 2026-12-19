import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { TopicChip } from "@/components/TopicChip";
import { getAllPosts } from "@/lib/posts";
import { formatDate, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "All charts",
  description: `Every ${site.name} chart and data story, newest first.`,
  alternates: { canonical: "/posts" },
};

function monthLabel(iso: string): string {
  const d = new Date(`${iso.slice(0, 7)}-01T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
}

// The full list of posts. Every post published from the CMS or the daily task appears here
// on the next build, newest first, grouped by month.
export default function AllPostsPage() {
  const posts = getAllPosts();
  const months = new Map<string, typeof posts>();
  for (const p of posts) {
    const key = p.date.slice(0, 7);
    months.set(key, [...(months.get(key) ?? []), p]);
  }
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `All ${site.name} charts`,
          url: `${site.url}/posts`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/posts/${p.slug}`, name: p.title })),
          },
        }}
      />
      <header className="mb-8">
        <h1 className="font-serif text-4xl font-bold tracking-tight">All charts</h1>
        <p className="mt-2 text-zinc-600">{posts.length} {posts.length === 1 ? "story" : "stories"}, newest first.</p>
      </header>
      {posts.length === 0 && <p className="card p-8 text-zinc-500">The first charts are on the way.</p>}
      <div className="max-w-3xl space-y-10">
        {[...months.entries()].map(([key, list]) => (
          <section key={key} aria-labelledby={`m-${key}`}>
            <h2 id={`m-${key}`} className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{monthLabel(key)}</h2>
            <ul className="card mt-3 divide-y divide-[var(--line)]">
              {list.map((p) => (
                <li key={p.slug} className="group relative px-5 py-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    {p.tags[0] && <TopicChip tag={p.tags[0]} />}
                    <time dateTime={p.date} className="text-xs text-zinc-500">{formatDate(p.date)}</time>
                  </div>
                  <h3 className="mt-1.5 font-serif text-lg font-bold leading-snug">
                    <Link href={`/posts/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-[var(--dw-blue-text)]">
                      {p.title}
                    </Link>
                  </h3>
                  {p.summary && <p className="mt-1 text-sm text-zinc-600">{p.summary}</p>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
