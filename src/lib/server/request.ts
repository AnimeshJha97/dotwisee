import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { NextRequest } from "next/server";
import { site } from "@/lib/site";

/** Secret used to sign cookies and salt visitor hashes. Set CRON_SECRET in Vercel. */
export function secret(label: string): string {
  const base = process.env.CRON_SECRET || process.env.ADMIN_PASSWORD || "dotwisee-dev-secret";
  return crypto.createHmac("sha256", base).update(label).digest("hex");
}

export function today(d = new Date()): string {
  return d.toISOString().slice(0, 10);
}

function clientIp(req: NextRequest): string {
  return (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "0.0.0.0";
}

/**
 * A visitor id that changes every day and can't be reversed: a hash of the IP address and
 * browser with a secret daily salt. Nothing is stored on the reader's device, so no cookie banner is needed.
 */
export function visitorHash(req: NextRequest, day = today()): string {
  const ua = req.headers.get("user-agent") ?? "";
  return crypto.createHmac("sha256", secret(`visitor:${day}`)).update(`${clientIp(req)}|${ua}`).digest("base64url").slice(0, 22);
}

export function country(req: NextRequest): string | null {
  const c = req.headers.get("x-vercel-ip-country");
  return c && /^[A-Z]{2}$/.test(c) ? c : null;
}

export function device(req: NextRequest): "mobile" | "tablet" | "desktop" {
  const ua = req.headers.get("user-agent") ?? "";
  if (/iPad|Tablet|PlayBook|Silk|(Android(?!.*Mobile))/i.test(ua)) return "tablet";
  if (/Mobi|iPhone|iPod|Android|Opera Mini|IEMobile/i.test(ua)) return "mobile";
  return "desktop";
}

export function isBot(req: NextRequest): boolean {
  const ua = req.headers.get("user-agent") ?? "";
  return !ua || /bot|crawl|spider|slurp|preview|headless|lighthouse|pingdom|monitor|curl|wget|python|axios|node-fetch|facebookexternalhit|embedly|vercel/i.test(ua);
}

/** Rejects requests sent from other websites. */
export function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin") ?? req.headers.get("referer");
  if (!origin) return false;
  try {
    const host = new URL(origin).host;
    return host === req.headers.get("host") || host === new URL(site.url).host;
  } catch {
    return false;
  }
}

export type PostInfo = { slug: string; title: string; date: string; updated: string; summary: string; tags: string[]; draft: boolean };

let postCache: { at: number; posts: PostInfo[] } | null = null;

/** Light-weight list of every post file (frontmatter only), for server routes and the stats page. */
export function postIndex(): PostInfo[] {
  if (postCache && Date.now() - postCache.at < 60_000) return postCache.posts;
  const dir = path.join(process.cwd(), "content", "posts");
  let files: string[] = [];
  try {
    files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
  } catch {
    files = [];
  }
  const posts = files.map((f) => {
    const { data } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
    const day = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? ""));
    const date = day(data.date);
    return {
      slug: f.replace(/\.md$/, ""),
      title: String(data.title ?? f),
      date,
      updated: day(data.updated),
      summary: String(data.summary ?? ""),
      tags: Array.isArray(data.tags) ? data.tags.map((t: unknown) => String(t).trim().toLowerCase().replace(/\s+/g, "-")) : [],
      draft: Boolean(data.draft),
    };
  });
  posts.sort((a, b) => (a.date < b.date ? 1 : -1));
  postCache = { at: Date.now(), posts };
  return posts;
}

export function isKnownSlug(slug: unknown): slug is string {
  return typeof slug === "string" && /^[a-z0-9-]{1,120}$/.test(slug) && postIndex().some((p) => p.slug === slug);
}
