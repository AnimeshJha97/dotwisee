"use client";

import { useEffect, useMemo, useState } from "react";
import { topics } from "@/lib/site";

export type FilterItem = { slug: string; tags: string[]; text: string };

const plain = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");

/**
 * Search box and topic buttons for the full list of charts. The cards themselves are server-rendered
 * (`children`, one <li data-slug> each), so the list is complete without JavaScript; this only hides the ones
 * that don't match. Reads ?q= and ?topic= so searches can be linked.
 */
export function PostFilter({ items, children }: { items: FilterItem[]; children: React.ReactNode }) {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState("");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the page is static, so the address is only known here
    setQ(p.get("q") ?? "");
    setTopic(topics.some((t) => t.tag === p.get("topic")) ? p.get("topic")! : "");
  }, []);

  const index = useMemo(() => items.map((i) => ({ ...i, text: plain(i.text) })), [items]);
  const words = plain(q).split(/\s+/).filter(Boolean);
  const shown = index.filter((i) => (!topic || i.tags.includes(topic)) && words.every((w) => i.text.includes(w)));
  const filtering = words.length > 0 || topic !== "";

  function update(nextQ: string, nextTopic: string) {
    setQ(nextQ);
    setTopic(nextTopic);
    const p = new URLSearchParams();
    if (nextQ.trim()) p.set("q", nextQ.trim());
    if (nextTopic) p.set("topic", nextTopic);
    const s = p.toString();
    window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
  }

  // Only the matching cards stay; the style rule avoids re-rendering 80 cards on every key press.
  const css = filtering
    ? `#charts>li{display:none}${shown.length ? `${shown.map((i) => `#charts>li[data-slug="${i.slug}"]`).join(",")}{display:block}` : ""}`
    : "";

  return (
    <>
      <div className="card p-4 sm:p-5">
        <label htmlFor="q" className="sr-only">Search the charts</label>
        <input
          id="q"
          type="search"
          value={q}
          onChange={(e) => update(e.target.value, topic)}
          placeholder="Search a country or a topic, such as Brazil or inflation"
          className="w-full rounded-full border border-[var(--line)] bg-[var(--background)] px-5 py-3 text-base outline-none placeholder:text-zinc-500 focus:border-[var(--dw-blue)] focus:bg-white"
        />
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
          {[{ tag: "", name: "All", color: "#191919", tint: "#eceae4" }, ...topics].map((t) => {
            const on = topic === t.tag;
            return (
              <button
                key={t.tag || "all"}
                type="button"
                aria-pressed={on}
                onClick={() => update(q, t.tag)}
                className="rounded-full px-4 py-2 text-sm font-semibold transition-colors"
                style={on ? { background: t.color, color: "#fff" } : { background: t.tint, color: t.color }}
              >
                {t.name}
              </button>
            );
          })}
        </div>
      </div>
      <p className="mt-5 text-sm text-zinc-600" aria-live="polite">
        {filtering ? `${shown.length} of ${items.length} charts` : `${items.length} charts, newest first`}
      </p>
      {filtering && shown.length === 0 && (
        <div className="card mt-4 p-8 text-zinc-700">
          <p>No chart matches that yet.</p>
          <button type="button" onClick={() => update("", "")} className="mt-3 font-semibold text-[var(--dw-blue-text)] hover:underline">
            Show all charts
          </button>
        </div>
      )}
      {css && <style>{css}</style>}
      {children}
    </>
  );
}
