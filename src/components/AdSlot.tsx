"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * A Google AdSense unit. Renders nothing until NEXT_PUBLIC_ADSENSE_CLIENT and the
 * slot id are set in Vercel, so the site launches ad-free and switches on later.
 */
export function AdSlot({ client, slot, className = "" }: { client: string; slot: string; className?: string }) {
  const ref = useRef<HTMLModElement>(null);
  useEffect(() => {
    if (!client || !slot || !ref.current || ref.current.dataset.adStatus) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ad blockers throw here; ignore */
    }
  }, [client, slot]);
  if (!client || !slot) return null;
  return (
    <aside className={`dw-ad ${className}`} aria-label="Advertisement">
      <span className="dw-ad-label">Advertisement</span>
      <ins
        ref={ref}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
