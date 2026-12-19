// Site-wide settings. Values that differ per deploy come from environment
// variables set in Vercel (Project → Settings → Environment Variables).

export const site = {
  name: "Dotwisee",
  tagline: "Find your dot.",
  description:
    "Daily data stories in charts: how countries compare on money, work, tech and life, with India always in the picture.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://dotwisee.vercel.app").replace(/\/$/, ""),
  // Default byline. A post can override it with `author:` in its frontmatter.
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME || "Dotwisee Editors",
  // Shown on Contact, Privacy and Corrections. Leave empty to show a placeholder.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  parent: { name: "Arkion Labs", url: "https://arkionlabs.in" },
  // Google AdSense: set NEXT_PUBLIC_ADSENSE_CLIENT to "ca-pub-XXXXXXXXXXXXXXXX".
  // Ads, the AdSense script and /ads.txt stay off until it is set.
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "",
  adSlots: {
    inArticle: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE || "",
    feed: process.env.NEXT_PUBLIC_ADSENSE_SLOT_FEED || "",
  },
};

// The five content pillars from the playbook. Tags matching these get a nav link
// and a topic page even before they have posts.
export const topics: { tag: string; name: string; blurb: string }[] = [
  { tag: "money", name: "Money", blurb: "Salaries, prices, rent and what money buys around the world." },
  { tag: "careers", name: "Careers", blurb: "Jobs, pay and skills compared across countries." },
  { tag: "tech", name: "Tech & AI", blurb: "Who builds, funds and uses technology, country by country." },
  { tag: "countries", name: "Countries", blurb: "How the world's countries rank on the measures that matter." },
  { tag: "india", name: "India vs the world", blurb: "Where India stands, measure by measure." },
];

export function topicName(tag: string): string {
  return topics.find((t) => t.tag === tag)?.name ?? tag.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());
}

export function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
