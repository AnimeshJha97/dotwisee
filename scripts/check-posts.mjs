// Checks every post before it is committed: frontmatter fields and chart blocks.
// Usage: npm run check            (all posts)
//        npm run check -- my-slug (one post)
// Exits with code 1 and a list of problems if anything is wrong.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { parseChart } from "../src/lib/chart.ts";

const dir = path.join(process.cwd(), "content", "posts");
const only = process.argv.slice(2);
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md") && (only.length === 0 || only.includes(f.replace(/\.md$/, ""))));
const problems = [];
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
  if (data.updated !== undefined && !dateRe.test(d(data.updated))) problems.push(`${where}: updated must be "YYYY-MM-DD"`);
  if (!data.summary) problems.push(`${where}: missing summary`);
  if (!Array.isArray(data.tags) || data.tags.length === 0) problems.push(`${where}: tags must be a non-empty list`);
  if (!Array.isArray(data.sources)) problems.push(`${where}: sources must be a list (use [] only for non-data posts)`);
  if (data.title) {
    const key = String(data.title).toLowerCase().trim();
    if (titles.has(key)) problems.push(`${where}: same title as content/posts/${titles.get(key)}`);
    titles.set(key, f);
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

if (problems.length) {
  console.error(`✗ ${problems.length} problem(s):\n` + problems.map((p) => `  - ${p}`).join("\n"));
  process.exit(1);
}
console.log(`✓ ${files.length} post(s) OK`);
