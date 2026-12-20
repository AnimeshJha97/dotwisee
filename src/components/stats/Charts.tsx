import type { DayPoint } from "@/lib/server/stats";

const fmt = (n: number) => n.toLocaleString("en");
const shortDay = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

/** Whole-number gridlines: a 1, 2 or 5 step, about four of them. */
function niceScale(v: number): { max: number; ticks: number[] } {
  const raw = Math.max(1, v / 4);
  const p = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((m) => m * p).find((x) => x >= raw) ?? 10 * p;
  const max = Math.max(step, Math.ceil(v / step) * step);
  const ticks: number[] = [];
  for (let t = 0; t <= max + 1e-9; t += step) ticks.push(t);
  return { max, ticks };
}

/** Daily page views and visitors: two lines on one scale, labelled at their ends, hover for each day. */
export function TrafficChart({ series }: { series: DayPoint[] }) {
  const W = 900;
  const H = 260;
  const pad = { l: 44, r: 92, t: 14, b: 28 };
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const { max, ticks } = niceScale(Math.max(1, ...series.map((d) => d.views)));
  const n = series.length;
  const x = (i: number) => pad.l + (n === 1 ? iw / 2 : (i / (n - 1)) * iw);
  const y = (v: number) => pad.t + ih - (v / max) * ih;
  const line = (key: "views" | "visitors") => series.map((d, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(d[key]).toFixed(1)}`).join("");
  const every = Math.max(1, Math.ceil(n / 8));
  const last = series[n - 1];
  const step = n > 1 ? iw / (n - 1) : iw;
  // Keep the two end labels apart.
  let ly1 = y(last.views);
  let ly2 = y(last.visitors);
  if (Math.abs(ly1 - ly2) < 16) {
    const mid = (ly1 + ly2) / 2;
    ly1 = mid - 8;
    ly2 = mid + 8;
  }
  return (
    <div className="dw-stats">
      <div className="mb-2 flex gap-4 text-xs text-zinc-600">
        <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 rounded bg-[var(--s1)]" />Page views</span>
        <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 rounded bg-[var(--s2)]" />Visitors</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Daily page views and visitors">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={pad.l + iw} y1={y(t)} y2={y(t)} stroke="var(--dw-grid)" />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="var(--dw-axis)">{fmt(t)}</text>
          </g>
        ))}
        {series.map((d, i) =>
          (i % every === 0 && n - 1 - i >= every / 2) || i === n - 1 ? (
            <text key={d.day} x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="var(--dw-axis)">{shortDay(d.day)}</text>
          ) : null,
        )}
        <path d={line("visitors")} fill="none" stroke="var(--s2)" strokeWidth="2" strokeLinejoin="round" />
        <path d={line("views")} fill="none" stroke="var(--s1)" strokeWidth="2" strokeLinejoin="round" />
        <text x={x(n - 1) + 8} y={ly1 + 4} fontSize="11" fill="var(--foreground)">{fmt(last.views)} views</text>
        <text x={x(n - 1) + 8} y={ly2 + 4} fontSize="11" fill="var(--dw-text-2)">{fmt(last.visitors)} visitors</text>
        {series.map((d, i) => (
          <rect
            key={d.day}
            className="dw-stats-hit"
            x={x(i) - step / 2}
            y={pad.t}
            width={step}
            height={ih}
            fill="transparent"
            data-tip={`${shortDay(d.day)}\n${fmt(d.views)} page views\n${fmt(d.visitors)} visitors`}
          />
        ))}
      </svg>
    </div>
  );
}

/** Horizontal bars for a ranked list (one series, so no legend). */
export function BarList({ items, format = fmt, unit = "views" }: { items: { key: string; n: number; label?: string; note?: string }[]; format?: (n: number) => string; unit?: string }) {
  if (!items.length) return <p className="text-sm text-zinc-500">No data yet.</p>;
  const max = Math.max(...items.map((i) => i.n), 1);
  return (
    <ul className="dw-stats space-y-1.5">
      {items.map((i) => (
        <li key={i.key} className="grid grid-cols-[minmax(0,9rem)_1fr_auto] items-center gap-3 text-sm" data-tip={`${i.label ?? i.key}\n${format(i.n)} ${unit}${i.note ? `\n${i.note}` : ""}`}>
          <span className="truncate text-zinc-700" title={i.label ?? i.key}>{i.label ?? i.key}</span>
          <span className="h-3 rounded-r bg-[var(--dw-surface-2)]">
            <span className="block h-3 rounded-r bg-[var(--s1)]" style={{ width: `${Math.max(1.5, (i.n / max) * 100)}%` }} />
          </span>
          <span className="tabular-nums text-zinc-900">{format(i.n)}</span>
        </li>
      ))}
    </ul>
  );
}
