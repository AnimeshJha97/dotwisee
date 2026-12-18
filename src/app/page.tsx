import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts();
  return (
    <div>
      <section className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">The world, one chart at a time.</h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          Short data stories that show how countries compare, and where India stands.
        </p>
      </section>
      <ul className="space-y-8">
        {posts.map((p) => (
          <li key={p.slug}>
            <time className="text-xs uppercase tracking-wide text-zinc-500">{p.date}</time>
            <h2 className="mt-1 text-xl font-semibold">
              <Link href={`/posts/${p.slug}`} className="hover:text-sky-600">
                {p.title}
              </Link>
            </h2>
            <p className="mt-1 text-zinc-600 dark:text-zinc-400">{p.summary}</p>
          </li>
        ))}
        {posts.length === 0 && <li className="text-zinc-500">First charts are on the way.</li>}
      </ul>
    </div>
  );
}
