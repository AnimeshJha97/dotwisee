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
  if (!Array.isArray(data.sources)) problems.push(`${where}: sources must be a list (use [] only for non-data posts)`);
  // Search snippets: Google shows about 60 characters of a title and 160 of a description.
  if (data.title && String(data.title).length > 70) warnings.push(`${where}: title is ${String(data.title).length} characters; Google cuts titles after about 60`);
  if (data.summary && String(data.summary).length > 170) warnings.push(`${where}: summary is ${String(data.summary).length} characters; Google cuts descriptions after about 160`);
  if (data.summary && String(data.summary).length < 70) warnings.push(`${where}: summary is short (${String(data.summary).length} characters); 120–160 works best in search results`);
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
