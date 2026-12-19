// Copies the flag SVGs used by charts from node_modules/flag-icons into public/flags/ (git-ignored).
// Runs automatically before `npm run dev` and `npm run build`.
import fs from "node:fs";
import path from "node:path";

const from = path.join(process.cwd(), "node_modules", "flag-icons", "flags", "4x3");
const to = path.join(process.cwd(), "public", "flags");
fs.mkdirSync(to, { recursive: true });
let n = 0;
for (const f of fs.readdirSync(from)) {
  if (!/^[a-z]{2}\.svg$/.test(f)) continue;
  fs.copyFileSync(path.join(from, f), path.join(to, f));
  n++;
}
console.log(`copied ${n} flags to public/flags/`);
