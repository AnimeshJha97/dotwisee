// Photo scenes for the preview images: a bright, wide picture with one large, expressive person on the right and calm
// space on the left for the headline. The JPGs (1200×675) live in src/scenes/; they were made with an image generator,
// so the people are not real. See docs/POSTING.md.
//
// A post names its own with `scene:` in the frontmatter. Otherwise the first rule below whose pattern matches the
// post's title or chart title wins, and failing that the post's topic picks one.
import fs from "node:fs";
import path from "node:path";

const SCENE_DIR = path.join(process.cwd(), "src", "scenes");

// Ordered: more specific stories first ("electric car" before "car", "child deaths" before "births").
const RULES: [RegExp, string][] = [
  [/electric car|\bevs?\b/, "electric-car"],
  [/\bcars?\b|vehicle/, "traffic"],
  [/touris|travel|flight|airline|airport|holiday|destination|migrant|migration|immigra|emigra/, "airport"],
  [/refugee|displaced|asylum/, "refugee-road"],
  [/world cup|football|soccer|goals per/, "footballer"],
  [/olympic|medal/, "champion"],
  [/satellite|orbit/, "satellites"],
  [/\bspace\b|rocket/, "rocket"],
  [/\bai\b|artificial intelligence|chatbot|machine learning/, "ai"],
  [/compute|internet|smartphone|digital|software|\btech\b/, "compute"],
  [/nuclear/, "nuclear"],
  [/\bwind\b/, "wind"],
  [/solar/, "solar"],
  [/\bcoal\b/, "coal"],
  [/\boil\b|petrol|gasoline|crude/, "oil"],
  [/without electricity/, "lantern"],
  [/electricity|power use|energy use|\benergy\b/, "electricity"],
  [/co2|emission|carbon|greenhouse|pollution/, "factory"],
  [/wildfire|burned|\bfires?\b/, "wildfire"],
  [/forest|\btrees?\b/, "forest"],
  [/glacier|\bice\b|sea level/, "glacier"],
  [/warm|hottest|heat|temperature|climate/, "heat"],
  [/life expectancy|longevity/, "long-life"],
  [/median age|oldest|ageing|aging/, "median-age"],
  [/child (death|mortality)|infant/, "child-clinic"],
  [/birth|fertility|babies/, "baby"],
  [/vaccin/, "vaccine"],
  [/measles|disease|malaria|covid|epidemic/, "virus"],
  [/health|hospital|doctor/, "hospital"],
  [/obes/, "burger"],
  [/meat/, "grill"],
  [/wheat|harvest|farm/, "wheat"],
  [/diet|\bfood\b|calorie/, "food"],
  [/alcohol|drink|wine/, "wine"],
  [/smok|tobacco/, "smoking"],
  [/homicide|murder|crime|prison/, "night-street"],
  [/armed conflict|\bwar\b|conflict death/, "peace"],
  [/military|defen[cs]e|army/, "jet"],
  [/parliament/, "parliament"],
  [/election|\bvot/, "ballot"],
  [/democra|freedom/, "democracy"],
  [/happi/, "happy"],
  [/urban|cities|\bcity\b/, "city"],
  [/population|populous|people live/, "crowd"],
  [/university|degree|graduate/, "graduate"],
  [/school|student|pisa|maths|reading|literacy|education/, "school"],
  [/women in the workforce|women at work/, "women-work"],
  [/hours worked/, "hours"],
  [/productiv|output per hour/, "productivity"],
  [/unemploy|\bjobs?\b|workforce/, "jobs"],
  [/salar|wages?|\bpay\b/, "interview"],
  [/poverty|\bpoor/, "new-shop"],
  [/\bgold\b/, "gold"],
  [/\bsilver\b/, "silver"],
  [/interest rate|central bank/, "bank"],
  [/richest|wealth|billionaire/, "rich"],
  [/expensive|cost of living|\brent\b|housing|home prices/, "cafe"],
  [/inflation|prices/, "inflation"],
  [/trade|export|import|tariff/, "trade"],
  [/deficit|budget/, "deficit"],
  [/\bdebt|\bowe\b/, "debt"],
  [/inequality|gini/, "inequality"],
  [/grow/, "growth"],
  [/income|\bgdp\b|econom/, "economy"],
];

const BY_TOPIC: Record<string, string> = {
  money: "economy",
  careers: "jobs",
  tech: "compute",
  countries: "world",
  climate: "wind",
  people: "crowd",
};

/** File path of a scene by name, e.g. for the site-wide share image. */
export function sceneFile(name: string): string {
  const f = path.join(SCENE_DIR, `${name}.jpg`);
  return /^[a-z0-9-]+$/.test(name) && fs.existsSync(f) ? f : path.join(SCENE_DIR, "curious.jpg");
}

/** File path of a post's scene, from its `scene:` frontmatter or its title and topic. */
export function postScene(post: { scene?: string; title: string; chart?: { title?: string }; tags: string[] }): string {
  const text = `${post.title} ${post.chart?.title ?? ""}`.toLowerCase();
  return sceneFile(post.scene ?? RULES.find(([re]) => re.test(text))?.[1] ?? BY_TOPIC[post.tags[0] ?? ""] ?? "curious");
}
