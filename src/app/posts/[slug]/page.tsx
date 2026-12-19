import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/PostCard";
import { ShareLinks } from "@/components/ShareLinks";
import { getAllPosts, getPost, getRelated } from "@/lib/posts";
import { formatDate, site, topicName } from "@/lib/site";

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
      ...(post.image ? { images: [{ url: post.image, width: 1200, height: 675 }] } : {}),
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
  const related = getRelated(post);
  const image = post.image ? new URL(post.image, site.url).toString() : `${url}/opengraph-image`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.summary,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          image: [image],
          author: [{ "@type": !post.author && !process.env.NEXT_PUBLIC_AUTHOR_NAME ? "Organization" : "Person", name: author, url: `${site.url}/about` }],
          publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: `${site.url}/icon.svg` } },
          mainEntityOfPage: url,
          keywords: post.tags.join(", "),
          isBasedOn: post.sources,
        }}
      />
      <article className="mx-auto max-w-[44rem]">
        <header>
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            {post.tags[0] && (
              <Link href={`/topics/${post.tags[0]}`} className="text-[var(--dw-blue-text)] hover:underline">
                {topicName(post.tags[0])}
              </Link>
            )}
          </p>
          <h1 className="mt-2 font-serif text-[2.1rem] font-semibold leading-[1.15] tracking-tight sm:text-5xl">
            {post.title}
          </h1>
          {post.summary && <p className="mt-4 text-xl leading-relaxed text-zinc-600 dark:text-zinc-400">{post.summary}</p>}
          <p className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-sm text-zinc-500">
            <span>By <Link href="/about" className="text-foreground hover:underline">{author}</Link></span>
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
          </p>
        </header>

        <div className="post-body mt-8" dangerouslySetInnerHTML={{ __html: post.html }} />

        <AdSlot client={site.adsenseClient} slot={site.adSlots.inArticle} />

        {post.sources.length > 0 && (
          <section className="mt-12 rounded-xl bg-[var(--dw-surface-2)] p-5 text-sm">
            <h2 className="font-semibold">Sources</h2>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-zinc-600 dark:text-zinc-400">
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

        <div className="dw-share mt-8 flex flex-col gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
          <ShareLinks url={url} title={post.title} />
          <a
            href={`https://www.google.com/preferences/favorites?q=${hostOf(site.url)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-600 underline hover:text-foreground dark:text-zinc-400"
          >
            See more of {site.name} on Google: add us to your favourites
          </a>
          {post.tags.length > 0 && (
            <ul className="flex flex-wrap gap-2 text-sm">
              {post.tags.map((t) => (
                <li key={t}>
                  <Link href={`/topics/${t}`} className="rounded-full bg-[var(--dw-surface-2)] px-3 py-1 hover:underline">
                    {topicName(t)}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section aria-label="More charts" className="mx-auto mt-20 max-w-6xl border-t border-zinc-200 pt-10 dark:border-zinc-800">
          <h2 className="font-serif text-2xl font-semibold">More charts</h2>
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
