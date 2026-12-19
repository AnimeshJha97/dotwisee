import type { ReactNode } from "react";

/** Simple wrapper for the static pages (About, Privacy...). */
export function Prose({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <div className="card mx-auto max-w-3xl px-5 py-8 sm:px-12 sm:py-12">
      <h1 className="font-serif text-4xl font-bold tracking-tight">{title}</h1>
      {intro && <p className="mt-3 text-lg text-zinc-600">{intro}</p>}
      <div className="post-body mt-8">{children}</div>
    </div>
  );
}
