import Link from "next/link";
import { renderThumb } from "@/lib/chart";
import type { PostMeta } from "@/lib/posts";
import { formatDate, topicName } from "@/lib/site";

export function PostCard({ post, large = false }: { post: PostMeta; large?: boolean }) {
  return (
    <article className={`group relative flex flex-col ${large ? "sm:flex-row sm:items-center sm:gap-10" : ""}`}>
      <div
        className={`dw-card-thumb mb-4 flex items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900 ${
          large ? "aspect-[16/9] sm:mb-0 sm:w-1/2" : "aspect-[16/9]"
        }`}
      >
        {post.chart ? (
          <div className="h-full w-full" dangerouslySetInnerHTML={{ __html: renderThumb(post.chart) }} />
        ) : (
          <DotsPlaceholder />
        )}
      </div>
      <div className={large ? "sm:w-1/2" : ""}>
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          {post.tags[0] && <span className="text-[var(--dw-blue-text)]">{topicName(post.tags[0])}</span>}
          {post.tags[0] && " · "}
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
        <h2 className={`mt-1.5 font-serif font-semibold leading-snug tracking-tight ${large ? "text-2xl sm:text-3xl" : "text-lg"}`}>
          <Link href={`/posts/${post.slug}`} className="after:absolute after:inset-0 group-hover:underline decoration-[var(--dw-blue)] decoration-2 underline-offset-4">
            {post.title}
          </Link>
        </h2>
        {post.summary && (
          <p className={`mt-2 text-zinc-600 dark:text-zinc-400 ${large ? "text-base" : "text-sm"}`}>{post.summary}</p>
        )}
      </div>
    </article>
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
          className={i === 10 ? "" : "fill-zinc-300 dark:fill-zinc-700"}
          fill={i === 10 ? "var(--dw-blue)" : undefined}
        />
      ))}
    </svg>
  );
}
