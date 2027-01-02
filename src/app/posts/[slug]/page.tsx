import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { LikeButton } from "@/components/LikeButton";
import { Subscribe } from "@/components/Subscribe";
import { PostCard, SampleBadge } from "@/components/PostCard";
import { Sidebar } from "@/components/Sidebar";
import { TopicChip } from "@/components/TopicChip";
import { ShareLinks } from "@/components/ShareLinks";
import { getAllPosts, getPicked, getPost, getRelated, questionId, type Post } from "@/lib/posts";
import { formatValue } from "@/lib/chart";
import { freshness } from "@/lib/freshness";
import { postGraph } from "@/lib/schema";
import { formatDate, site, topicOf } from "@/lib/site";

// Only posts that exist at build time get a page; drafts and future posts 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/posts/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `/posts/${post.slug}`;
  return {
    title: post.title,
    description: post.summary,
    authors: [{ name: post.author ?? site.author }],
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      tags: post.tags,
      ...(post.image ? { images: [{ url: post.image, width: 1200, height: 675, alt: post.title }] } : {}),
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.summary },
  };
}

/** Alt text that says what the poster shows: its headline and the top three. */
function imageAlt(post: Post): string {
  const c = post.chart;
  if (!c || c.type === "line" || c.sort === "none") return post.title;
  return `${c.title ?? post.title}: ${c.data.slice(0, 3).map((d) => `${d.label} ${formatValue(c, d.value)}`).join(", ")}`;
}

function hostOf(u: string): string {
  try {
    return new URL(u).hostname.replace(/^www\./, "");
  } catch {
    return u;
  }
}

export default async function PostPage({ params }: PageProps<"/posts/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const url = `${site.url}/posts/${post.slug}`;
  const note = freshness(post).note;
  // "Newest data: 2025", "Forecast for 2031", or "2027 figures: IMF forecast".
  const dataNote = note && !/\d{4}/.test(note) ? `${post.dataYear} figures: ${note}` : note;
  const author = post.author ?? site.author;
  const picked = getPicked(post);
  const related = getRelated(post);
  const latest = getAllPosts().filter((p) => p.slug !== post.slug).slice(0, 5);
  const image = post.image ? new URL(post.image, site.url).toString() : `${url}/opengraph-image`;

  // On the page itself a path is enough, so previews show their own image.
  const poster = post.image ?? `/posts/${post.slug}/opengraph-image`;

  return (
    <>
      <JsonLd data={postGraph(post, image)} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="min-w-0">
          <div className="card px-5 py-6 sm:px-10 sm:py-10">
            <header className="mx-auto max-w-[42rem]">
              <nav aria-label="Breadcrumb" className="mb-3 text-sm text-zinc-500">
                <ol className="flex flex-wrap gap-x-1.5">
                  <li><Link href="/" className="hover:underline">Home</Link></li>
                  {post.tags[0] && (
                    <li>
                      <span aria-hidden="true">› </span>
                      <Link href={`/topics/${post.tags[0]}`} className="hover:underline">{topicOf(post.tags[0]).name}</Link>
                    </li>
                  )}
                </ol>
              </nav>
              <div className="flex flex-wrap items-center gap-2">
                {post.tags[0] && <TopicChip tag={post.tags[0]} />}
                {post.sample && <SampleBadge />}
              </div>
              <h1 className="mt-3 font-serif text-[2rem] font-bold leading-[1.12] tracking-tight sm:text-[2.75rem]">
                {post.title}
              </h1>
              {post.summary && <p className="mt-3 text-lg leading-relaxed text-zinc-700 sm:text-xl">{post.summary}</p>}
              <p className="mt-4 flex flex-wrap gap-x-2.5 gap-y-1 text-sm text-zinc-500">
                <span>By <Link href="/about" className="font-medium text-zinc-800 hover:underline">{author}</Link></span>
                <span aria-hidden="true">·</span>
                {post.updated && post.updated > post.date ? (
                  <span className="font-medium text-zinc-800">Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></span>
                ) : (
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                )}
                <span aria-hidden="true">·</span>
                <span>{post.readingMinutes} min read</span>
                <span className="ml-auto"><LikeButton slug={post.slug} /></span>
              </p>
              {post.dataYear && (
                <p className="mt-3 inline-flex flex-wrap gap-x-1.5 rounded-lg bg-[var(--dw-surface-2)] px-3 py-1.5 text-sm text-zinc-700">
                  <span className="font-semibold text-zinc-900">{dataNote}</span>
                  {post.checked && (
                    <span>· last checked against the source on <time dateTime={post.checked}>{formatDate(post.checked)}</time></span>
                  )}
                </p>
              )}
            </header>

            {/* The poster: what Google and social sites show, and what readers can save and share. */}
            {(post.chart || post.image) && (
              <figure className="mx-auto mt-6 max-w-[46rem]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={poster} alt={imageAlt(post)} width={1200} height={675} fetchPriority="high" className="h-auto w-full rounded-xl border border-[var(--line)]" />
              </figure>
            )}

            {post.leadChartHtml && (
              <div className="dw-lead-chart mx-auto max-w-[46rem]" dangerouslySetInnerHTML={{ __html: post.leadChartHtml }} />
            )}

            <div className="post-body mx-auto mt-8 max-w-[42rem]" dangerouslySetInnerHTML={{ __html: post.html }} />

            {post.faq.length > 0 && (
              <section className="post-body mx-auto mt-10 max-w-[42rem]" aria-labelledby="questions">
                <h2 id="questions">Common questions</h2>
                {post.faq.map((f) => (
                  <div key={f.q}>
                    <h3 id={questionId(f.q)}>{f.q}</h3>
                    <p className="mt-1">{f.a}</p>
                  </div>
                ))}
              </section>
            )}

            {picked.length > 0 && (
              <section className="mx-auto mt-12 max-w-[46rem]" aria-labelledby="read-next">
                <h2 id="read-next" className="font-serif text-[1.6rem] font-semibold">Read next</h2>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  {picked.slice(0, 4).map((p) => (
                    <PostCard key={p.slug} post={p} />
                  ))}
                </div>
              </section>
            )}

            <div className="mx-auto max-w-[42rem]">
              {post.sources.length > 0 && (
                <section className="mt-10 rounded-xl bg-[var(--dw-surface-2)] p-5 text-sm">
                  <h2 className="font-semibold">Sources</h2>
                  <ol className="mt-2 list-decimal space-y-1 pl-5 text-zinc-600">
                    {post.sources.map((s) => (
                      <li key={s}>
                        {/^https?:\/\//.test(s) ? (
                          <a href={s} className="break-words underline" rel="noopener noreferrer">{hostOf(s)}</a>
                        ) : (
                          s
                        )}
                      </li>
                    ))}
                  </ol>
                  <p className="mt-3 text-zinc-500">
                    How we make charts: <Link href="/methodology" className="underline">methodology</Link>. Spotted an error?{" "}
                    <Link href="/corrections" className="underline">Tell us</Link>.
                  </p>
                </section>
              )}


              <div className="dw-share mt-8 flex flex-col gap-4 border-t border-[var(--line)] pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <LikeButton slug={post.slug} size="lg" />
                  <ShareLinks url={url} title={post.title} />
                  {(post.chart || post.image) && (
                    <a href={poster} download={`${post.slug}.jpg`} className="text-sm text-zinc-600 underline hover:text-zinc-950">Download the image</a>
                  )}
                </div>
                <a
                  href={`https://www.google.com/preferences/favorites?q=${hostOf(site.url)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-zinc-600 underline hover:text-zinc-950"
                >
                  See more of {site.name} on Google: add us to your favourites
                </a>
                {post.tags.length > 1 && (
                  <ul className="flex flex-wrap gap-2">
                    {post.tags.map((t) => (
                      <li key={t}><TopicChip tag={t} /></li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 empty:hidden">
            <Subscribe variant="inline" />
          </div>

          {/* The only ad on the page outside the sidebar: after the article, never inside it. */}
          <AdSlot kind="wide" slot={site.adSlots.article} className="mt-10" />

          {related.length > 0 && (
            <section aria-labelledby="related" className="mt-12">
              <h2 id="related" className="font-serif text-2xl font-bold">More charts</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {related.map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
            </section>
          )}
        </article>
        <Sidebar latest={latest} />
      </div>
    </>
  );
}
