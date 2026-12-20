// Share / hero images (1200×675, the 16:9 size Google Discover and social cards show large).
// Rendered at build time with next/og. The post image is a real, readable chart: title, ranked countries with
// flags and values, the data year and the source, so a reader scrolling Google or a feed can see
// "is my country in this?" before clicking.
import fs from "node:fs";
import path from "node:path";
import { formatValue, type ChartSpec } from "./chart";
import { countryCode, shortName } from "./countries";

export const OG_SIZE = { width: 1200, height: 675 };

const BLUE = "#257de0";
const BLUE_DARK = "#1b64be";
const BLUE_TINT = "#e2eefc";
const INK = "#191919";
const GREY_TEXT = "#5f6368";
const BAR = "#c9ced6";

const root = process.cwd();
const fontFile = (pkg: string, file: string) => fs.readFileSync(path.join(root, "node_modules", "@fontsource", pkg, "files", file));

/** Fonts for ImageResponse: Inter for text, Source Serif 4 for the headline (same as the site). */
export function ogFonts() {
  return [
    { name: "Inter", data: fontFile("inter", "inter-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
    { name: "Inter", data: fontFile("inter", "inter-latin-600-normal.woff"), weight: 600 as const, style: "normal" as const },
    { name: "Inter", data: fontFile("inter", "inter-latin-800-normal.woff"), weight: 800 as const, style: "normal" as const },
    { name: "Serif", data: fontFile("source-serif-4", "source-serif-4-latin-700-normal.woff"), weight: 700 as const, style: "normal" as const },
  ];
}

const flagCache = new Map<string, string | null>();
function flagData(label: string): string | null {
  const code = countryCode(label);
  if (!code) return null;
  if (!flagCache.has(code)) {
    const f = path.join(root, "node_modules", "flag-icons", "flags", "4x3", `${code}.svg`);
    flagCache.set(code, fs.existsSync(f) ? `data:image/svg+xml;base64,${fs.readFileSync(f).toString("base64")}` : null);
  }
  return flagCache.get(code) ?? null;
}

type Row = { rank: number; label: string; value: number };

/** Ranked rows for the image: the top of the list, then the highlighted item (if any) with its real rank. */
function pickRows(chart: ChartSpec, max = 9): { rows: Row[]; total: number; gapBeforeLast: boolean; ranked: boolean } {
  let all: Row[];
  let ranked = true;
  if (chart.type === "line") {
    all = chart.series
      .map((s) => {
        const vals = s.values.filter((v): v is number => v !== null);
        return { rank: 0, label: s.name, value: vals[vals.length - 1] ?? 0 };
      })
      .sort((a, b) => b.value - a.value);
  } else {
    all = chart.data.map((d) => ({ rank: 0, label: d.label, value: d.value }));
    ranked = chart.sort !== "none";
  }
  all.forEach((r, i) => (r.rank = i + 1));
  if (!ranked) return { rows: all.slice(-max), total: all.length, gapBeforeLast: false, ranked };
  const hl = all.find((r) => chart.highlight.includes(r.label));
  if (all.length <= max || !hl || hl.rank <= max) return { rows: all.slice(0, max), total: all.length, gapBeforeLast: false, ranked };
  return { rows: [...all.slice(0, max - 1), hl], total: all.length, gapBeforeLast: true, ranked };
}

function Flag({ label, w = 36 }: { label: string; w?: number }) {
  const src = flagData(label);
  if (!src) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} width={w} height={(w * 3) / 4} style={{ borderRadius: 3, border: "1px solid #e3e5e8" }} alt="" />;
}

function Brand() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{ width: 20, height: 20, borderRadius: 10, background: BLUE }} />
      <div style={{ fontSize: 28, fontWeight: 800, color: INK, letterSpacing: -0.5 }}>dotwisee</div>
    </div>
  );
}

function ChartRows({ chart }: { chart: ChartSpec }) {
  const { rows, total, gapBeforeLast, ranked } = pickRows(chart);
  const max = Math.max(...rows.map((r) => Math.abs(r.value))) || 1;
  const hasFlags = rows.some((r) => countryCode(r.label));
  const rowH = rows.length > 8 ? 46 : 52;
  return (
    <div style={{ display: "flex", flexDirection: "column", width: 620 }}>
      <div style={{ display: "flex", fontSize: 20, color: GREY_TEXT, marginBottom: 14, fontWeight: 600 }}>
        {(chart.title ?? "").slice(0, 60)}
      </div>
      {rows.map((r, i) => {
        const hl = chart.highlight.includes(r.label);
        return (
          <div key={r.label} style={{ display: "flex", flexDirection: "column" }}>
            {gapBeforeLast && i === rows.length - 1 && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, width: 20, marginLeft: 10, padding: "2px 0" }}>
                {[0, 1, 2].map((k) => (
                  <div key={k} style={{ width: 4, height: 4, borderRadius: 2, background: "#9aa0a6" }} />
                ))}
              </div>
            )}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                height: rowH,
                padding: "0 10px",
                borderRadius: 10,
                background: hl ? BLUE_TINT : "transparent",
              }}
            >
              {ranked && (
                <div style={{ display: "flex", width: 40, fontSize: 20, fontWeight: 600, color: hl ? BLUE_DARK : "#80868b" }}>
                  {r.rank}
                </div>
              )}
              {hasFlags && (
                <div style={{ display: "flex", width: 48 }}>
                  <Flag label={r.label} />
                </div>
              )}
              <div
                style={{
                  display: "flex",
                  width: 170,
                  fontSize: 22,
                  fontWeight: hl ? 800 : 600,
                  color: hl ? BLUE_DARK : INK,
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                }}
              >
                {r.label.length > 12 ? shortName(r.label) : r.label}
              </div>
              <div style={{ display: "flex", flex: 1, height: 22, marginRight: 12 }}>
                <div
                  style={{
                    width: `${Math.max(2, (Math.abs(r.value) / max) * 100)}%`,
                    height: 22,
                    borderRadius: "0 6px 6px 0",
                    background: hl || chart.highlight.length === 0 ? BLUE : BAR,
                  }}
                />
              </div>
              <div style={{ display: "flex", fontSize: 22, fontWeight: 800, color: hl ? BLUE_DARK : INK }}>
                {formatValue(chart, r.value)}
              </div>
            </div>
          </div>
        );
      })}
      {ranked && total > rows.length && (
        <div style={{ display: "flex", marginTop: 10, paddingLeft: 10, fontSize: 18, color: GREY_TEXT }}>
          {`See all ${total} in the full chart`}
        </div>
      )}
    </div>
  );
}

export function PostOgImage({
  title,
  kicker,
  kickerColor,
  chart,
  dataYear,
  source,
}: {
  title: string;
  kicker: string;
  kickerColor: string;
  chart?: ChartSpec;
  dataYear?: number;
  source?: string;
}) {
  const ranked = chart && chart.type !== "line" && chart.sort !== "none";
  const hl = chart?.type !== "line" ? chart?.data.findIndex((d) => chart.highlight.includes(d.label)) ?? -1 : -1;
  const hlLabel = chart && hl >= 0 ? chart.data[hl].label : undefined;
  const hasCountries = chart ? (chart.type === "line" ? chart.series.map((s) => s.name) : chart.data.map((d) => d.label)).some((l) => countryCode(l)) : false;
  const hook = hasCountries ? "Where does your country rank?" : "See the full chart";
  const fontSize = title.length > 64 ? 44 : title.length > 48 ? 50 : 56;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#ffffff", fontFamily: "Inter" }}>
      <div style={{ display: "flex", height: 10, background: kickerColor }} />
      <div style={{ display: "flex", flex: 1, padding: "40px 52px 36px" }}>
        <div style={{ display: "flex", flexDirection: "column", width: chart ? 450 : 1096, paddingRight: chart ? 36 : 0 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Brand />
            {dataYear && (
              <div
                style={{
                  display: "flex",
                  padding: "6px 14px",
                  borderRadius: 999,
                  background: INK,
                  color: "#ffffff",
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: 1,
                }}
              >
                {`${dataYear} DATA`}
              </div>
            )}
          </div>
          <div style={{ display: "flex", marginTop: 34, fontSize: 20, fontWeight: 800, color: kickerColor, letterSpacing: 2, textTransform: "uppercase" }}>
            {kicker}
          </div>
          <div style={{ display: "flex", marginTop: 10, fontFamily: "Serif", fontSize, fontWeight: 700, color: INK, lineHeight: 1.08, letterSpacing: -0.5 }}>
            {title}
          </div>
          {chart?.subtitle && (
            <div style={{ display: "flex", marginTop: 14, fontSize: 21, color: GREY_TEXT, lineHeight: 1.3 }}>{chart.subtitle.slice(0, 90)}</div>
          )}
          <div style={{ display: "flex", flex: 1 }} />
          {chart && hlLabel && ranked ? (
            <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 18px", borderRadius: 14, background: BLUE_TINT }}>
              <Flag label={hlLabel} w={48} />
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", fontSize: 26, fontWeight: 800, color: BLUE_DARK }}>
                  {`${hlLabel} ranks #${hl + 1} of ${chart.data.length}`}
                </div>
                <div style={{ display: "flex", fontSize: 20, color: INK }}>{hook}</div>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", fontSize: 26, fontWeight: 800, color: BLUE_DARK }}>{hook}</div>
          )}
          {source && (
            <div style={{ display: "flex", marginTop: 16, fontSize: 16, color: GREY_TEXT }}>{`Source: ${source.slice(0, 70)}`}</div>
          )}
        </div>
        {chart && (
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", borderLeft: "1px solid #eceef1", paddingLeft: 36 }}>
            <ChartRows chart={chart} />
          </div>
        )}
      </div>
    </div>
  );
}

/** Site-wide card (homepage and pages without their own image). */
export function SiteOgImage({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#ffffff", fontFamily: "Inter" }}>
      <div style={{ display: "flex", height: 10, background: BLUE }} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: 64 }}>
        <Brand />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 24, fontWeight: 800, color: BLUE_DARK, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>
            {kicker}
          </div>
          <div style={{ display: "flex", fontFamily: "Serif", fontSize: 72, fontWeight: 700, color: INK, lineHeight: 1.05 }}>{title}</div>
        </div>
      </div>
    </div>
  );
}

/** Shorten at a word break, with an ellipsis. */
function clip(text: string, n: number): string {
  if (text.length <= n) return text;
  const cut = text.slice(0, n + 1);
  const at = cut.lastIndexOf(" ");
  return `${(at > n * 0.6 ? cut.slice(0, at) : text.slice(0, n)).replace(/[\s,:;–-]+$/, "")}…`;
}

export const THUMB_SIZE = { width: 800, height: 450 };

/**
 * Small card preview (800×450) for the homepage, topic pages and lists. Unlike the share image it
 * carries no headline (the card shows that next to it) and only the top three rows, drawn large so
 * they read at thumbnail size. The rest of the ranking is the reason to open the story.
 */
export function PostThumbImage({ chart, tint }: { chart: ChartSpec; tint: string }) {
  const { rows: all, total } = pickRows(chart, 9);
  const rows = all.slice(0, 3);
  const faded = all.slice(3, 4);
  const max = Math.max(...all.map((r) => Math.abs(r.value))) || 1;
  const hasFlags = all.some((r) => countryCode(r.label));
  const more = Math.max(0, total - rows.length);
  const ThumbRow = ({ r, dim }: { r: Row; dim?: boolean }) => (
    <div style={{ display: "flex", alignItems: "center", height: dim ? 48 : 70, opacity: dim ? 0.35 : 1 }}>
      <div style={{ display: "flex", width: 44, fontSize: 30, fontWeight: 800, color: GREY_TEXT }}>{r.rank}</div>
      {hasFlags && (
        <div style={{ display: "flex", width: 68 }}>
          <Flag label={r.label} w={52} />
        </div>
      )}
      <div style={{ display: "flex", width: 210, fontSize: 32, fontWeight: 800, color: INK, overflow: "hidden", whiteSpace: "nowrap" }}>
        {r.label.length > 11 ? shortName(r.label) : r.label}
      </div>
      <div style={{ display: "flex", flex: 1, height: 30, marginRight: 18 }}>
        <div style={{ width: `${Math.max(3, (Math.abs(r.value) / max) * 100)}%`, height: 30, borderRadius: "0 8px 8px 0", background: BLUE }} />
      </div>
      <div style={{ display: "flex", fontSize: 30, fontWeight: 800, color: INK }}>{formatValue(chart, r.value)}</div>
    </div>
  );
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", flexDirection: "column", background: tint, fontFamily: "Inter" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          flex: 1,
          margin: 30,
          padding: "0 32px",
          background: "#ffffff",
          borderRadius: 22,
          boxShadow: "0 2px 10px rgba(20,20,30,0.08)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
          <div style={{ display: "flex", fontSize: 24, fontWeight: 600, color: GREY_TEXT }}>{clip(chart.title ?? "", more > 0 ? 40 : 52)}</div>
          {more > 0 && (
            <div
              style={{
                display: "flex",
                padding: "6px 16px",
                borderRadius: 999,
                background: INK,
                color: "#ffffff",
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              {`+${more} more`}
            </div>
          )}
        </div>
        {rows.map((r) => (
          <ThumbRow key={r.label} r={r} />
        ))}
        {faded.map((r) => (
          <ThumbRow key={r.label} r={r} dim />
        ))}
      </div>
    </div>
  );
}
