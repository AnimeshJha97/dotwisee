// Charts written inside a post as a fenced ```chart block (YAML or JSON).
// Rendered on the server as plain HTML + SVG, so they show with JavaScript off
// and Google can read the numbers. A small client script adds hover tooltips.
// See docs/POSTING.md for the format.
import { load as loadYaml } from "js-yaml";
import { flagUrl, shortName } from "./countries.ts";

export type ChartType = "bar" | "column" | "line" | "dot";

export type Datum = { label: string; value: number };
export type Series = { name: string; values: (number | null)[] };

export type ChartSpec = {
  type: ChartType;
  title?: string;
  subtitle?: string;
  prefix: string;
  suffix: string;
  decimals?: number;
  compact: boolean;
  highlight: string[];
  source?: string;
  sourceUrl?: string;
  note?: string;
  sort: "desc" | "asc" | "none";
  data: Datum[];
  x: string[];
  series: Series[];
};

const TYPES: ChartType[] = ["bar", "column", "line", "dot"];

export class ChartError extends Error {}

function num(v: unknown, where: string): number {
  const n = typeof v === "string" ? Number(v.replace(/,/g, "")) : v;
  if (typeof n !== "number" || !Number.isFinite(n)) {
    throw new ChartError(`${where}: "${String(v)}" is not a number`);
  }
  return n;
}

function optStr(v: unknown): string | undefined {
  return v === undefined || v === null || v === "" ? undefined : String(v);
}

/** Parse and validate a chart block. Throws ChartError with a readable message. */
export function parseChart(source: string): ChartSpec {
  let raw: unknown;
  try {
    raw = loadYaml(source);
  } catch (e) {
    throw new ChartError(`chart block is not valid YAML/JSON: ${(e as Error).message}`);
  }
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    throw new ChartError("chart block must be an object with at least `type` and `data`");
  }
  const r = raw as Record<string, unknown>;
  const type = String(r.type ?? "bar") as ChartType;
  if (!TYPES.includes(type)) {
    throw new ChartError(`chart type "${type}" is not one of ${TYPES.join(", ")}`);
  }

  const spec: ChartSpec = {
    type,
    title: optStr(r.title),
    subtitle: optStr(r.subtitle),
    prefix: optStr(r.prefix) ?? "",
    suffix: optStr(r.suffix) ?? "",
    decimals: r.decimals === undefined ? undefined : num(r.decimals, "decimals"),
    compact: r.compact === true,
    highlight: [],
    source: optStr(r.source),
    sourceUrl: optStr(r.sourceUrl),
    note: optStr(r.note),
    sort: r.sort === "asc" || r.sort === "none" ? r.sort : "desc",
    data: [],
    x: [],
    series: [],
  };

  if (type === "line") {
    if (!Array.isArray(r.x) || r.x.length < 2) {
      throw new ChartError("line chart needs `x`: a list of at least 2 labels (years, months...)");
    }
    spec.x = r.x.map(String);
    if (!Array.isArray(r.series) || r.series.length === 0) {
      throw new ChartError("line chart needs `series`: a list of { name, values }");
    }
    spec.series = r.series.map((s, i) => {
      const so = s as Record<string, unknown>;
      if (!so || typeof so !== "object" || !Array.isArray(so.values)) {
        throw new ChartError(`series ${i + 1} needs \`name\` and \`values\``);
      }
      if (so.values.length !== spec.x.length) {
        throw new ChartError(
          `series "${so.name}" has ${so.values.length} values but x has ${spec.x.length}`,
        );
      }
      return {
        name: String(so.name ?? `Series ${i + 1}`),
        values: so.values.map((v, j) =>
          v === null || v === undefined || v === "" ? null : num(v, `series "${so.name}" value ${j + 1}`),
        ),
      };
    });
    if (spec.series.length > 8) throw new ChartError("line chart: at most 8 series");
  } else {
    if (!Array.isArray(r.data) || r.data.length === 0) {
      throw new ChartError(`${type} chart needs \`data\`: a list of { label, value } or [label, value]`);
    }
    spec.data = r.data.map((d, i) => {
      if (Array.isArray(d)) return { label: String(d[0]), value: num(d[1], `data row ${i + 1}`) };
      const o = d as Record<string, unknown>;
      if (!o || typeof o !== "object" || o.label === undefined) {
        throw new ChartError(`data row ${i + 1} needs a label and a value`);
      }
      return { label: String(o.label), value: num(o.value, `data row ${i + 1} (${o.label})`) };
    });
    if (spec.sort === "desc") spec.data.sort((a, b) => b.value - a.value);
    if (spec.sort === "asc") spec.data.sort((a, b) => a.value - b.value);
  }

  // Highlight: only what the post lists. No country is highlighted by default (the site is for everyone).
  if (r.highlight !== undefined) {
    spec.highlight = (Array.isArray(r.highlight) ? r.highlight : [r.highlight]).map(String);
  }
  return spec;
}

// ---------- formatting ----------

/** A small flag before a country name (nothing for years, regions or "World"). */
function flag(label: string): string {
  const u = flagUrl(label);
  return u ? `<img class="dw-flag" src="${u}" alt="" width="20" height="15" loading="lazy" decoding="async">` : "";
}

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function formatValue(spec: ChartSpec, v: number | null): string {
  if (v === null) return "n/a";
  const opts: Intl.NumberFormatOptions = spec.compact
    ? { notation: "compact", maximumFractionDigits: spec.decimals ?? 1 }
    : spec.decimals !== undefined
      ? { minimumFractionDigits: spec.decimals, maximumFractionDigits: spec.decimals }
      : { maximumFractionDigits: 2 };
  const body = new Intl.NumberFormat("en-US", opts).format(Math.abs(v));
  return `${v < 0 ? "−" : ""}${spec.prefix}${body}${spec.suffix}`;
}

function niceStep(range: number, count: number): number {
  const raw = range / Math.max(1, count);
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  const nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
  return nice * mag;
}

/** Nice axis domain and ticks covering [lo, hi]. */
export function niceTicks(lo: number, hi: number, count = 4): { lo: number; hi: number; ticks: number[] } {
  if (lo === hi) {
    hi = lo === 0 ? 1 : lo + Math.abs(lo) * 0.5;
    lo = lo === 0 ? 0 : lo - Math.abs(lo) * 0.5;
  }
  const step = niceStep(hi - lo, count);
  const nlo = Math.floor(lo / step) * step;
  const nhi = Math.ceil(hi / step) * step;
  const ticks: number[] = [];
  for (let t = nlo; t <= nhi + step / 2; t += step) ticks.push(Number(t.toPrecision(12)));
  return { lo: nlo, hi: nhi, ticks };
}

const pct = (n: number) => `${Math.max(0, Math.min(100, n)).toFixed(3)}%`;

// ---------- renderers ----------

function head(spec: ChartSpec): string {
  if (!spec.title && !spec.subtitle) return "";
  return `<figcaption class="dw-head">${spec.title ? `<p class="dw-title">${esc(spec.title)}</p>` : ""}${
    spec.subtitle ? `<p class="dw-sub">${esc(spec.subtitle)}</p>` : ""
  }</figcaption>`;
}

function foot(spec: ChartSpec): string {
  const parts: string[] = [];
  if (spec.source) {
    const s = esc(spec.source);
    parts.push(
      `Source: ${spec.sourceUrl ? `<a href="${esc(spec.sourceUrl)}" rel="noopener noreferrer">${s}</a>` : s}`,
    );
  }
  if (spec.note) parts.push(esc(spec.note));
  parts.push(`<span class="dw-brand">dotwisee</span>`);
  return `<p class="dw-foot">${parts.join(" · ")}</p>`;
}

function table(spec: ChartSpec): string {
  let thead: string;
  let rows: string;
  if (spec.type === "line") {
    thead = `<tr><th scope="col"></th>${spec.series.map((s) => `<th scope="col">${esc(s.name)}</th>`).join("")}</tr>`;
    rows = spec.x
      .map(
        (x, i) =>
          `<tr><th scope="row">${esc(x)}</th>${spec.series
            .map((s) => `<td>${esc(formatValue(spec, s.values[i]))}</td>`)
            .join("")}</tr>`,
      )
      .join("");
  } else {
    thead = `<tr><th scope="col">${spec.type === "bar" || spec.type === "dot" ? "Rank" : ""}</th><th scope="col"></th><th scope="col">Value</th></tr>`;
    rows = spec.data
      .map(
        (d, i) =>
          `<tr${spec.highlight.includes(d.label) ? ' class="is-hl"' : ""}><td>${i + 1}</td><th scope="row">${flag(d.label)}${esc(d.label)}</th><td>${esc(formatValue(spec, d.value))}</td></tr>`,
      )
      .join("");
  }
  return `<details class="dw-table"><summary>Show the data</summary><div class="dw-table-scroll"><table><thead>${thead}</thead><tbody>${rows}</tbody></table></div></details>`;
}

function ariaLabel(spec: ChartSpec): string {
  const t = spec.title ?? "Chart";
  return esc(`${t}. The full data is in the table below the chart.`);
}

function renderBar(spec: ChartSpec): string {
  const vals = spec.data.map((d) => d.value);
  const lo = Math.min(0, ...vals);
  const hi = Math.max(0, ...vals);
  const span = hi - lo || 1;
  const zero = ((0 - lo) / span) * 100;
  const rows = spec.data
    .map((d) => {
      const hl = spec.highlight.includes(d.label);
      const left = ((Math.min(d.value, 0) - lo) / span) * 100;
      const width = (Math.abs(d.value) / span) * 100;
      const tip = `${d.label}: ${formatValue(spec, d.value)}`;
      return `<div class="dw-row${hl ? " is-hl" : ""}" data-tip="${esc(tip)}"><span class="dw-label" title="${esc(d.label)}">${flag(d.label)}${esc(d.label)}</span><span class="dw-track">${
        lo < 0 ? `<span class="dw-zero" style="left:${pct(zero)}"></span>` : ""
      }<span class="dw-fill${d.value < 0 ? " is-neg" : ""}" style="left:${pct(left)};width:${pct(width)}"></span></span><span class="dw-val">${esc(formatValue(spec, d.value))}</span></div>`;
    })
    .join("");
  return `<div class="dw-plot dw-bars" role="img" aria-label="${ariaLabel(spec)}" style="${labelWidth(spec)}">${rows}</div>`;
}

/**
 * Width of the label column in bar and dot charts, sized to the longest name so country names
 * show in full ("United Kingdom", not "United..."). Very long names wrap onto a second line.
 */
function labelWidth(spec: ChartSpec): string {
  const longest = Math.max(4, ...spec.data.map((d) => d.label.length));
  const hasFlag = spec.data.some((d) => flagUrl(d.label));
  return `--dw-lw:calc(${Math.min(longest, 18)}ch + ${hasFlag ? "1.75rem" : "0.25rem"})`;
}

/** Room on the left for the y-axis numbers, so "15,000 kWh" isn't cut off. */
function axisWidth(spec: ChartSpec, ticks: number[]): string {
  const longest = Math.max(3, ...ticks.map((t) => formatValue(spec, t).length));
  return `--dw-ax:calc(${longest}ch * 0.62 + 0.6rem)`;
}

function renderDot(spec: ChartSpec): string {
  const vals = spec.data.map((d) => d.value);
  const { lo, hi, ticks } = niceTicks(Math.min(...vals), Math.max(...vals), 4);
  const span = hi - lo || 1;
  const pos = (v: number) => ((v - lo) / span) * 100;
  const grid = ticks.map((t) => `<span class="dw-vgrid" style="left:${pct(pos(t))}"></span>`).join("");
  const rows = spec.data
    .map((d) => {
      const hl = spec.highlight.includes(d.label);
      const tip = `${d.label}: ${formatValue(spec, d.value)}`;
      return `<div class="dw-row${hl ? " is-hl" : ""}" data-tip="${esc(tip)}"><span class="dw-label" title="${esc(d.label)}">${flag(d.label)}${esc(d.label)}</span><span class="dw-track dw-dottrack">${grid}<span class="dw-stem" style="width:${pct(pos(d.value))}"></span><span class="dw-dot" style="left:${pct(pos(d.value))}"></span></span><span class="dw-val">${esc(formatValue(spec, d.value))}</span></div>`;
    })
    .join("");
  const axis = `<div class="dw-row dw-axisrow" aria-hidden="true"><span class="dw-label"></span><span class="dw-track">${ticks
    .map((t) => `<span class="dw-tick" style="left:${pct(pos(t))}">${esc(formatValue(spec, t))}</span>`)
    .join("")}</span><span class="dw-val"></span></div>`;
  return `<div class="dw-plot dw-bars dw-dots" role="img" aria-label="${ariaLabel(spec)}" style="${labelWidth(spec)}">${rows}${axis}</div>`;
}

function renderColumn(spec: ChartSpec): string {
  const vals = spec.data.map((d) => d.value);
  const { lo, hi, ticks } = niceTicks(Math.min(0, ...vals), Math.max(0, ...vals), 4);
  const span = hi - lo || 1;
  const pos = (v: number) => ((v - lo) / span) * 100; // from bottom
  const grid = ticks
    .map(
      (t) =>
        `<span class="dw-hgrid${t === 0 ? " is-zero" : ""}" style="bottom:${pct(pos(t))}"><span>${esc(formatValue(spec, t))}</span></span>`,
    )
    .join("");
  const cols = spec.data
    .map((d) => {
      const hl = spec.highlight.includes(d.label);
      const bottom = pos(Math.min(d.value, 0));
      const height = (Math.abs(d.value) / span) * 100;
      const tip = `${d.label}: ${formatValue(spec, d.value)}`;
      return `<div class="dw-col${hl ? " is-hl" : ""}" data-tip="${esc(tip)}"><span class="dw-cfill" style="bottom:${pct(bottom)};height:${pct(height)}">${
        hl ? `<span class="dw-cval">${esc(formatValue(spec, d.value))}</span>` : ""
      }</span></div>`;
    })
    .join("");
  const labels = spec.data.map((d) => `<span class="dw-clabel" title="${esc(d.label)}">${esc(shortName(d.label))}</span>`).join("");
  return `<div class="dw-plot dw-columns" role="img" aria-label="${ariaLabel(spec)}" style="--n:${spec.data.length};${axisWidth(spec, ticks)}"><div class="dw-area">${grid}<div class="dw-cols">${cols}</div></div><div class="dw-clabels" aria-hidden="true">${labels}</div></div>`;
}

const CAT = 8;

function renderLine(spec: ChartSpec): string {
  const all = spec.series.flatMap((s) => s.values).filter((v): v is number => v !== null);
  if (all.length === 0) throw new ChartError("line chart has no numbers");
  const minV = Math.min(...all);
  const maxV = Math.max(...all);
  // Start at zero when the data is all positive and not far from it.
  const startLo = minV >= 0 && minV < maxV * 0.6 ? 0 : minV;
  const { lo, hi, ticks } = niceTicks(startLo, maxV, 4);
  const span = hi - lo || 1;
  const n = spec.x.length;
  const X = (i: number) => (i / (n - 1)) * 100;
  const Y = (v: number) => 100 - ((v - lo) / span) * 100;
  const anyHl = spec.series.some((s) => spec.highlight.includes(s.name));
  const cls = (i: number, s: Series) =>
    anyHl ? (spec.highlight.includes(s.name) ? "is-hl" : "is-muted") : `s${(i % CAT) + 1}`;

  const paths = spec.series
    .map((s, si) => {
      let d = "";
      let pen = false;
      s.values.forEach((v, i) => {
        if (v === null) {
          pen = false;
          return;
        }
        d += `${pen ? "L" : "M"}${X(i).toFixed(3)},${Y(v).toFixed(3)}`;
        pen = true;
      });
      return `<path class="dw-line ${cls(si, s)}" d="${d}" vector-effect="non-scaling-stroke"/>`;
    })
    // Draw highlighted lines last so they sit on top.
    .sort((a, b) => Number(a.includes("is-hl")) - Number(b.includes("is-hl")))
    .join("");

  const grid = ticks
    .map(
      (t) =>
        `<span class="dw-hgrid${t === 0 ? " is-zero" : ""}" style="bottom:${pct(100 - Y(t))}"><span>${esc(formatValue(spec, t))}</span></span>`,
    )
    .join("");

  // End labels, nudged apart so they don't overlap.
  const ends = spec.series
    .map((s, si) => {
      let i = s.values.length - 1;
      while (i >= 0 && s.values[i] === null) i--;
      return i < 0 ? null : { s, si, i, top: Y(s.values[i] as number) };
    })
    .filter((e): e is { s: Series; si: number; i: number; top: number } => e !== null)
    .sort((a, b) => a.top - b.top);
  const GAP = 7; // percent of plot height
  for (let k = 1; k < ends.length; k++) {
    if (ends[k].top - ends[k - 1].top < GAP) ends[k].top = ends[k - 1].top + GAP;
  }
  const endDots = ends
    .map(
      (e) =>
        `<span class="dw-enddot ${cls(e.si, e.s)}" style="left:${pct(X(e.i))};top:${pct(Y(e.s.values[e.i] as number))}"></span>`,
    )
    .join("");
  const endLabels =
    spec.series.length <= 4
      ? ends
          .map(
            (e) =>
              `<span class="dw-endlabel ${cls(e.si, e.s)}" style="top:${pct(e.top)}" title="${esc(e.s.name)}">${esc(shortName(e.s.name))}</span>`,
          )
          .join("")
      : "";

  // Hover columns, one per x value.
  const hits = spec.x
    .map((x, i) => {
      const w = 100 / (n - 1);
      const left = Math.max(0, X(i) - w / 2);
      const right = Math.min(100, X(i) + w / 2);
      const lines = spec.series
        .map((s) => ({ s, v: s.values[i] }))
        .sort((a, b) => (b.v ?? -Infinity) - (a.v ?? -Infinity))
        .map(({ s, v }) => `${s.name}: ${formatValue(spec, v)}`);
      const tip = [x, ...lines].join("\n");
      return `<span class="dw-hit" style="left:${pct(left)};width:${pct(right - left)};--x:${pct(((X(i) - left) / (right - left || 1)) * 100)}" data-tip="${esc(tip)}"></span>`;
    })
    .join("");

  // X labels: first, last and a few in between.
  const step = Math.max(1, Math.ceil((n - 1) / 5));
  const xl = spec.x
    .map((x, i) =>
      i === 0 || i === n - 1 || (i % step === 0 && n - 1 - i >= step / 2)
        ? `<span class="dw-xlabel${i === 0 ? " is-first" : i === n - 1 ? " is-last" : ""}" style="left:${pct(X(i))}">${esc(x)}</span>`
        : "",
    )
    .join("");

  const legend =
    spec.series.length >= 2
      ? `<div class="dw-legend">${spec.series
          .map((s, si) => `<span class="dw-key ${cls(si, s)}"><i></i>${esc(s.name)}</span>`)
          .join("")}</div>`
      : "";

  return `${legend}<div class="dw-plot dw-linechart${endLabels ? " has-ends" : ""}" role="img" aria-label="${ariaLabel(spec)}" style="${axisWidth(spec, ticks)}"><div class="dw-area">${grid}<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${paths}</svg>${endDots}${endLabels}${hits}</div><div class="dw-xaxis" aria-hidden="true">${xl}</div></div>`;
}

export function renderChart(spec: ChartSpec): string {
  const body =
    spec.type === "bar"
      ? renderBar(spec)
      : spec.type === "dot"
        ? renderDot(spec)
        : spec.type === "column"
          ? renderColumn(spec)
          : renderLine(spec);
  const noHl = spec.type !== "line" && spec.highlight.length === 0 ? " no-hl" : "";
  return `<figure class="dw-chart dw-type-${spec.type}${noHl}">${head(spec)}${body}${foot(spec)}${table(spec)}</figure>`;
}

/** A tiny decorative preview of a chart for post cards. */
export function renderThumb(spec: ChartSpec): string {
  const W = 160;
  const H = 90;
  // With nothing highlighted, bars and dots all take the accent colour (lines keep their own rule below).
  const hl = (label: string) => (spec.type !== "line" && spec.highlight.length === 0) || spec.highlight.includes(label);
  let inner = "";
  if (spec.type === "line") {
    const all = spec.series.flatMap((s) => s.values).filter((v): v is number => v !== null);
    const lo = Math.min(...all);
    const hi = Math.max(...all);
    const n = spec.x.length;
    const anyHl = spec.series.some((s) => hl(s.name));
    inner = spec.series
      .map((s) => {
        const pts = s.values
          .map((v, i) => (v === null ? null : `${((i / (n - 1)) * (W - 8) + 4).toFixed(1)},${(H - 6 - ((v - lo) / (hi - lo || 1)) * (H - 12)).toFixed(1)}`))
          .filter(Boolean)
          .join(" ");
        const on = anyHl ? hl(s.name) : s === spec.series[0];
        return `<polyline points="${pts}" fill="none" stroke-width="${on ? 3 : 2}" stroke-linecap="round" stroke-linejoin="round" class="${on ? "t-hl" : "t-mute"}"/>`;
      })
      .sort((a, b) => Number(a.includes("t-hl")) - Number(b.includes("t-hl")))
      .join("");
  } else if (spec.type === "column") {
    const d = spec.data.slice(0, 12);
    const hi = Math.max(...d.map((x) => Math.abs(x.value))) || 1;
    const bw = (W - 8) / d.length;
    inner = d
      .map((x, i) => {
        const h = (Math.abs(x.value) / hi) * (H - 10);
        return `<rect x="${(4 + i * bw + 1).toFixed(1)}" y="${(H - 4 - h).toFixed(1)}" width="${Math.max(2, bw - 3).toFixed(1)}" height="${h.toFixed(1)}" rx="2" class="${hl(x.label) ? "t-hl" : "t-mute"}"/>`;
      })
      .join("");
  } else {
    const d = spec.data.slice(0, 7);
    const hlRow = spec.data.find((x) => hl(x.label));
    if (hlRow && !d.includes(hlRow)) d[d.length - 1] = hlRow;
    const lo = spec.type === "dot" ? Math.min(...d.map((x) => x.value)) : 0;
    const hi = Math.max(...d.map((x) => Math.abs(x.value))) || 1;
    const rh = (H - 8) / d.length;
    inner = d
      .map((x, i) => {
        const w = ((Math.abs(x.value) - lo) / (hi - lo || 1)) * (W - 16) + 4;
        const y = 4 + i * rh;
        return spec.type === "dot"
          ? `<line x1="4" x2="${(4 + w).toFixed(1)}" y1="${(y + rh / 2).toFixed(1)}" y2="${(y + rh / 2).toFixed(1)}" class="t-stem"/><circle cx="${(4 + w).toFixed(1)}" cy="${(y + rh / 2).toFixed(1)}" r="${hl(x.label) ? 4.5 : 3.5}" class="${hl(x.label) ? "t-hl" : "t-mute"}"/>`
          : `<rect x="4" y="${(y + 1).toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(2, rh - 3).toFixed(1)}" rx="2" class="${hl(x.label) ? "t-hl" : "t-mute"}"/>`;
      })
      .join("");
  }
  return `<svg class="dw-thumb" viewBox="0 0 ${W} ${H}" aria-hidden="true">${inner}</svg>`;
}

/**
 * Markdown typed into the CMS's rich-text mode gets escaped (\`\`\`chart, \[India, 42]).
 * Turn such blocks back into real chart blocks so a post never shows raw YAML.
 */
export function repairEscapedCharts(markdown: string): string {
  return markdown.replace(/^\\`\\`\\`chart([^\n]*)\n([\s\S]*?)^\\`\\`\\`[ \t]*$/gm, (_m, info: string, body: string) => {
    const clean = body.replace(/\\([\\`*_{}\[\]()#+\-.!<>|~])/g, "$1");
    return "```chart" + info + "\n" + clean + "```";
  });
}
