"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { postSlug, send, trackEvent, trackingOff } from "@/lib/track-client";

const SKIP = /^\/(admin|stats|api|unsubscribe)(\/|$)/;
const IDLE_MS = 60_000; // no input for a minute and the clock stops
const PING_EVERY = 10_000;

function newId(): string {
  return (crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`).replace(/[^\w-]/g, "");
}

/**
 * Counts page views, time on page (only while the tab is visible and the reader is active)
 * and how far they scrolled. Sends small beacons to /api/track.
 */
export function Tracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || SKIP.test(pathname) || trackingOff()) return;
    const id = newId();
    const params = new URLSearchParams(location.search);
    const ref = document.referrer && !document.referrer.startsWith(location.origin) ? document.referrer : "";
    send({ t: "view", id, path: pathname, slug: postSlug(pathname), ref, utm: params.get("utm_source") || params.get("ref") || "" });

    let active = 0;
    let since = document.visibilityState === "visible" ? performance.now() : 0;
    let lastInput = performance.now();
    let maxScroll = 0;
    let lastSent = -1;

    const tick = () => {
      const now = performance.now();
      if (since) {
        // Count time up to the last input plus the idle allowance, so a tab left open doesn't add up.
        const until = Math.min(now, lastInput + IDLE_MS);
        if (until > since) active += until - since;
        since = document.visibilityState === "visible" ? now : 0;
      }
    };
    const measureScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? (window.scrollY / h) * 100 : 100;
      if (pct > maxScroll) maxScroll = Math.min(100, pct);
    };
    const flush = () => {
      tick();
      const ms = Math.round(active);
      if (ms === lastSent) return;
      lastSent = ms;
      send({ t: "ping", id, ms, scroll: Math.round(maxScroll) });
    };
    const onInput = () => {
      const now = performance.now();
      if (since && now - lastInput > IDLE_MS) {
        tick();
        since = now; // reader came back after being idle
      }
      lastInput = now;
    };
    const onScroll = () => {
      onInput();
      measureScroll();
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") flush();
      else {
        since = performance.now();
        lastInput = since;
      }
    };
    const onClick = (e: MouseEvent) => {
      onInput();
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (a?.hasAttribute("download")) trackEvent("download_image");
      else if (a && a.host && a.host !== location.host && !a.dataset.track) trackEvent("outbound", a.hostname.replace(/^www\./, ""));
    };

    measureScroll();
    const timer = window.setInterval(flush, PING_EVERY);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onInput, { passive: true });
    window.addEventListener("pointermove", onInput, { passive: true });
    window.addEventListener("keydown", onInput);
    document.addEventListener("click", onClick, true);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", flush);
    return () => {
      flush();
      window.clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onInput);
      window.removeEventListener("pointermove", onInput);
      window.removeEventListener("keydown", onInput);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", flush);
    };
  }, [pathname]);

  return null;
}
