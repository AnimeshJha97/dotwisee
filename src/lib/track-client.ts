// Browser side of the visit statistics. Nothing is stored on the reader's device
// except an opt-out flag the site owner sets for their own visits.

const ENDPOINT = "/api/track";

export function trackingOff(): boolean {
  try {
    return localStorage.getItem("dw-no-track") === "1";
  } catch {
    return false;
  }
}

export function send(data: Record<string, unknown>) {
  if (typeof window === "undefined" || trackingOff()) return;
  const body = JSON.stringify(data);
  try {
    if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, new Blob([body], { type: "text/plain" }))) return;
  } catch {
    /* fall through */
  }
  fetch(ENDPOINT, { method: "POST", body, keepalive: true, headers: { "Content-Type": "text/plain" } }).catch(() => {});
}

/** Record a reader action, e.g. trackEvent("share", "x"). */
export function trackEvent(name: string, detail?: string) {
  send({ t: "event", name, slug: postSlug(location.pathname), detail });
}

export function postSlug(pathname: string): string | null {
  const m = pathname.match(/^\/posts\/([a-z0-9-]+)\/?$/);
  return m ? m[1] : null;
}
