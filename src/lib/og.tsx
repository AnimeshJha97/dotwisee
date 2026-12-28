// Preview images, made at build time with next/og:
// - the share image (1200×675, the 16:9 size Google Discover and social cards show large), used in the
//   article, by Google and when a post is shared;
// - the card thumb (800×450) on the homepage, topic pages and lists.
//
// Both are built to stop a scrolling reader: a poster-size headline and year, the #1 entry with its
// value drawn big, a real ranking with round flags, and a stack of the other countries' flags that
// asks "is yours here?". Light colours only, in the post's topic colour, so every topic looks its own.
import fs from "node:fs";
import path from "node:path";
import { formatValue, type ChartSpec } from "./chart";
import { countryCode, shortName } from "./countries";
import { artData } from "./art";

export const OG_SIZE = { width: 1200, height: 675 };
export const THUMB_SIZE = { width: 800, height: 450 };

const BLUE = "#257de0";
const BLUE_DARK = "#1b64be";
const BLUE_TINT = "#e2eefc";
const INK = "#191919";
const GREY_TEXT = "#5f6368";
const BAR = "#c9ced6";

const root = process.cwd();
const fontFile = (pkg: string, file: string) => fs.readFileSync(path.join(root, "node_modules", "@fontsource", pkg, "files", file));

/** Fonts for ImageResponse: Inter for text and the poster headline, Source Serif 4 for site cards. */
export function ogFonts() {
  return [
    { name: "Inter", data: fontFile("inter", "inter-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
    { name: "Inter", data: fontFile("inter", "inter-latin-600-normal.woff"), weight: 600 as const, style: "normal" as const },
    { name: "Inter", data: fontFile("inter", "inter-latin-800-normal.woff"), weight: 800 as const, style: "normal" as const },
    { name: "Inter", data: fontFile("inter", "inter-latin-900-normal.woff"), weight: 900 as const, style: "normal" as const },
    { name: "Serif", data: fontFile("source-serif-4", "source-serif-4-latin-700-normal.woff"), weight: 700 as const, style: "normal" as const },
  ];
}

// The image renderer crashes the whole image ("RuntimeError: unreachable") on these flag-icons files
// (their coats of arms), so they get a plain version without the emblem.
const svg = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${body}</svg>`;
const PLAIN_FLAGS: Record<string, string> = {
  hr: svg('<path fill="#171796" d="M0 0h512v512H0z"/><path fill="#fff" d="M0 0h512v341.3H0z"/><path fill="red" d="M0 0h512v170.7H0z"/>'),
  bo: svg('<path fill="#007934" d="M0 0h512v512H0z"/><path fill="#f9e300" d="M0 0h512v341.3H0z"/><path fill="#d52b1e" d="M0 0h512v170.7H0z"/>'),
  do: svg(
    '<path fill="#fff" d="M0 0h512v512H0z"/><path fill="#002d62" d="M0 0h216v216H0zm296 296h216v216H296z"/><path fill="#ce1126" d="M296 0h216v216H296zM0 296h216v216H0z"/>',
  ),
};

// Round flags use the square (1×1) set from flag-icons.
const flagCache = new Map<string, string | null>();
function flagData(label: string): string | null {
  const code = countryCode(label);
  if (!code) return null;
  if (!flagCache.has(code)) {
    const f = path.join(root, "node_modules", "flag-icons", "flags", "1x1", `${code}.svg`);
    const data = PLAIN_FLAGS[code] ? Buffer.from(PLAIN_FLAGS[code]) : fs.existsSync(f) ? fs.readFileSync(f) : null;
    flagCache.set(code, data ? `data:image/svg+xml;base64,${data.toString("base64")}` : null);
  }
  return flagCache.get(code) ?? null;
}

/** Mix a #rrggbb colour with white (t = 0 keeps the colour, 1 is white). */
function lighten(hex: string, t: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => Math.round(c + (255 - c) * t));
  return `rgb(${ch.join(",")})`;
}

type Row = { rank: number; label: string; value: number };

/** Ranked rows for the image: the top of the list, then the highlighted item (if any) with its real rank. */
function pickRows(chart: ChartSpec, max = 9): { rows: Row[]; all: Row[]; gapBeforeLast: boolean; ranked: boolean } {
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
  if (!ranked) return { rows: all.slice(-max), all, gapBeforeLast: false, ranked };
  const hl = all.find((r) => chart.highlight.includes(r.label));
  if (all.length <= max || !hl || hl.rank <= max) return { rows: all.slice(0, max), all, gapBeforeLast: false, ranked };
  return { rows: [...all.slice(0, max - 1), hl], all, gapBeforeLast: true, ranked };
}

/**
 * Splits a post title into a poster headline, a big year and a "Ranked" flag:
 * "Ranked: The World's 30 Biggest Economies in 2026" → "The World's 30 Biggest Economies" + "2026".
 * Year ranges ("1950 to 2026") stay in the headline.
 */
export function posterTitle(title: string): { headline: string; year?: string; ranked: boolean } {
  let t = title.trim();
  const ranked = /^ranked:\s*/i.test(t);
  t = t.replace(/^ranked:\s*/i, "");
  let year: string | undefined;
  const m = t.match(/\s*\((\d{4})\)$/) ?? t.match(/,?\s+(?:in|for)\s+(\d{4})$/i);
  if (m && !/\d{4}\s*(?:to|–|-|vs\.?)\s*$/i.test(t.slice(0, m.index))) {
    year = m[1];
    t = t.slice(0, m.index).trim();
  }
  return { headline: t, year, ranked };
}

/** Rough number of lines a bold headline wraps to (Inter 900 averages ~0.56em per character). */
function wrapLines(text: string, width: number, size: number): number {
  const perLine = Math.floor(width / (size * 0.56));
  // A word longer than a line can't wrap: report it as too tall so a smaller size is chosen.
  if (text.split(/\s+/).some((w) => w.length > perLine)) return 99;
  let lines = 1;
  let used = 0;
  for (const w of text.split(/\s+/)) {
    const need = used === 0 ? w.length : used + 1 + w.length;
    if (need <= perLine || used === 0) used = need;
    else {
      lines++;
      used = w.length;
    }
  }
  return lines;
}

/** Shorten at a word break, with an ellipsis. */
function clip(text: string, n: number): string {
  if (text.length <= n) return text;
  const cut = text.slice(0, n + 1);
  const at = cut.lastIndexOf(" ");
  return `${(at > n * 0.6 ? cut.slice(0, at) : text.slice(0, n)).replace(/[\s,:;–-]+$/, "")}…`;
}

const label = (l: string, n: number) => (l.length > n ? shortName(l) : l);

function RoundFlag({ label: l, size, ring = 3 }: { label: string; size: number; ring?: number }) {
  const src = flagData(l);
  if (!src) return null;
  return (
    <div
      style={{
        display: "flex",
        width: size + ring * 2,
        height: size + ring * 2,
        borderRadius: 999,
        background: "#ffffff",
        padding: ring,
        boxShadow: "0 1px 4px rgba(20,20,30,0.18)",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} width={size} height={size} style={{ borderRadius: 999 }} alt="" />
    </div>
  );
}

/** Overlapping round flags of the entries not shown in the ranking. */
function FlagStack({ rows, size, max }: { rows: Row[]; size: number; max: number }) {
  const flagged = rows.filter((r) => flagData(r.label)).slice(0, max);
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {flagged.map((r, i) => (
        <div key={r.label} style={{ display: "flex", marginLeft: i === 0 ? 0 : -size * 0.32 }}>
          <RoundFlag label={r.label} size={size} ring={2} />
        </div>
      ))}
    </div>
  );
}

// One dot per 24px tile, repeated: the brand's dot grid, drawn faintly behind everything.
const DOT_TILE = `url("data:image/svg+xml;base64,${Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><circle cx="12" cy="12" r="2" fill="#191919" fill-opacity="0.1"/></svg>',
).toString("base64")}")`;

/**
 * The post's illustrations: a big one, slightly tilted, standing on a soft shadow, and an optional
 * smaller one tucked behind its bottom-left corner (kept low so it never covers the headline).
 */
function Art({ art, size, left, top }: { art: string[]; size: number; left?: number; top?: number }) {
  const [main, second] = art.map(artData);
  if (!main) return null;
  const small = Math.round(size * 0.5);
  return (
    <div
      style={{
        ...(left === undefined ? { position: "relative" as const } : { position: "absolute" as const, left, top }),
        width: size,
        height: size,
        display: "flex",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: size * 0.12,
          top: size * 0.86,
          width: size * 0.76,
          height: size * 0.16,
          borderRadius: 999,
          backgroundImage: "radial-gradient(closest-side, rgba(20,20,40,0.22), rgba(20,20,40,0))",
        }}
      />
      {second && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={second} width={small} height={small} alt="" style={{ position: "absolute", left: -small * 0.55, top: size - small * 1.05, transform: "rotate(-12deg)" }} />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={main} width={size} height={size} alt="" style={{ position: "absolute", left: 0, top: 0, transform: "rotate(-6deg)" }} />
    </div>
  );
}

/** Light topic-tinted backdrop with the brand's dot grid. */
function backdrop(tint: string): React.CSSProperties {
  return { backgroundColor: tint, backgroundImage: DOT_TILE, backgroundSize: "24px 24px", backgroundRepeat: "repeat" };
}

function Brand({ size = 28 }: { size?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.4 }}>
      <div style={{ display: "flex", gap: size * 0.14 }}>
        <div style={{ width: size * 0.36, height: size * 0.36, borderRadius: 99, background: "#c5cbd3" }} />
        <div style={{ width: size * 0.36, height: size * 0.36, borderRadius: 99, background: "#c5cbd3" }} />
        <div style={{ width: size * 0.36, height: size * 0.36, borderRadius: 99, background: BLUE }} />
      </div>
      <div style={{ fontSize: size, fontWeight: 800, color: INK, letterSpacing: -0.5 }}>dotwisee</div>
    </div>
  );
}

function barFill(color: string, hl: boolean, anyHighlight: boolean) {
  if (anyHighlight && !hl) return BAR;
  const c = hl ? BLUE : color;
  return `linear-gradient(90deg, ${lighten(c, 0.35)}, ${c})`;
}

/** Font size that keeps a name inside its 150px column on the share image. */
function nameSize(name: string, hero: boolean): number {
  if (hero) return name.length <= 8 ? 28 : name.length <= 10 ? 23 : 19;
  return name.length <= 12 ? 21 : 17;
}

/** Font size that keeps the #1 value inside its 130px column. */
function valueSize(v: string): number {
  return v.length <= 7 ? 31 : v.length <= 9 ? 25 : 21;
}

/** The ranking card on the share image. It runs off the bottom edge, so the list visibly goes on. */
function RankingCard({ chart, color }: { chart: ChartSpec; color: string }) {
  const { rows, gapBeforeLast, ranked } = pickRows(chart, 11);
  const max = Math.max(...rows.map((r) => Math.abs(r.value))) || 1;
  const hasFlags = rows.some((r) => flagData(r.label));
  const anyHl = chart.highlight.length > 0;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        background: "#ffffff",
        borderRadius: 24,
        padding: "22px 26px 0",
        boxShadow: "0 10px 40px rgba(20,20,30,0.12), 0 2px 6px rgba(20,20,30,0.06)",
      }}
    >
      <div style={{ display: "flex", fontSize: 18, fontWeight: 600, color: GREY_TEXT, marginBottom: 10 }}>{clip(chart.title ?? "", 52)}</div>
      {rows.map((r, i) => {
        const hl = chart.highlight.includes(r.label);
        const hero = ranked && i === 0;
        return (
          <div key={r.label} style={{ display: "flex", flexDirection: "column" }}>
            {gapBeforeLast && i === rows.length - 1 && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, width: 26, padding: "2px 0" }}>
                {[0, 1, 2].map((k) => (
                  <div key={k} style={{ width: 4, height: 4, borderRadius: 2, background: "#9aa0a6" }} />
                ))}
              </div>
            )}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                height: hero ? 76 : 50,
                margin: hero ? "0 -12px 6px" : 0,
                padding: hero ? "0 12px" : 0,
                borderRadius: 16,
                background: hero ? lighten(hl ? BLUE : color, 0.9) : hl ? BLUE_TINT : "transparent",
              }}
            >
              {ranked && (
                <div
                  style={{
                    display: "flex",
                    width: 32,
                    fontSize: hero ? 28 : 19,
                    fontWeight: 900,
                    color: hero ? color : hl ? BLUE_DARK : "#9aa0a6",
                  }}
                >
                  {r.rank}
                </div>
              )}
              {hasFlags && (
                <div style={{ display: "flex", width: 60 }}>
                  <RoundFlag label={r.label} size={hero ? 52 : 34} ring={hero ? 3 : 2} />
                </div>
              )}
              <div
                style={{
                  display: "flex",
                  width: 150,
                  fontSize: nameSize(label(r.label, hero ? 9 : 12), hero),
                  fontWeight: hero ? 900 : 700,
                  color: hl ? BLUE_DARK : INK,
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                }}
              >
                {clip(label(r.label, hero ? 9 : 12), hero ? 12 : 18)}
              </div>
              <div style={{ display: "flex", flex: 1, height: hero ? 26 : 18, marginRight: 14 }}>
                <div
                  style={{
                    width: `${Math.max(3, (Math.abs(r.value) / max) * 100)}%`,
                    height: "100%",
                    borderRadius: 999,
                    backgroundImage: barFill(color, hl, anyHl),
                  }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  width: 130,
                  whiteSpace: "nowrap",
                  fontSize: hero ? valueSize(formatValue(chart, r.value)) : 21,
                  fontWeight: 900,
                  color: hero ? color : hl ? BLUE_DARK : INK,
                }}
              >
                {formatValue(chart, r.value)}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function PostOgImage({
  title,
  kicker,
  color,
  tint,
  chart,
  dataYear,
  latest,
  source,
  art = [],
}: {
  title: string;
  kicker: string;
  color: string;
  tint: string;
  chart: ChartSpec;
  dataYear?: number;
  /** A current-facts post (not history). The "Latest data" badge also needs this year's data. */
  latest?: boolean;
  source?: string;
  /** Illustration names (src/art/), drawn bottom right of the headline column. */
  art?: string[];
}) {
  const { headline, year, ranked: rankedTitle } = posterTitle(title);
  const { rows, all, ranked } = pickRows(chart, 11);
  const shown = new Set(rows.map((r) => r.label));
  const rest = all.filter((r) => !shown.has(r.label));
  const countries = all.filter((r) => countryCode(r.label)).length;
  const isCountries = countries >= all.length / 2;
  // The big year: the one cut from the title, else the data year; none when the headline already names a year.
  const bigYear = /\b\d{4}\b/.test(headline) ? undefined : (year ?? (dataYear ? String(dataYear) : undefined));
  // Bigger when there is no year line under the headline to fill the space.
  const hasArt = art.some((a) => artData(a));
  // Largest headline size that keeps the headline within its height budget, leaving room for the
  // year and illustration row under it.
  const budget = bigYear || hasArt ? 236 : 400;
  const hSize = [80, 72, 64, 58, 52, 46].find((sz) => wrapLines(headline, 448, sz) * sz <= budget) ?? 42;
  const kickerText = rankedTitle || ranked ? (isCountries ? `Ranked · ${all.length} countries` : "Ranked") : isCountries ? `${all.length} countries` : "In one chart";

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: "Inter", position: "relative", ...backdrop(tint) }}>
      {/* soft glow behind the headline */}
      <div
        style={{
          position: "absolute",
          left: -200,
          top: -160,
          width: 900,
          height: 900,
          borderRadius: 999,
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.95), rgba(255,255,255,0) 65%)",
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", width: 520, padding: "40px 20px 34px 52px", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Brand size={26} />
          <div
            style={{
              display: "flex",
              padding: "5px 14px",
              borderRadius: 999,
              background: color,
              color: "#ffffff",
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: 1.5,
              textTransform: "uppercase",
            }}
          >
            {kicker}
          </div>
        </div>
        <div style={{ display: "flex", marginTop: 30, fontSize: 20, fontWeight: 900, color, letterSpacing: 2.5, textTransform: "uppercase" }}>
          {kickerText}
        </div>
        <div style={{ display: "flex", marginTop: 8, fontSize: hSize, fontWeight: 900, color: INK, lineHeight: 1.0, letterSpacing: -2.5 }}>
          {headline}
        </div>
        {(bigYear || hasArt) && (
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 10, height: 170 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8, paddingBottom: 6 }}>
            {bigYear && <div style={{ display: "flex", fontSize: 92, fontWeight: 900, color, lineHeight: 1, letterSpacing: -4 }}>{bigYear}</div>}
            {bigYear && latest && dataYear === new Date().getFullYear() && String(dataYear) === bigYear && (
              <div
                style={{
                  display: "flex",
                  padding: "6px 12px",
                  borderRadius: 10,
                  border: `2px solid ${color}`,
                  color,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: 1.5,
                }}
              >
                LATEST DATA
              </div>
            )}
            </div>
            {hasArt && <Art art={art} size={170} />}
          </div>
        )}
        <div style={{ display: "flex", flex: 1 }} />
        {isCountries && rest.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <FlagStack rows={rest} size={40} max={7} />
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <div style={{ display: "flex", fontSize: 24, fontWeight: 900, color: INK }}>{`+${rest.length} more.`}</div>
              <div style={{ display: "flex", fontSize: 19, fontWeight: 600, color: GREY_TEXT }}>Is yours here?</div>
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", fontSize: 24, fontWeight: 900, color }}>
            {rest.length > 0 ? `+${rest.length} more in the full chart` : "See the full chart"}
          </div>
        )}
        {source && <div style={{ display: "flex", marginTop: 14, fontSize: 15, color: GREY_TEXT }}>{`Source: ${clip(source, 64)}`}</div>}
      </div>
      <div style={{ display: "flex", flex: 1, padding: "40px 44px 0 8px", position: "relative" }}>
        <RankingCard chart={chart} color={color} />
      </div>
      {/* fade the card into the backdrop where it runs off the bottom */}
      <div
        style={{
          position: "absolute",
          left: 520,
          right: 0,
          bottom: 0,
          height: 90,
          backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0), ${tint})`,
        }}
      />
    </div>
  );
}

/** Site-wide card (homepage, topic pages and posts without a chart). */
export function SiteOgImage({ kicker, title, color = BLUE_DARK, tint = BLUE_TINT }: { kicker: string; title: string; color?: string; tint?: string }) {
  const size = title.length > 70 ? 60 : title.length > 40 ? 68 : 80;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", fontFamily: "Inter", position: "relative", ...backdrop(tint) }}>
      <div
        style={{
          position: "absolute",
          left: -150,
          top: -200,
          width: 1100,
          height: 1000,
          borderRadius: 999,
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.95), rgba(255,255,255,0) 65%)",
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: 64, position: "relative" }}>
        <Brand />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 24, fontWeight: 900, color, letterSpacing: 2.5, textTransform: "uppercase", marginBottom: 16 }}>
            {kicker}
          </div>
          <div style={{ display: "flex", fontSize: size, fontWeight: 900, color: INK, lineHeight: 1.02, letterSpacing: -2.5, maxWidth: 1000 }}>{title}</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Small card preview (800×450) for the homepage, topic pages and lists. It carries no headline (the
 * card shows that next to it): the #1 entry drawn big, the next two, the rest as a stack of flags, and
 * the story's illustration on the right.
 */
export function PostThumbImage({ chart, color, tint, art = [] }: { chart: ChartSpec; color: string; tint: string; art?: string[] }) {
  const { rows: picked, all, ranked } = pickRows(chart, 9);
  const top = picked.slice(0, 3);
  const shown = new Set(top.map((r) => r.label));
  const rest = all.filter((r) => !shown.has(r.label));
  const max = Math.max(...top.map((r) => Math.abs(r.value))) || 1;
  const hasFlags = top.some((r) => flagData(r.label));
  const anyHl = chart.highlight.length > 0;
  const restFlags = rest.filter((r) => flagData(r.label)).length;
  const hasArt = art.some((a) => artData(a));

  const Bar = ({ r, h }: { r: Row; h: number }) => (
    <div style={{ display: "flex", height: h }}>
      <div
        style={{
          width: `${Math.max(3, (Math.abs(r.value) / max) * 100)}%`,
          height: "100%",
          borderRadius: 999,
          backgroundImage: barFill(color, chart.highlight.includes(r.label), anyHl),
        }}
      />
    </div>
  );

  const Rank = ({ r, hero }: { r: Row; hero: boolean }) =>
    ranked ? (
      <div style={{ display: "flex", width: hero ? 44 : 40, fontSize: hero ? 36 : 28, fontWeight: 900, color: hero ? color : "#80868b" }}>{r.rank}</div>
    ) : null;

  const Hero = ({ r }: { r: Row }) => {
    const value = formatValue(chart, r.value);
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: 126,
          padding: "0 22px 0 18px",
          marginBottom: 8,
          borderRadius: 22,
          background: "#ffffff",
          boxShadow: "0 6px 24px rgba(20,20,30,0.10)",
        }}
      >
        <Rank r={r} hero />
        {hasFlags && (
          <div style={{ display: "flex", width: 92 }}>
            <RoundFlag label={r.label} size={70} ring={4} />
          </div>
        )}
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 800, color: INK, overflow: "hidden", whiteSpace: "nowrap" }}>
            {clip(label(r.label, 14), 20)}
          </div>
          <div style={{ display: "flex", fontSize: value.length > 9 ? 40 : 48, fontWeight: 900, color, letterSpacing: -1, lineHeight: 1.05 }}>
            {value}
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 6 }}>
            <Bar r={r} h={12} />
          </div>
        </div>
      </div>
    );
  };

  const Small = ({ r }: { r: Row }) => (
    <div style={{ display: "flex", alignItems: "center", height: 72, padding: "0 22px 0 18px" }}>
      <Rank r={r} hero={false} />
      {hasFlags && (
        <div style={{ display: "flex", width: 66 }}>
          <RoundFlag label={r.label} size={46} ring={3} />
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 27, fontWeight: 900, color: INK, overflow: "hidden", whiteSpace: "nowrap" }}>
            {clip(label(r.label, 12), 16)}
          </div>
          <div style={{ display: "flex", fontSize: 27, fontWeight: 900, color: INK }}>{formatValue(chart, r.value)}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 6 }}>
          <Bar r={r} h={10} />
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", fontFamily: "Inter", padding: "26px 34px", ...backdrop(tint) }}>
      <div style={{ display: "flex", flexDirection: "column", width: hasArt ? 520 : 732 }}>
        <div style={{ display: "flex", fontSize: 22, fontWeight: 800, color, marginBottom: 10, paddingLeft: 4 }}>
          {clip(chart.title ?? "", hasArt ? 40 : 54)}
        </div>
        {top.map((r, i) => (ranked && i === 0 ? <Hero key={r.label} r={r} /> : <Small key={r.label} r={r} />))}
        <div style={{ display: "flex", flex: 1 }} />
        {rest.length > 0 && (
          <div style={{ display: "flex", alignItems: "center", gap: 14, paddingLeft: 4 }}>
            {restFlags > 0 && <FlagStack rows={rest} size={34} max={8} />}
            <div
              style={{
                display: "flex",
                padding: "5px 15px",
                borderRadius: 999,
                background: INK,
                color: "#ffffff",
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              {`+${rest.length} more`}
            </div>
          </div>
        )}
      </div>
      {hasArt && <Art art={art} size={170} left={608} top={150} />}
    </div>
  );
}
