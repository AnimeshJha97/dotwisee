"use client";

import { useCallback, useEffect, useState } from "react";

const key = (slug: string) => `dw-like:${slug}`;
const EVT = "dw-like";

type State = { count: number; liked: boolean; enabled: boolean };

/** Heart button for a post. Two copies on one page stay in step. */
export function LikeButton({ slug, size = "md" }: { slug: string; size?: "md" | "lg" }) {
  const [s, setS] = useState<State>({ count: 0, liked: false, enabled: false });
  const [pop, setPop] = useState(false);

  useEffect(() => {
    let off = false;
    fetch(`/api/like?slug=${encodeURIComponent(slug)}`)
      .then((r) => r.json())
      .then((d: { count?: number; enabled?: boolean }) => {
        let liked = false;
        try {
          liked = localStorage.getItem(key(slug)) === "1";
        } catch {}
        if (!off) setS({ count: d.count ?? 0, liked, enabled: Boolean(d.enabled) });
      })
      .catch(() => {});
    const onSync = (e: Event) => {
      const d = (e as CustomEvent<State & { slug: string }>).detail;
      if (d.slug === slug) setS({ count: d.count, liked: d.liked, enabled: true });
    };
    window.addEventListener(EVT, onSync);
    return () => {
      off = true;
      window.removeEventListener(EVT, onSync);
    };
  }, [slug]);

  const toggle = useCallback(async () => {
    const liked = !s.liked;
    const next = { count: Math.max(0, s.count + (liked ? 1 : -1)), liked, enabled: true };
    window.dispatchEvent(new CustomEvent(EVT, { detail: { ...next, slug } }));
    if (liked) {
      setPop(true);
      setTimeout(() => setPop(false), 400);
    }
    try {
      if (liked) localStorage.setItem(key(slug), "1");
      else localStorage.removeItem(key(slug));
    } catch {}
    try {
      const r = await fetch("/api/like", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, liked }),
      });
      const d = (await r.json()) as { count?: number };
      if (r.ok && typeof d.count === "number") {
        window.dispatchEvent(new CustomEvent(EVT, { detail: { count: d.count, liked, enabled: true, slug } }));
      }
    } catch {
      /* keep the optimistic count */
    }
  }, [s, slug]);

  if (!s.enabled) return null;
  const big = size === "lg";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={s.liked}
      aria-label={s.liked ? "Unlike this chart" : "Like this chart"}
      title={s.liked ? "You liked this" : "Like this chart"}
      className={`group inline-flex items-center gap-1.5 rounded-full border font-medium transition-colors ${
        big ? "px-4 py-1.5 text-sm" : "px-3 py-1 text-sm"
      } ${s.liked ? "border-rose-200 bg-rose-50 text-rose-700" : "border-zinc-300 text-zinc-700 hover:border-rose-300 hover:text-rose-700"}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`${big ? "h-5 w-5" : "h-4 w-4"} transition-transform ${pop ? "scale-125" : ""}`}
        fill={s.liked ? "#e11d48" : "none"}
        stroke={s.liked ? "#e11d48" : "currentColor"}
        strokeWidth="2"
        strokeLinejoin="round"
      >
        <path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 4 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.7 1.1-1.6 2.7-2.7 4.7-2.7 3.3 0 5.7 3.1 4.5 6.6-1.7 4.8-9.2 9.4-9.2 9.4z" />
      </svg>
      {(s.count > 0 || big) && <span className="tabular-nums">{s.count > 0 ? s.count.toLocaleString("en") : "Like"}</span>}
      {big && s.count > 0 && <span className="sr-only">likes</span>}
    </button>
  );
}
