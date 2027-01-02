import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import { ChartError, parseChart, renderChart, repairEscapedCharts, type ChartSpec } from "./chart";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
// Local design previews only: INCLUDE_EXAMPLES=1 also loads content/examples/.
const EXAMPLES_DIR = path.join(process.cwd(), "content", "examples");
const includeExamples = process.env.INCLUDE_EXAMPLES === "1";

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
  /** Photo scene behind the preview images (a file name in src/scenes/), from `scene:`; unset = picked from the title. */
  scene?: string;
  /** Short headline printed on the share image, from `poster:`; unset = the title. */
  poster?: string;
  /** "current" = today's facts (must use the latest data), "history" = how something changed over time. */
  kind?: "current" | "history";
  /** Year the headline numbers are for, e.g. 2025. Shown as a "2025 data" badge. */
  dataYear?: number;
  /** Day the data was last compared with its source, from `checked:`. Shown with the data year. */
  checked?: string;
  draft: boolean;
  /** Hand-picked slugs of closely related posts, from `related:`. Linked inside the article. */
  related: string[];
  /** Questions readers search for, answered in one or two sentences, from `faq:`. */
  faq: { q: string; a: string }[];
  /** Every chart in the post, in order. */
  charts: ChartSpec[];
  /** First chart in the post, used for the card preview. */
  chart?: ChartSpec;
  /** The first chart, rendered. Shown right under the headline and on the homepage. */
  leadChartHtml?: string;
  /** Example post with made-up numbers (local previews only). */
  sample: boolean;
  readingMinutes: number;
};

export type Post = PostMeta & { html: string };

/** Anchor for a question heading, e.g. "Which country…?" → "which-country". */
export function questionId(q: string): string {
  return q.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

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
function renderMarkdown(body: string, slug: string): { html: string; charts: ChartSpec[]; lead?: string } {
  const charts: ChartSpec[] = [];
  let lead: string | undefined;
  const md = new Marked({
    renderer: {
      code({ text, lang }) {
        if ((lang ?? "").trim() !== "chart") return false;
        try {
          const spec = parseChart(text);
          charts.push(spec);
          const out = renderChart(spec);
          // The first chart is lifted out and shown right under the headline.
          if (charts.length === 1) {
            lead = out;
            return "";
          }
          return out;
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
  return { html, charts, lead };
}

type Parsed = { meta: PostMeta; html: string };

function readPostFile(dir: string, file: string): Parsed {
  const slug = file.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  const { data, content: original } = matter(raw);
  const content = repairEscapedCharts(original);
  const { html, charts, lead } = renderMarkdown(content, slug);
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
      scene: data.scene ? String(data.scene) : undefined,
      poster: data.poster ? String(data.poster) : undefined,
      kind: data.kind === "current" || data.kind === "history" ? data.kind : undefined,
      dataYear: Number.isInteger(Number(data.dataYear)) && data.dataYear ? Number(data.dataYear) : undefined,
      checked: data.checked ? dateStr(data.checked) : undefined,
      draft: data.draft === true,
      related: Array.isArray(data.related) ? data.related.map(String) : [],
      faq: Array.isArray(data.faq)
        ? data.faq.filter((f) => f?.q && f?.a).map((f) => ({ q: String(f.q), a: String(f.a) }))
        : [],
      charts,
      chart: charts[0],
      leadChartHtml: lead,
      sample: dir === EXAMPLES_DIR,
      readingMinutes: Math.max(1, Math.round(words / 220)),
    },
    html,
  };
}

let cache: Parsed[] | null = null;

function loadAll(): Parsed[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const dirs = includeExamples ? [POSTS_DIR, EXAMPLES_DIR] : [POSTS_DIR];
  const all = dirs.flatMap((dir) =>
    fs.existsSync(dir)
      ? fs
          .readdirSync(dir)
          .filter((f) => f.endsWith(".md"))
          .map((f) => readPostFile(dir, f))
      : [],
  );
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

/** The post's own `related:` picks, in order, leaving out any that aren't published. */
export function getPicked(post: PostMeta): PostMeta[] {
  const all = getAllPosts();
  return post.related.flatMap((slug) => all.find((p) => p.slug === slug && p.slug !== post.slug) ?? []);
}

/** Posts sharing the most tags with this one, then the newest. Leaves out the ones already linked in the article. */
export function getRelated(post: PostMeta, n = 3): PostMeta[] {
  return getAllPosts()
    .filter((p) => p.slug !== post.slug && !post.related.includes(p.slug))
    .map((p) => ({ p, score: p.tags.filter((t) => post.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score || (a.p.date < b.p.date ? 1 : -1))
    .slice(0, n)
    .map((x) => x.p);
}
