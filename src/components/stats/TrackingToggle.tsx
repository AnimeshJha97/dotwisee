"use client";

import { useSyncExternalStore } from "react";

const KEY = "dw-no-track";
const listeners = new Set<() => void>();

function read(): boolean {
  try {
    // Signing in to the stats page turns your own tracking off by default.
    if (localStorage.getItem(KEY) === null) localStorage.setItem(KEY, "1");
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

/** Lets the owner keep their own visits out of the numbers, on this browser. */
export function TrackingToggle() {
  const off = useSyncExternalStore(subscribe, read, () => null);
  if (off === null) return null;
  return (
    <label className="flex items-center gap-2 text-sm text-zinc-600">
      <input
        type="checkbox"
        checked={off}
        onChange={(e) => {
          localStorage.setItem(KEY, e.target.checked ? "1" : "0");
          listeners.forEach((l) => l());
        }}
      />
      Don&apos;t count my own visits on this browser
    </label>
  );
}
