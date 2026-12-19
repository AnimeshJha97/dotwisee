import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import { ChartError, parseChart, renderChart, type ChartSpec } from "./chart";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  updated?: string;
  summary: string;
  tags: string[];
  region?: string;
  sources: string[];
  author?: string;
  image?: string;
  draft: boolean;
  /** First chart in the post, used for the card preview. */
  chart?: ChartSpec;
  readingMinutes: number;
};

export type Post = PostMeta & { html: string };

export function normaliseTag(t: string): string {
  return t.trim().toLowerCase().replace(/\s+/g, "-");
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function dateStr(v: unknown): string {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return v ? String(v) : "";
}

/** Markdown → HTML, turning ```chart blocks into rendered charts. */
function renderMarkdown(body: string, slug: string): { html: string; charts: ChartSpec[] } {
  const charts: ChartSpec[] = [];
  const md = new Marked({
    renderer: {
      code({ text, lang }) {
        if ((lang ?? "").trim() !== "chart") return false;
        try {
          const spec = parseChart(text);
          charts.push(spec);
          return renderChart(spec);
        } catch (e) {
          if (e instanceof ChartError) {
            throw new Error(`content/posts/${slug}.md: chart ${charts.length + 1}: ${e.message}`);
          }
          throw e;
        }
      },
    },
  });
  const html = md.parse(body, { async: false });
  return { html, charts };
}

type Parsed = { meta: PostMeta; html: string };

function readPostFile(file: string): Parsed {
  const slug = file.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const { html, charts } = renderMarkdown(content, slug);
  const words = content.replace(/```[\s\S]*?```/g, "").split(/\s+/).filter(Boolean).length;
  return {
    meta: {
      slug,
      title: String(data.title ?? slug),
      date: dateStr(data.date),
      updated: data.updated ? dateStr(data.updated) : undefined,
      summary: String(data.summary ?? ""),
      tags: Array.isArray(data.tags) ? data.tags.map((t: unknown) => normaliseTag(String(t))) : [],
      region: data.region ? String(data.region) : undefined,
      sources: Array.isArray(data.sources) ? data.sources.map(String) : [],
      author: data.author ? String(data.author) : undefined,
      image: data.image ? String(data.image) : undefined,
      draft: data.draft === true,
      chart: charts[0],
      readingMinutes: Math.max(1, Math.round(words / 220)),
    },
    html,
  };
}

let cache: Parsed[] | null = null;

function loadAll(): Parsed[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const all = fs.existsSync(POSTS_DIR)
    ? fs
        .readdirSync(POSTS_DIR)
        .filter((f) => f.endsWith(".md"))
        .map(readPostFile)
    : [];
  cache = all;
  return all;
}

export function isPublished(p: PostMeta): boolean {
  return !p.draft && Boolean(p.date) && p.date <= today();
}

/** Published posts, newest first. Drafts and future-dated posts are left out. */
export function getAllPosts(): PostMeta[] {
  return loadAll()
    .map((p) => p.meta)
    .filter(isPublished)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
}

export function getPost(slug: string): Post | null {
  const p = loadAll().find((x) => x.meta.slug === slug);
  if (!p || !isPublished(p.meta)) return null;
  return { ...p.meta, html: p.html };
}

export function getPostsByTag(tag: string): PostMeta[] {
  return getAllPosts().filter((p) => p.tags.includes(tag));
}

export function getAllTags(): string[] {
  return [...new Set(getAllPosts().flatMap((p) => p.tags))].sort();
}

/** Posts sharing the most tags with this one, then the newest. */
export function getRelated(post: PostMeta, n = 3): PostMeta[] {
  return getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, score: p.tags.filter((t) => post.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score || (a.p.date < b.p.date ? 1 : -1))
    .slice(0, n)
    .map((x) => x.p);
}
