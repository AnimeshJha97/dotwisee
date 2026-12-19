"use client";

import { useEffect, useRef } from "react";
import { site } from "@/lib/site";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

type Kind = "sidebar" | "wide";

/**
 * A Google AdSense unit. Ads are only ever placed outside the article text:
 * the desktop sidebar, after the article, and at the bottom of the homepage.
 * Renders nothing until NEXT_PUBLIC_ADSENSE_CLIENT and the slot id are set,
 * or a dashed placeholder when NEXT_PUBLIC_AD_PREVIEW=1.
 */
export function AdSlot({ slot, kind, className = "" }: { slot: string; kind: Kind; className?: string }) {
  const ref = useRef<HTMLModElement>(null);
  const client = site.adsenseClient;
  const live = Boolean(client && slot);
  useEffect(() => {
    if (!live || !ref.current || ref.current.dataset.adStatus) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ad blockers throw here; ignore */
    }
  }, [live]);

  if (!live && !site.adPreview) return null;
  return (
    <aside className={`dw-ad dw-ad--${kind} ${live ? "" : "dw-ad-preview"} ${className}`} aria-label="Advertisement">
      <span className="dw-ad-label">Advertisement</span>
      <div className="dw-ad-box">
        {live ? (
          <ins
            ref={ref}
            className="adsbygoogle"
            style={{ display: "block", width: "100%" }}
            data-ad-client={client}
            data-ad-slot={slot}
            data-ad-format={kind === "sidebar" ? "vertical" : "horizontal"}
            data-full-width-responsive="true"
          />
        ) : (
          <span>Ad space · {kind === "sidebar" ? "300 × 600" : "responsive banner"}</span>
        )}
      </div>
    </aside>
  );
}
