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
import { getAllPosts, getPicked, getPost, getRelated, questionId } from "@/lib/posts";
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
  const author = post.author ?? site.author;
  const picked = getPicked(post);
  const related = getRelated(post);
  const latest = getAllPosts().filter((p) => p.slug !== post.slug).slice(0, 5);
  const image = post.image ? new URL(post.image, site.url).toString() : `${url}/opengraph-image`;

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
                {post.dataYear && (
                  <span
                    className="rounded-full bg-zinc-900 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-white"
                    title={post.kind === "history" ? `Data runs up to ${post.dataYear}` : `Latest available data: ${post.dataYear}`}
                  >
                    {post.dataYear} data
                  </span>
                )}
              </div>
              <h1 className="mt-3 font-serif text-[2rem] font-bold leading-[1.12] tracking-tight sm:text-[2.75rem]">
                {post.title}
              </h1>
              {post.summary && <p className="mt-3 text-lg leading-relaxed text-zinc-700 sm:text-xl">{post.summary}</p>}
              <p className="mt-4 flex flex-wrap gap-x-2.5 gap-y-1 text-sm text-zinc-500">
                <span>By <Link href="/about" className="font-medium text-zinc-800 hover:underline">{author}</Link></span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.updated && post.updated !== post.date && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>{post.readingMinutes} min read</span>
                <span className="ml-auto"><LikeButton slug={post.slug} /></span>
              </p>
              {post.dataYear && post.checked && (
                <p className="mt-1 text-sm text-zinc-500">
                  Data up to {post.dataYear}, the latest from our source when checked on{" "}
                  <time dateTime={post.checked}>{formatDate(post.checked)}</time>
                </p>
              )}
            </header>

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
              <section className="post-body mx-auto mt-10 max-w-[42rem]" aria-labelledby="read-next">
                <h2 id="read-next">Related charts</h2>
                <ul>
                  {picked.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/posts/${p.slug}`}>{p.title}</Link>: {p.summary}
                    </li>
                  ))}
                </ul>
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

              {/* The share image, shown on the page so readers can save or post it and search engines can index it. */}
              {(post.chart || post.image) && (
              <figure className="mt-10">
                <a href={image} target="_blank" rel="noopener" className="block overflow-hidden rounded-xl border border-[var(--line)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image} alt={`${post.title}: share image`} width={1200} height={675} loading="lazy" className="h-auto w-full" />
                </a>
                <figcaption className="mt-2 text-sm text-zinc-500">
                  Free to share: post this image anywhere with a link to this page.{" "}
                  <a href={image} download={`${post.slug}.png`} className="underline hover:text-zinc-900">Download it</a>.
                </figcaption>
              </figure>
              )}

              <div className="dw-share mt-8 flex flex-col gap-4 border-t border-[var(--line)] pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <LikeButton slug={post.slug} size="lg" />
                  <ShareLinks url={url} title={post.title} />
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
