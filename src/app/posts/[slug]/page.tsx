import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/posts";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/posts/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function PostPage({ params }: PageProps<"/posts/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  return (
    <article>
      <time className="text-xs uppercase tracking-wide text-zinc-500">{post.date}</time>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">{post.title}</h1>
      <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">{post.summary}</p>
      <div className="post-body mt-8" dangerouslySetInnerHTML={{ __html: post.html }} />
      {post.sources && post.sources.length > 0 && (
        <section className="mt-10 border-t border-zinc-200 pt-4 text-sm dark:border-zinc-800">
          <h2 className="font-semibold">Sources</h2>
          <ul className="mt-2 list-disc pl-5 text-zinc-600 dark:text-zinc-400">
            {post.sources.map((s) => (
              <li key={s}>
                <a href={s} className="underline" rel="noopener noreferrer">{s}</a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
