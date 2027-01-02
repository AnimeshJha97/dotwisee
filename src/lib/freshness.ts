import type { ChartSpec } from "./chart";

/** What a post must say about its numbers: the year of the post, and where the newest data stands. */
export type Freshness = { badge?: string; note?: string };

/**
 * "2027 UPDATE" plus "Newest data: 2025", or "2027" plus "IMF forecast" when the numbers really are for this year.
 * Never lets an older number pass for a new one.
 */
export function freshness(post: { date: string; updated?: string; dataYear?: number; chart?: ChartSpec }): Freshness {
  const year = (post.updated ?? post.date).slice(0, 4);
  if (!post.dataYear) return { badge: year };
  if (post.dataYear > Number(year)) return { badge: `${year} update`, note: `Forecast for ${post.dataYear}` };
  if (String(post.dataYear) !== year) return { badge: `${year} update`, note: `Newest data: ${post.dataYear}` };
  const source = post.chart?.source ?? "";
  const note = /\bIMF\b|International Monetary Fund/.test(source) ? "IMF forecast" : /\bUN\b|United Nations|World Population Prospects/.test(source) ? "UN projection" : "Latest data";
  return { badge: year, note };
}
