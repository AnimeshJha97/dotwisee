import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatDate, topicOf } from "@/lib/site";
import { TopicChip } from "./TopicChip";

/**
 * The small preview for a post's card: a teaser of its first chart (top three rows, drawn large)
 * made at build time, or the post's own `image` when it has no chart. The big share image stays
 * in the article and is what Google and social sites pick up.
 */
export function previewImage(post: PostMeta): string | undefined {
  // ?v= changes when the thumb design changes, so browsers drop their cached copy.
  if (post.chart) return `/posts/${post.slug}/thumb?v=4`;
  return post.image;
}

/** "Updated 2 Jan 2027" once a post has been refreshed, else the day it was published. */
export function PostDate({ post }: { post: PostMeta }) {
  const refreshed = post.updated && post.updated > post.date ? post.updated : undefined;
  return (
    <time dateTime={refreshed ?? post.date} className="text-xs text-zinc-500">
      {refreshed ? `Updated ${formatDate(refreshed)}` : formatDate(post.date)}
    </time>
  );
}

function Thumb({ post, eager = false }: { post: PostMeta; eager?: boolean }) {
  const src = previewImage(post);
  return (
    <div
      className="aspect-[16/9] overflow-hidden"
      style={{ background: topicOf(post.tags[0] ?? "").tint }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          width={800}
          height={450}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center p-5">
          <DotsPlaceholder />
        </div>
      )}
    </div>
  );
}

/** Big card for the lead story: preview image, headline and summary. */
export function FeatureCard({ post, lead = false }: { post: PostMeta; lead?: boolean }) {
  return (
    <article className="card group relative grid overflow-hidden">
      <span className="absolute inset-x-0 top-0 z-10 h-1.5" style={{ background: topicOf(post.tags[0] ?? "").color }} aria-hidden="true" />
      <Thumb post={post} eager={lead} />
      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {post.tags[0] && <TopicChip tag={post.tags[0]} />}
          <PostDate post={post} />
          {post.sample && <SampleBadge />}
        </div>
        <h2 className={`mt-3 font-serif font-bold leading-[1.15] tracking-tight ${lead ? "text-[1.7rem] sm:text-[2rem]" : "text-2xl"}`}>
          <Link href={`/posts/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-[var(--dw-blue-text)]">
            {post.title}
          </Link>
        </h2>
        {post.summary && <p className="mt-2 text-zinc-600">{post.summary}</p>}
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--dw-blue-text)] group-hover:underline">
          See the full chart <span aria-hidden="true">→</span>
        </span>
      </div>
    </article>
  );
}

/** Compact card with a small preview image and the headline, for grids. */
export function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="card group relative flex flex-col overflow-hidden">
      <span className="absolute inset-x-0 top-0 z-10 h-1.5" style={{ background: topicOf(post.tags[0] ?? "").color }} aria-hidden="true" />
      <Thumb post={post} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {post.tags[0] && <TopicChip tag={post.tags[0]} />}
          <PostDate post={post} />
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
        <p className="mt-0.5"><PostDate post={post} /></p>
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
