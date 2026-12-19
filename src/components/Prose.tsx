import type { ReactNode } from "react";

/** Simple wrapper for the static pages (About, Privacy...). */
export function Prose({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-serif text-4xl font-semibold tracking-tight">{title}</h1>
      {intro && <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">{intro}</p>}
      <div className="post-body mt-8">{children}</div>
    </div>
  );
}
