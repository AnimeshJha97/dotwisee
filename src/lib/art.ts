// Illustrations for the preview images: a car on a car story, a plane on a travel story, and so on.
// The PNGs live in src/art/ (Microsoft Fluent Emoji 3D, MIT; see src/art/LICENSE.md).
//
// A post can choose its own with `art:` in the frontmatter (one name or a list of up to two, or "none").
// Otherwise the first rule below whose pattern matches the post's title or chart title wins, and failing
// that the post's topic picks one.
import fs from "node:fs";
import path from "node:path";

const ART_DIR = path.join(process.cwd(), "src", "art");

/** Every illustration name (the file names in src/art/, without .png). */
export function artNames(): string[] {
  return fs
    .readdirSync(ART_DIR)
    .filter((f) => f.endsWith(".png"))
    .map((f) => f.slice(0, -4))
    .sort();
}

// Ordered: more specific stories first ("electric car" before "car", "child deaths" before "births").
const RULES: [RegExp, string[]][] = [
  [/electric car|\bevs?\b/, ["car", "battery"]],
  [/\bcars?\b|vehicle/, ["car", "bus"]],
  [/touris|travel|flight|airline|airport|holiday|destination/, ["plane", "luggage"]],
  [/migrant|migration|immigra|emigra/, ["luggage", "plane"]],
  [/refugee|displaced|asylum/, ["tent", "luggage"]],
  [/world cup|football|soccer|goals per/, ["football", "trophy"]],
  [/olympic|medal/, ["trophy"]],
  [/\bspace\b|satellite|rocket|orbit/, ["rocket", "satellite"]],
  [/\bai\b|artificial intelligence|compute|chatbot|machine learning/, ["robot", "laptop"]],
  [/internet|smartphone|digital|software|\btech\b/, ["laptop"]],
  [/nuclear/, ["nuclear", "lightning"]],
  [/wind and solar|\bwind\b/, ["wind", "sun"]],
  [/solar/, ["sun", "lightning"]],
  [/\bcoal\b/, ["factory", "rock"]],
  [/\boil\b|petrol|gasoline|crude/, ["oil"]],
  [/electricity|power use|energy use|\benergy\b/, ["bulb", "plug"]],
  [/co2|emission|carbon|greenhouse|pollution/, ["factory", "smog"]],
  [/wildfire|burned|\bfires?\b/, ["fire"]],
  [/warm|hottest|heat|temperature|climate/, ["thermometer", "sun"]],
  [/life expectancy|longevity/, ["heart", "hourglass"]],
  [/child (death|mortality)|infant/, ["baby", "heart"]],
  [/birth|fertility|babies/, ["baby"]],
  [/vaccin|measles|disease|malaria|covid|epidemic/, ["syringe", "microbe"]],
  [/health ?care|hospital|doctor/, ["hospital", "pill"]],
  [/obes|diet|\bfood\b|calorie/, ["burger"]],
  [/alcohol|drink/, ["wine", "beer"]],
  [/smok|tobacco/, ["cigarette"]],
  [/homicide|murder|crime|prison/, ["siren"]],
  [/armed conflict|\bwar\b|conflict death/, ["dove", "helmet"]],
  [/military|defen[cs]e|army/, ["helmet", "shield"]],
  [/democra|election|\bvot/, ["ballot", "parliament"]],
  [/happi/, ["smile"]],
  [/urban|cities|\bcity\b/, ["city"]],
  [/population|populous|people live/, ["family", "people"]],
  [/university|degree|graduate/, ["graduation"]],
  [/school|student|pisa|maths|reading|literacy|education/, ["books", "school"]],
  [/women in the workforce|women at work/, ["woman-worker", "briefcase"]],
  [/hours worked|productiv|output per hour/, ["alarm-clock", "briefcase"]],
  [/unemploy|\bjobs?\b|workforce|salar|wages?|\bpay\b/, ["briefcase", "worker"]],
  [/poverty|\bpoor/, ["coin", "house"]],
  [/richest|wealth/, ["money-bag", "banknotes"]],
  [/inflation|prices|cost of living/, ["cart", "chart-up"]],
  [/trade|export|import|tariff/, ["ship", "package"]],
  [/\bdebt|deficit|\bowe\b|budget/, ["receipt", "bank"]],
  [/inequality|gini/, ["scales"]],
  [/\brent\b|housing|home prices/, ["house"]],
  [/income|\bgdp\b|econom/, ["money-bag", "chart-up"]],
];

const BY_TOPIC: Record<string, string[]> = {
  money: ["money-bag"],
  careers: ["briefcase"],
  tech: ["laptop"],
  countries: ["globe"],
  climate: ["globe"],
  people: ["family"],
};

/** The illustrations for a post (0–2 names), from its `art:` frontmatter or its title and topic. */
export function pickArt(opts: { art?: string[]; title: string; chartTitle?: string; tags: string[] }): string[] {
  if (opts.art) return opts.art.filter((a) => a !== "none").slice(0, 2);
  const text = `${opts.title} ${opts.chartTitle ?? ""}`.toLowerCase();
  for (const [re, art] of RULES) if (re.test(text)) return art;
  return BY_TOPIC[opts.tags[0] ?? ""] ?? ["globe"];
}

const cache = new Map<string, string | null>();

/** data: URL of an illustration's PNG, or null when there is no such file. */
export function artData(name: string): string | null {
  if (!cache.has(name)) {
    const f = path.join(ART_DIR, `${name}.png`);
    cache.set(name, /^[a-z0-9-]+$/.test(name) && fs.existsSync(f) ? `data:image/png;base64,${fs.readFileSync(f).toString("base64")}` : null);
  }
  return cache.get(name) ?? null;
}
