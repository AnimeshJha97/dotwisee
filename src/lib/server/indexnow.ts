import { site } from "@/lib/site";
import { postIndex, today } from "./request";

// IndexNow tells Bing and other search engines about new pages straight away (Google doesn't take part).
// The key isn't a secret: search engines check it against public/<key>.txt to confirm we own the site.
const KEY = "09bc5a89b5cb4a4448a21a83ad3a00e7";

/** Sends the pages that are new since yesterday, or were updated in the last three days. Called once a day by /api/notify. */
export async function pingIndexNow(opts: { dryRun?: boolean } = {}) {
  // Previews and local runs must not announce the live site's pages.
  if (process.env.VERCEL_ENV !== "production") return { status: "skipped", reason: "not production" } as const;
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  const lately = new Date(Date.now() - 3 * 86_400_000).toISOString().slice(0, 10);
  const fresh = postIndex().filter((p) => !p.draft && p.date <= today() && (p.date >= yesterday || p.updated >= lately));
  if (!fresh.length) return { status: "nothing-new" } as const;
  const tags = new Set(fresh.flatMap((p) => p.tags));
  const urlList = [
    ...fresh.map((p) => `${site.url}/posts/${p.slug}`),
    site.url,
    `${site.url}/posts`,
    ...[...tags].map((t) => `${site.url}/topics/${t}`),
  ];
  if (opts.dryRun) return { status: "dry-run", urls: urlList } as const;
  try {
    const r = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: new URL(site.url).host, key: KEY, keyLocation: `${site.url}/${KEY}.txt`, urlList }),
      signal: AbortSignal.timeout(10_000),
    });
    return { status: r.ok ? "sent" : "failed", code: r.status, urls: urlList.length } as const;
  } catch (e) {
    return { status: "failed", error: String(e) } as const;
  }
}
