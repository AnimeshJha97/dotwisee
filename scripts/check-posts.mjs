// Checks every post before it is committed: frontmatter fields and chart blocks.
// Usage: npm run check            (all posts)
//        npm run check -- my-slug (one post)
// Exits with code 1 and a list of problems if anything is wrong.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { parseChart, repairEscapedCharts } from "../src/lib/chart.ts";

const dir = path.join(process.cwd(), "content", "posts");
const only = process.argv.slice(2);
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md") && (only.length === 0 || only.includes(f.replace(/\.md$/, ""))));
const problems = [];
const warnings = [];
const slugRe = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const dateRe = /^\d{4}-\d{2}-\d{2}$/;
const titles = new Map();
// Hard rule (Animesh, 30 Dec 2026): every data post published from this date on, current or history, must run up to
// the current year. Older posts keep the rule they were published under.
const LATEST_RULE_FROM = "2026-12-31";
/** Oldest acceptable data year for a post published on `day` ("YYYY-MM-DD"). January to March may still use last year. */
const requiredYear = (day) => Number(day.slice(0, 4)) - (Number(day.slice(5, 7)) <= 3 ? 1 : 0);
const artNames = new Set(["none", ...fs.readdirSync(path.join(process.cwd(), "src", "art")).filter((f) => f.endsWith(".png")).map((f) => f.slice(0, -4))]);

for (const f of files) {
  const slug = f.replace(/\.md$/, "");
  const where = `content/posts/${f}`;
  const raw = fs.readFileSync(path.join(dir, f), "utf8");
  let data, content;
  try {
    ({ data, content } = matter(raw));
  } catch (e) {
    problems.push(`${where}: frontmatter is not valid YAML: ${e.message}`);
    continue;
  }
  const d = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? ""));
  if (!slugRe.test(slug)) problems.push(`${where}: file name should be lowercase-words-with-dashes`);
  if (!data.title) problems.push(`${where}: missing title`);
  if (!dateRe.test(d(data.date))) problems.push(`${where}: date must be "YYYY-MM-DD"`);
  if (data.updated !== undefined && data.updated !== "" && data.updated !== null && !dateRe.test(d(data.updated))) problems.push(`${where}: updated must be "YYYY-MM-DD"`);
  if (!data.summary) problems.push(`${where}: missing summary`);
  if (!Array.isArray(data.tags) || data.tags.length === 0) problems.push(`${where}: tags must be a non-empty list`);
  if (data.art !== undefined && data.art !== null) {
    const art = Array.isArray(data.art) ? data.art.map(String) : [String(data.art)];
    const unknown = art.filter((a) => !artNames.has(a));
    if (unknown.length) problems.push(`${where}: art ${unknown.map((a) => `"${a}"`).join(", ")} is not in src/art/ (names: ${[...artNames].join(", ")})`);
    if (art.length > 2) warnings.push(`${where}: art lists ${art.length} pictures; only the first two are drawn`);
  }
  if (!Array.isArray(data.sources)) problems.push(`${where}: sources must be a list (use [] only for non-data posts)`);
  // Search snippets: Google shows about 60 characters of a title and 160 of a description.
  if (data.title && String(data.title).length > 70) warnings.push(`${where}: title is ${String(data.title).length} characters; Google cuts titles after about 60`);
  if (data.summary && String(data.summary).length > 170) warnings.push(`${where}: summary is ${String(data.summary).length} characters; Google cuts descriptions after about 160`);
  if (data.summary && String(data.summary).length < 70) warnings.push(`${where}: summary is short (${String(data.summary).length} characters); 120–160 works best in search results`);
  // Freshness rule (Animesh, 19 Dec 2026): a post is either history or current facts. Current facts must use the
  // latest data: the publish year, or at the oldest the year before (the newest full year most sources have).
  // Older data is rejected. See docs/DAILY_TASK.md §0.
  const isDataPost = Array.isArray(data.sources) && data.sources.length > 0;
  const published = d(data.updated || data.date);
  if (isDataPost && dateRe.test(published) && published >= LATEST_RULE_FROM) {
    const need = requiredYear(published);
    const dy = Number(data.dataYear);
    if (Number.isInteger(dy) && dy < need) problems.push(`${where}: old data: a post published on ${published} needs data up to ${need}, not ${dy}, whether it is current or history. Find a source that has ${need} (python3 data/_lib/newest.py <owid-slug>), or pick another topic`);
    // dataYear is typed by hand, so compare it with the year the fetch script computed.
    let computed;
    try {
      computed = Number(JSON.parse(fs.readFileSync(path.join(process.cwd(), "data", slug, "chart.json"), "utf8")).year);
    } catch {
      computed = NaN;
    }
    if (!Number.isInteger(computed)) problems.push(`${where}: data/${slug}/chart.json must exist and have a "year" (the newest year in the data), so the data year can be verified`);
    else if (computed !== dy) problems.push(`${where}: dataYear is ${dy} but the newest year in data/${slug}/chart.json is ${computed}`);
  }
  if (isDataPost) {
    const year = Number(d(data.updated || data.date).slice(0, 4));
    const dy = Number(data.dataYear);
    if (data.kind !== "current" && data.kind !== "history") problems.push(`${where}: kind must be "current" (today's facts) or "history" (how something changed over time)`);
    if (!Number.isInteger(dy) || dy < 1000) problems.push(`${where}: dataYear must be the year the headline numbers are for, e.g. 2026`);
    else if (data.kind === "current") {
      if (dy < year - 1) problems.push(`${where}: stale data: a current-facts post published in ${year} needs ${year} data (or ${year - 1} if no source has ${year} yet), not ${dy}. Find newer data, make it a history post, or pick another topic`);
      if (data.title && !String(data.title).includes(String(dy))) problems.push(`${where}: a current-facts title must say the data year (${dy})`);
      const now = new Date().getUTCFullYear();
      if (dy < now - 1 && dy >= year - 1) warnings.push(`${where}: uses ${dy} data, which is now out of date; refresh it with newer data`);
    }
  }
  // Related links and questions (SEO). Every number in an answer must already be in the post, so answers
  // can't introduce a figure that didn't come from the data. See docs/POSTING.md §4b.
  const related = data.related ?? [];
  if (!Array.isArray(related)) problems.push(`${where}: related must be a list of post slugs`);
  else {
    for (const r of related.map(String)) {
      if (r === slug) problems.push(`${where}: related lists the post itself`);
      else if (!fs.existsSync(path.join(dir, `${r}.md`))) problems.push(`${where}: related post "${r}" does not exist`);
    }
    if (isDataPost && related.length < 2) warnings.push(`${where}: list 2 to 4 related posts in related:`);
  }
  const faq = data.faq ?? [];
  if (!Array.isArray(faq)) problems.push(`${where}: faq must be a list of { q, a }`);
  else {
    const numbers = (s) => (String(s).match(/\d[\d,]*(?:\.\d+)?/g) ?? []).map((n) => Number(n.replace(/,/g, "")));
    const known = new Set(numbers(`${data.title} ${data.summary} ${content}`));
    for (const f of faq) {
      if (!f?.q || !f?.a) {
        problems.push(`${where}: every faq entry needs q and a`);
        continue;
      }
      if (!String(f.q).trim().endsWith("?")) problems.push(`${where}: faq question should end with "?": ${f.q}`);
      const unknown = numbers(f.a).filter((n) => !known.has(n));
      if (unknown.length) problems.push(`${where}: faq answer to "${f.q}" uses ${unknown.join(", ")}, which is not in the post. Use only numbers from the post's text or charts`);
    }
    if (isDataPost && faq.length < 2) warnings.push(`${where}: answer 2 or 3 common questions in faq:`);
  }
  if (data.image && !/^(\/|https:\/\/)/.test(String(data.image))) problems.push(`${where}: image must be a /path in public/ or an https URL`);
  if (data.title) {
    const key = String(data.title).toLowerCase().trim();
    if (titles.has(key)) problems.push(`${where}: same title as content/posts/${titles.get(key)}`);
    titles.set(key, f);
  }
  if (repairEscapedCharts(content) !== content) {
    warnings.push(`${where}: a chart block was escaped by the CMS rich-text editor; the site repairs it, but edit the body in Markdown mode`);
    content = repairEscapedCharts(content);
  }
  const blocks = [...content.matchAll(/^```chart[^\n]*\n([\s\S]*?)^```/gm)];
  blocks.forEach((m, i) => {
    try {
      parseChart(m[1]);
    } catch (e) {
      problems.push(`${where}: chart ${i + 1}: ${e.message}`);
    }
  });
}

if (warnings.length) console.warn(`! ${warnings.length} note(s):\n` + warnings.map((w) => `  - ${w}`).join("\n"));
if (problems.length) {
  console.error(`✗ ${problems.length} problem(s):\n` + problems.map((p) => `  - ${p}`).join("\n"));
  process.exit(1);
}
console.log(`✓ ${files.length} post(s) OK`);
