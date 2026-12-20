"use client";

import { useState } from "react";
import { postSlug, trackEvent } from "@/lib/track-client";

type Variant = "card" | "inline" | "footer";

/** "Get new charts by email" form. Sends a confirmation email first (double opt-in). */
export function SubscribeForm({ variant = "card" }: { variant?: Variant }) {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [started, setStarted] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState("busy");
    try {
      const r = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), website: form.get("website"), slug: postSlug(location.pathname) }),
      });
      const d = (await r.json()) as { ok?: boolean; message?: string };
      setMessage(d.message ?? (r.ok ? "Check your inbox to confirm." : "Something went wrong. Please try again."));
      setState(r.ok && d.ok ? "done" : "error");
    } catch {
      setMessage("Something went wrong. Please try again.");
      setState("error");
    }
  }

  const dark = variant === "footer";
  const heading =
    variant === "inline" ? "Liked this chart? Get the next one by email." : "New charts in your inbox";
  const blurb = "Free. At most one email a day, only when there are new charts. Leave any time.";

  return (
    <div
      className={
        variant === "card"
          ? "card p-5"
          : variant === "inline"
            ? "rounded-xl border border-[var(--line)] bg-[#eef4fc] p-5 sm:p-6"
            : ""
      }
    >
      <p className={`font-serif font-bold ${variant === "inline" ? "text-xl" : "text-lg"} ${dark ? "text-zinc-900" : ""}`}>{heading}</p>
      <p className="mt-1 text-sm text-zinc-600">{blurb}</p>
      {state === "done" ? (
        <p role="status" className="mt-3 rounded-lg bg-white px-3 py-2 text-sm font-medium text-emerald-800 ring-1 ring-emerald-200">
          {message}
        </p>
      ) : (
        <form onSubmit={onSubmit} className={`mt-3 flex gap-2 ${variant === "card" ? "flex-col" : "flex-col sm:flex-row"}`}>
          <label className="sr-only" htmlFor={`dw-sub-${variant}`}>Email address</label>
          <input
            id={`dw-sub-${variant}`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            onFocus={() => {
              if (!started) {
                setStarted(true);
                trackEvent("subscribe_form", variant);
              }
            }}
            className="min-w-0 flex-1 rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm outline-none focus:border-[var(--dw-blue)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--dw-blue)_25%,transparent)]"
          />
          {/* Left empty by people; bots fill it in. */}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <button
            type="submit"
            disabled={state === "busy"}
            className="rounded-full bg-[var(--dw-blue-text)] px-5 py-2 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-60"
          >
            {state === "busy" ? "Sending…" : "Subscribe free"}
          </button>
        </form>
      )}
      {state === "error" && <p role="alert" className="mt-2 text-sm text-rose-700">{message}</p>}
    </div>
  );
}
