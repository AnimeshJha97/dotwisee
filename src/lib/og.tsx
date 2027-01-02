// Preview images, made at build time with next/og and saved as JPEG (they are mostly photo, so PNG would be ten times
// heavier):
// - the share image (1200×675, the 16:9 size Google Discover and social cards show large), used in the
//   article, by Google and when a post is shared;
// - the card thumb (800×450) on the homepage, topic pages and lists.
//
// The look (Animesh, 28 Dec 2026): a bright photo scene fills the poster with one expressive person on the right, a
// short bold headline, and the top five as white cards with round flags and bars to scale. Light colours only.
import fs from "node:fs";
import path from "node:path";
import { formatValue, type ChartSpec } from "./chart";
import type { Freshness } from "./freshness";
import { countryCode, shortName } from "./countries";
import sharp from "sharp";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 675 };
export const THUMB_SIZE = { width: 800, height: 450 };

const BLUE = "#257de0";
const BLUE_DARK = "#1b64be";
const INK = "#191919";
const GREY_TEXT = "#5f6368";
const BAR = "#c9ced6";
const WHITE = "#ffffff";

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
  // Unsorted: the newest years of a timeline, or the first of a list that has its own order.
  if (!ranked) return { rows: /^\d{4}/.test(all[0]?.label ?? "") ? all.slice(-max) : all.slice(0, max), all, gapBeforeLast: false, ranked };
  const hl = all.find((r) => chart.highlight.includes(r.label));
  if (all.length <= max || !hl || hl.rank <= max) return { rows: all.slice(0, max), all, gapBeforeLast: false, ranked };
  return { rows: [...all.slice(0, max - 1), hl], all, gapBeforeLast: true, ranked };
}

/** A post title without its "Ranked:" prefix and its year: "Ranked: Inflation by Country (2027)" → "Inflation by Country". */
export function posterTitle(title: string): string {
  return title
    .trim()
    .replace(/^ranked:\s*/i, "")
    .replace(/,\s*ranked\b/i, "")
    .replace(/\s*\((?:[^()]*,\s*)?\d{4}(?:\s+update)?\)$/i, "")
    .replace(/\s+(?:in|for)\s+\d{4}$/i, "");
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
        width: size + ring * 2 + 2,
        height: size + ring * 2 + 2,
        borderRadius: 999,
        background: WHITE,
        padding: ring,
        border: "1px solid rgba(20,20,30,0.14)",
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

function Brand({ size = 28 }: { size?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.4 }}>
      <div style={{ display: "flex", gap: size * 0.14 }}>
        <div style={{ width: size * 0.36, height: size * 0.36, borderRadius: 99, background: "#aab2bd" }} />
        <div style={{ width: size * 0.36, height: size * 0.36, borderRadius: 99, background: "#aab2bd" }} />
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

function Badges({ fresh, color, size }: { fresh: Freshness; color: string; size: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.6 }}>
      {fresh.badge && (
        <div
          style={{
            display: "flex",
            padding: `${size * 0.28}px ${size * 0.75}px`,
            borderRadius: 999,
            background: color,
            color: WHITE,
            fontSize: size,
            fontWeight: 900,
            letterSpacing: 1,
            textTransform: "uppercase",
          }}
        >
          {fresh.badge}
        </div>
      )}
      {fresh.note && <div style={{ display: "flex", fontSize: size * 0.9, fontWeight: 800, color: INK }}>{fresh.note}</div>}
    </div>
  );
}

const flagSize = (cardHeight: number) => Math.round(cardHeight * 0.62);
const cardName = (r: Row) => clip(label(r.label, 17), 24);

/** One white floating card: rank, round flag, name, value, and a bar to the same scale as its neighbours. */
function RankCard({
  row,
  chart,
  max,
  color,
  ranked,
  height,
  text,
  hero,
  flags,
}: {
  row: Row;
  chart: ChartSpec;
  max: number;
  color: string;
  ranked: boolean;
  height: number;
  /** Font size of the name; the same on every card of an image. */
  text: number;
  hero: boolean;
  flags: boolean;
}) {
  const hl = chart.highlight.includes(row.label);
  const name = cardName(row);
  const value = formatValue(chart, row.value);
  const flag = flagSize(height);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        height,
        padding: `0 ${height * 0.34}px 0 ${height * 0.26}px`,
        borderRadius: height * 0.3,
        background: WHITE,
        border: "1px solid rgba(20,20,30,0.10)",
        borderBottom: "4px solid rgba(20,20,30,0.16)",
      }}
    >
      {ranked && (
        <div style={{ display: "flex", justifyContent: "center", width: height * 0.44, marginRight: height * 0.12, fontSize: height * 0.4, fontWeight: 900, color: hero ? color : "#80868b" }}>
          {row.rank}
        </div>
      )}
      {flags && (
        <div style={{ display: "flex", width: flag + height * 0.24 }}>
          <RoundFlag label={row.label} size={flag} ring={2} />
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", whiteSpace: "nowrap", lineHeight: 1.1 }}>
          <div style={{ display: "flex", fontSize: text, fontWeight: 800, color: hl ? BLUE_DARK : INK }}>{name}</div>
          <div style={{ display: "flex", fontSize: text * 1.08, fontWeight: 900, color: hl ? BLUE_DARK : hero ? color : INK }}>{value}</div>
        </div>
        <div style={{ display: "flex", height: height * 0.15, marginTop: height * 0.09, borderRadius: 999, background: "#eef0f3" }}>
          <div
            style={{
              width: `${Math.max(2, (Math.abs(row.value) / max) * 100)}%`,
              height: "100%",
              borderRadius: 999,
              backgroundImage: barFill(color, hl, chart.highlight.length > 0),
            }}
          />
        </div>
      </div>
    </div>
  );
}

function Cards({ chart, color, n, width, height, gap }: { chart: ChartSpec; color: string; n: number; width: number; height: number; gap: number }) {
  const { rows, all, ranked } = pickRows(chart, n);
  const max = Math.max(...all.map((r) => Math.abs(r.value))) || 1;
  const flags = rows.some((r) => flagData(r.label));
  // Largest text that keeps every name and value on one line, with a gap between them.
  const room = width - height * 0.6 - (ranked ? height * 0.56 : 0) - (flags ? flagSize(height) + height * 0.24 : 0) - 14;
  const text = Math.min(height * 0.38, ...rows.map((r) => room / (cardName(r).length * 0.6 + formatValue(chart, r.value).length * 0.76)));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap }}>
      {rows.map((r, i) => (
        <RankCard key={r.label} row={r} chart={chart} max={max} color={color} ranked={ranked} height={height} text={text} hero={ranked && i === 0} flags={flags} />
      ))}
    </div>
  );
}

/** "+25 more" with the other countries' flags. */
function More({ chart, n, size }: { chart: ChartSpec; n: number; size: number }) {
  const { rows, all } = pickRows(chart, n);
  const shown = new Set(rows.map((r) => r.label));
  const rest = all.filter((r) => !shown.has(r.label));
  if (rest.length === 0) return <div style={{ display: "flex" }} />;
  const flagged = rest.filter((r) => flagData(r.label)).length;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.35, whiteSpace: "nowrap" }}>
      {flagged > 0 && <FlagStack rows={rest} size={size} max={5} />}
      <div style={{ display: "flex", fontSize: size * 0.68, fontWeight: 900, color: INK }}>{`+${rest.length} more${flagged >= rest.length / 2 ? " countries" : ""}`}</div>
    </div>
  );
}

/** Which countries the chart compares, when it isn't all of them: a headline like "Who Drinks the Most?" needs it. */
function scope(chart: ChartSpec): string {
  const m = (chart.subtitle ?? "").match(/\b30 (?:most populous countries|(?:biggest|largest|large) economies|biggest-emitting countries)|countries with (?:\d+M\+|1 million\+) people/i);
  return m ? ` · ${m[0].replace("1 million+", "1M+")}` : "";
}

/** The data's maker, short enough for the corner of the image. */
const shortSource = (s: string) => clip(s.replace(/\s+via .*$/i, "").replace(/^(UN|IMF),? World .*$/, "$1"), 28);

export function PostOgImage({
  headline,
  kicker,
  color,
  chart,
  fresh,
}: {
  /** The post's `poster:` line (6 words or so), or its title. */
  headline: string;
  kicker: string;
  color: string;
  chart: ChartSpec;
  fresh: Freshness;
}) {
  const { height } = OG_SIZE;
  // Largest size that fits two lines, or three for a long title.
  const size = [68, 62, 56, 50].find((s) => wrapLines(headline, 640, s) <= 2) ?? 44;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: "Inter", position: "relative" }}>
      <div style={{ display: "flex", flexDirection: "column", width: 700, height, padding: "28px 0 22px 44px", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Brand size={26} />
          <div style={{ display: "flex", fontSize: 17, fontWeight: 900, color, letterSpacing: 1.5, textTransform: "uppercase" }}>{kicker}</div>
        </div>
        <div style={{ display: "flex", marginTop: 14, fontSize: size, fontWeight: 900, color: INK, lineHeight: 1.0, letterSpacing: -size * 0.035 }}>{headline}</div>
        <div style={{ display: "flex", marginTop: 16 }}>
          <Badges fresh={fresh} color={color} size={21} />
        </div>
        <div style={{ display: "flex", flex: 1 }} />
        <div style={{ display: "flex", flexDirection: "column", width: 600 }}>
          <div style={{ display: "flex", fontSize: 18, fontWeight: 800, color: "#3c4043", marginBottom: 9 }}>{`${clip(chart.title ?? "", 64 - scope(chart).length)}${scope(chart)}`}</div>
          <Cards chart={chart} color={color} n={5} width={600} height={54} gap={7} />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10, height: 36 }}>
            <More chart={chart} n={5} size={30} />
            {chart.source && <div style={{ display: "flex", fontSize: 14, fontWeight: 600, color: GREY_TEXT, whiteSpace: "nowrap" }}>{`Source: ${shortSource(chart.source)}`}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Site-wide card (homepage, topic pages and posts without a chart). */
export function SiteOgImage({ kicker, title, color = BLUE_DARK }: { kicker: string; title: string; color?: string }) {
  const size = [84, 72, 64].find((s) => wrapLines(title, 660, s) * s <= 340) ?? 56;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: "Inter", position: "relative" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 740, height: OG_SIZE.height, padding: "52px 0 60px 56px", position: "relative" }}>
        <Brand size={34} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 24, fontWeight: 900, color, letterSpacing: 2.5, textTransform: "uppercase", marginBottom: 16 }}>{kicker}</div>
          <div style={{ display: "flex", fontSize: size, fontWeight: 900, color: INK, lineHeight: 1.0, letterSpacing: -size * 0.035 }}>{title}</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Small card preview (800×450) for the homepage, topic pages and lists. It carries no headline (the
 * card shows that next to it): the scene, the year, and the top three drawn large enough for a phone.
 */
export function PostThumbImage({ chart, color, fresh }: { chart: ChartSpec; color: string; fresh: Freshness }) {
  const { height } = THUMB_SIZE;
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", fontFamily: "Inter" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 490, height, padding: "24px 0 20px 26px", position: "relative" }}>
        <Badges fresh={fresh} color={color} size={23} />
        <Cards chart={chart} color={color} n={3} width={464} height={86} gap={10} />
        <More chart={chart} n={3} size={40} />
      </div>
    </div>
  );
}

const backgrounds = new Map<string, Promise<Buffer>>();

/** The photo scene at the image's size, with a white haze over its left side so text and cards stay readable. */
function background(scene: string, { width, height }: Size): Promise<Buffer> {
  const key = `${scene}@${width}`;
  if (!backgrounds.has(key)) {
    const haze = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><defs><linearGradient id="g"><stop stop-color="#fff" stop-opacity=".93"/><stop offset=".55" stop-color="#fff" stop-opacity=".84"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="${Math.round(width * 0.72)}" height="${height}" fill="url(#g)"/></svg>`;
    backgrounds.set(key, sharp(scene).resize(width, height).composite([{ input: Buffer.from(haze) }]).removeAlpha().raw().toBuffer());
  }
  return backgrounds.get(key)!;
}

type Size = { width: number; height: number };

/**
 * Draws one of the images above over a photo scene (a file path) and returns a JPEG. Only the text and cards go
 * through next/og, which is slow with photos; sharp puts them on the scene.
 */
export async function poster(front: React.ReactElement, scene: string, size: Size, headers?: Record<string, string>): Promise<Response> {
  const [png, back] = await Promise.all([new ImageResponse(front, { ...size, fonts: ogFonts() }).arrayBuffer(), background(scene, size)]);
  const jpg = await sharp(back, { raw: { ...size, channels: 3 } })
    .composite([{ input: Buffer.from(png) }])
    .jpeg({ quality: 84, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { ...headers, "Content-Type": "image/jpeg" } });
}
