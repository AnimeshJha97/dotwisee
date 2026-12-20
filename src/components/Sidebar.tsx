import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { site, topics } from "@/lib/site";
import { AdSlot } from "./AdSlot";
import { PostLine } from "./PostCard";
import { Subscribe } from "./Subscribe";

/** Right-hand column on desktop. The ad lives here, never inside the article. */
export function Sidebar({ latest, showAbout = false }: { latest: PostMeta[]; showAbout?: boolean }) {
  return (
    <aside className="hidden lg:block" aria-label="Sidebar">
      <div className="space-y-8">
        {showAbout && (
          <div className="card p-5">
            <p className="font-serif text-lg font-bold">Find your dot.</p>
            <p className="mt-1.5 text-sm text-zinc-600">
              One chart a story, every number sourced, and enough countries in every chart that you can find{" "}
              <span className="font-semibold text-[var(--dw-blue-text)]">yours</span>.
            </p>
            <Link href="/about" className="mt-3 inline-block text-sm font-semibold text-[var(--dw-blue-text)] hover:underline">
              About {site.name} →
            </Link>
          </div>
        )}
        <Subscribe variant="card" />
        {latest.length > 0 && (
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Latest charts</h2>
            <ol className="mt-2 divide-y divide-[var(--line)]">
              {latest.map((p, i) => (
                <PostLine key={p.slug} post={p} index={i + 1} />
              ))}
            </ol>
          </div>
        )}
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Topics</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {topics.map((t) => (
              <li key={t.tag}>
                <Link
                  href={`/topics/${t.tag}`}
                  className="inline-block rounded-full px-3 py-1 text-sm font-medium hover:brightness-95"
                  style={{ color: t.color, background: t.tint }}
                >
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* Sticks while the reader scrolls the article. */}
      <div className="sticky top-6 mt-8">
        <AdSlot kind="sidebar" slot={site.adSlots.sidebar} />
      </div>
    </aside>
  );
}
