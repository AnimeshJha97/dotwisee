// Site-wide settings. Values that differ per deploy come from environment
// variables set in Vercel (Project → Settings → Environment Variables).

export const site = {
  name: "Dotwisee",
  tagline: "Find your dot.",
  description:
    "Daily data stories in charts: how countries compare on money, work, tech, climate and life, for readers everywhere.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://dotwisee.vercel.app").replace(/\/$/, ""),
  // Default byline. A post can override it with `author:` in its frontmatter.
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME || "Dotwisee Editors",
  // Shown on Contact, Privacy and Corrections. Leave empty to show a placeholder.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  parent: { name: "Arkion Labs", url: "https://arkionlabs.in" },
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

export type Topic = { tag: string; name: string; blurb: string; color: string; tint: string };

// The content pillars. Tags matching these get a nav link,
// a colour and a topic page even before they have posts.
export const topics: Topic[] = [
  { tag: "money", name: "Money", blurb: "Salaries, prices, rent and what money buys around the world.", color: "#0b7a35", tint: "#e3f5e9" },
  { tag: "careers", name: "Careers", blurb: "Jobs, pay and skills compared across countries.", color: "#c2410c", tint: "#fdebdf" },
  { tag: "tech", name: "Tech & AI", blurb: "Who builds, funds and uses technology, country by country.", color: "#5b3fd6", tint: "#ece8fd" },
  { tag: "countries", name: "Countries", blurb: "How the world's countries rank on the measures that matter.", color: "#0f766e", tint: "#dcf3f0" },
  { tag: "climate", name: "Climate & energy", blurb: "Heat, emissions and how the world makes its power.", color: "#1b64be", tint: "#e2eefc" },
  { tag: "people", name: "People & health", blurb: "Population, health, education and how we live.", color: "#a21caf", tint: "#f7e6fa" },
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
