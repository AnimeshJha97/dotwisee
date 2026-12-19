import Link from "next/link";
import { renderThumb } from "@/lib/chart";
import type { PostMeta } from "@/lib/posts";
import { formatDate, topicOf } from "@/lib/site";
import { TopicChip } from "./TopicChip";

/** Chart-first card: the post's real chart, right on the page. */
export function FeatureCard({ post, lead = false }: { post: PostMeta; lead?: boolean }) {
  return (
    <article className="card dw-feature relative overflow-hidden p-5 pt-6 sm:p-7 sm:pt-8">
      <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: topicOf(post.tags[0] ?? "").color }} aria-hidden="true" />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {post.tags[0] && <TopicChip tag={post.tags[0]} />}
        <time dateTime={post.date} className="text-xs text-zinc-500">{formatDate(post.date)}</time>
        {post.sample && <SampleBadge />}
      </div>
      <h2 className={`mt-3 font-serif font-bold leading-[1.15] tracking-tight ${lead ? "text-[1.9rem] sm:text-[2.6rem]" : "text-2xl sm:text-[1.75rem]"}`}>
        <Link href={`/posts/${post.slug}`} className="hover:text-[var(--dw-blue-text)]">
          {post.title}
        </Link>
      </h2>
      {post.summary && <p className={`mt-2 text-zinc-600 ${lead ? "text-lg" : ""}`}>{post.summary}</p>}
      {post.leadChartHtml && <div dangerouslySetInnerHTML={{ __html: post.leadChartHtml }} />}
      <Link
        href={`/posts/${post.slug}`}
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--dw-blue-text)] hover:underline"
      >
        Read the story <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

/** Compact card with a mini chart, for grids and lists. */
export function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="card group relative flex flex-col overflow-hidden">
      <div
        className="flex aspect-[16/9] items-center justify-center p-5"
        style={{ background: topicOf(post.tags[0] ?? "").tint }}
      >
        {post.chart ? (
          <div className="h-full w-full" dangerouslySetInnerHTML={{ __html: renderThumb(post.chart) }} />
        ) : (
          <DotsPlaceholder />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {post.tags[0] && <TopicChip tag={post.tags[0]} />}
          <time dateTime={post.date} className="text-xs text-zinc-500">{formatDate(post.date)}</time>
        </div>
        <h3 className="mt-2.5 font-serif text-lg font-bold leading-snug tracking-tight">
          <Link href={`/posts/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-[var(--dw-blue-text)]">
            {post.title}
          </Link>
        </h3>
      </div>
    </article>
  );
}

/** One-line entry for sidebars. */
export function PostLine({ post, index }: { post: PostMeta; index: number }) {
  return (
    <li className="group relative flex gap-3 py-3">
      <span className="font-serif text-2xl font-bold leading-none text-[var(--dw-blue)]">{index}</span>
      <div>
        <Link href={`/posts/${post.slug}`} className="font-medium leading-snug after:absolute after:inset-0 group-hover:text-[var(--dw-blue-text)]">
          {post.title}
        </Link>
        <p className="mt-0.5 text-xs text-zinc-500">{formatDate(post.date)}</p>
      </div>
    </li>
  );
}

export function SampleBadge() {
  return (
    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-amber-800">
      Sample · made-up numbers
    </span>
  );
}

function DotsPlaceholder() {
  const dots = Array.from({ length: 21 }, (_, i) => i);
  return (
    <svg viewBox="0 0 140 60" className="h-full w-full" aria-hidden="true">
      {dots.map((i) => (
        <circle
          key={i}
          cx={10 + (i % 7) * 20}
          cy={10 + Math.floor(i / 7) * 20}
          r={i === 10 ? 7 : 5}
          fill={i === 10 ? "var(--dw-blue)" : "#d6d4cd"}
        />
      ))}
    </svg>
  );
}
