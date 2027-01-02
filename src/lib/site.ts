// Site-wide settings. Values that differ per deploy come from environment
// variables set in Vercel (Project → Settings → Environment Variables).

function urlList(v?: string): string[] {
  return (v ?? "").split(",").map((s) => s.trim()).filter((s) => /^https:\/\//.test(s));
}

export const site = {
  name: "Dotwisee",
  tagline: "Find your dot.",
  description:
    "Daily data stories in charts: how countries compare on money, work, tech, climate and life, for readers everywhere.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://dotwisee.com").replace(/\/$/, ""),
  // Default byline. A post can override it with `author:` in its frontmatter.
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME || "Dotwisee Editors",
  // Shown on Contact, Privacy and Corrections. Leave empty to show a placeholder.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  parent: { name: "Arkion Labs", url: "https://arkionlabs.in" },
  // Dotwisee's own pages elsewhere (LinkedIn, X, Pinterest...), comma separated. Listed as
  // `sameAs` in the structured data, so search engines connect them to the site.
  // The env var replaces this default, so include LinkedIn when you set it.
  profiles: urlList(process.env.NEXT_PUBLIC_SITE_PROFILES || "https://www.linkedin.com/company/dotwisee"),
  linkedin: "https://www.linkedin.com/company/dotwisee",
  // The same for the default author (e.g. their LinkedIn page).
  authorProfiles: urlList(process.env.NEXT_PUBLIC_AUTHOR_PROFILES),
  // Google AdSense: set NEXT_PUBLIC_ADSENSE_CLIENT to "ca-pub-XXXXXXXXXXXXXXXX".
  // Ads, the AdSense script and /ads.txt stay off until it is set.
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "",
  // Ad units. All sit outside the article text: sidebar (desktop), after the
  // article, and at the bottom of the homepage.
  adSlots: {
    sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR || "",
    article: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE || "",
    home: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME || "",
  },
  // Set NEXT_PUBLIC_AD_PREVIEW=1 to see dashed boxes where ads will go.
  adPreview: process.env.NEXT_PUBLIC_AD_PREVIEW === "1",
};

export type Topic = { tag: string; name: string; blurb: string; intro?: string; color: string; tint: string };

// The content pillars. Tags matching these get a nav link,
// a colour and a topic page even before they have posts.
export const topics: Topic[] = [
  { tag: "money", name: "Money", blurb: "Salaries, prices, rent and what money buys around the world.",
    intro: "This page collects our charts on national economies, incomes and prices. They cover which countries have the biggest and fastest-growing economies, how much people earn once local prices are counted, where inflation and government debt are highest, and how gold, silver and food prices have moved over the decades.",
    color: "#0b7a35", tint: "#e3f5e9" },
  { tag: "careers", name: "Careers", blurb: "Jobs, pay and skills compared across countries.",
    intro: "This page collects our charts on work and education. They show where unemployment is highest and lowest, how many hours people work and how much they produce in an hour, how many women are in the workforce, and how years of schooling and university degrees have spread.",
    color: "#c2410c", tint: "#fdebdf" },
  { tag: "tech", name: "Tech & AI", blurb: "Who builds, funds and uses technology, country by country.",
    intro: "This page collects our charts on technology. They show which countries build the most powerful AI models and how fast AI training is growing, who launches the most objects into space, where electric cars are taking over, and how new technology changes the demand for electricity.",
    color: "#5b3fd6", tint: "#ece8fd" },
  { tag: "countries", name: "Countries", blurb: "How the world's countries rank on the measures that matter.",
    intro: "This page collects our country rankings. They compare countries on the size of their economies, population, health, democracy, military spending, energy and even World Cup goals, with 20 to 30 countries or more in most charts so you can look for yours.",
    color: "#0f766e", tint: "#dcf3f0" },
  { tag: "climate", name: "Climate & energy", blurb: "Heat, emissions and how the world makes its power.",
    intro: "This page collects our charts on climate and energy. They show which countries emit the most CO2 in total, per person and through history, how fast the world is warming, and how much electricity comes from coal, nuclear, solar and wind.",
    color: "#1b64be", tint: "#e2eefc" },
  { tag: "people", name: "People & health", blurb: "Population, health, education and how we live.",
    intro: "This page collects our charts on people and health. They cover life expectancy, births and child deaths, vaccination, obesity, smoking and drinking, where migrants and refugees live, and how the world's population is changing.",
    color: "#a21caf", tint: "#f7e6fa" },
];

/** The stories people search for most, in order, for "The big rankings" on the homepage. Edit freely. */
export const popular = [
  "biggest-economies",
  "richest-countries-gdp-per-person",
  "happiest-countries",
  "most-expensive-countries",
  "inflation-by-country",
  "life-expectancy",
  "military-spending-by-country",
  "hottest-years",
  "gold-price",
  "pisa-scores",
  "fastest-growing-economies",
  "most-world-cup-goals-by-country",
];

const fallback = { color: "#4b5563", tint: "#eceae4" };

export function topicOf(tag: string): Topic {
  return (
    topics.find((t) => t.tag === tag) ?? {
      tag,
      name: tag.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase()),
      blurb: "",
      ...fallback,
    }
  );
}

export function topicName(tag: string): string {
  return topicOf(tag).name;
}

export function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
