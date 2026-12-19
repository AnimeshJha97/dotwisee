import type { ChartSpec } from "./chart";

const BLUE = "#257de0";
const GREY = "#c4c4c4";

/** Bars for the social preview image, drawn with plain divs (Satori has no CSS grid). */
function MiniBars({ chart }: { chart: ChartSpec }) {
  let rows: { label: string; value: number }[] = [];
  if (chart.type === "line") {
    rows = chart.series.map((s) => {
      const vals = s.values.filter((v): v is number => v !== null);
      return { label: s.name, value: vals[vals.length - 1] ?? 0 };
    });
    rows.sort((a, b) => b.value - a.value);
  } else {
    rows = chart.data.slice(0, 6);
    const hl = chart.data.find((d) => chart.highlight.includes(d.label));
    if (hl && !rows.includes(hl)) rows[rows.length - 1] = hl;
  }
  rows = rows.slice(0, 6);
  const max = Math.max(...rows.map((r) => Math.abs(r.value))) || 1;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, width: 420 }}>
      {rows.map((r) => (
        <div key={r.label} style={{ display: "flex", height: 34 }}>
          <div
            style={{
              width: `${Math.max(4, (Math.abs(r.value) / max) * 100)}%`,
              height: 34,
              borderRadius: "0 8px 8px 0",
              background: chart.highlight.includes(r.label) ? BLUE : GREY,
            }}
          />
        </div>
      ))}
    </div>
  );
}

export function OgFrame({ kicker, title, chart }: { kicker: string; title: string; chart?: ChartSpec }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#ffffff",
        padding: 64,
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, paddingRight: chart ? 48 : 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 22, height: 22, borderRadius: 11, background: BLUE }} />
          <div style={{ fontSize: 30, fontWeight: 700, color: "#191919" }}>dotwisee</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: "#1b64be", textTransform: "uppercase", letterSpacing: 2, marginBottom: 18 }}>
            {kicker}
          </div>
          <div style={{ fontSize: title.length > 70 ? 50 : 60, fontWeight: 700, color: "#191919", lineHeight: 1.12 }}>{title}</div>
        </div>
      </div>
      {chart && (
        <div style={{ display: "flex", alignItems: "center" }}>
          <MiniBars chart={chart} />
        </div>
      )}
    </div>
  );
}
