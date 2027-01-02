import moved from "@/lib/moved.json";
import type { Db } from "mongodb";
import { topicName } from "@/lib/site";
import type { EventDoc, SubscriberDoc, ViewDoc } from "./db";
import { postIndex, today } from "./request";

export type DayPoint = { day: string; views: number; visitors: number };
export type PostRow = {
  slug: string;
  title: string;
  date: string;
  category: string;
  views: number;
  visitors: number;
  avgSeconds: number;
  avgScroll: number;
  readThrough: number; // share of views that scrolled 75%+
  likes: number; // all-time
  likesInRange: number;
  shares: number;
};
export type Count = { key: string; n: number; extra?: number };

export function rangeDays(n: number): string[] {
  const out: string[] = [];
  const now = new Date();
  for (let i = n - 1; i >= 0; i--) out.push(today(new Date(now.getTime() - i * 86400_000)));
  return out;
}

const avg = (sum: number, n: number) => (n ? sum / n : 0);

export async function loadStats(db: Db, days: number, slug?: string) {
  const range = rangeDays(days);
  const start = range[0];
  const views = db.collection<ViewDoc>("views");
  const events = db.collection<EventDoc>("events");
  // Posts that changed address keep their history: old slugs count towards the new one.
  const old = slug ? Object.entries(moved).filter(([, to]) => to === slug).map(([from]) => from) : [];
  const slugs = slug ? { $in: [slug, ...old] } : undefined;
  const now = { $set: { slug: { $switch: { branches: Object.entries(moved).map(([from, to]) => ({ case: { $eq: ["$slug", from] }, then: to })), default: "$slug" } } } };
  const match: Record<string, unknown> = { day: { $gte: start } };
  if (slugs) match.slug = slugs;

  const [daily, perPost, refs, countries, devices, pages, eventCounts, likeCounts, engaged, live, subs, subDaily, lastCampaign] =
    await Promise.all([
      views
        .aggregate<{ _id: string; views: number; visitors: number }>([
          { $match: match },
          { $group: { _id: { day: "$day", v: "$visitor" }, n: { $sum: 1 } } },
          { $group: { _id: "$_id.day", views: { $sum: "$n" }, visitors: { $sum: 1 } } },
        ])
        .toArray(),
      views
        .aggregate<{ _id: string; views: number; visitors: number; ms: number; timed: number; scroll: number; deep: number }>([
          { $match: { ...match, slug: slugs ?? { $ne: null } } },
          now,
          { $group: { _id: { s: "$slug", d: "$day", v: "$visitor" }, n: { $sum: 1 }, ms: { $sum: "$activeMs" }, timed: { $sum: { $cond: [{ $gt: ["$activeMs", 0] }, 1, 0] } }, scroll: { $sum: "$scroll" }, deep: { $sum: { $cond: [{ $gte: ["$scroll", 75] }, 1, 0] } } } },
          { $group: { _id: "$_id.s", views: { $sum: "$n" }, visitors: { $sum: 1 }, ms: { $sum: "$ms" }, timed: { $sum: "$timed" }, scroll: { $sum: "$scroll" }, deep: { $sum: "$deep" } } },
        ])
        .toArray(),
      views.aggregate<{ _id: string | null; n: number }>([{ $match: match }, { $group: { _id: { $ifNull: ["$utm", "$ref"] }, n: { $sum: 1 } } }, { $sort: { n: -1 } }, { $limit: 12 }]).toArray(),
      views.aggregate<{ _id: string | null; n: number }>([{ $match: match }, { $group: { _id: "$country", n: { $sum: 1 } } }, { $sort: { n: -1 } }, { $limit: 12 }]).toArray(),
      views.aggregate<{ _id: string; n: number }>([{ $match: match }, { $group: { _id: "$device", n: { $sum: 1 } } }, { $sort: { n: -1 } }]).toArray(),
      slug
        ? Promise.resolve([])
        : views.aggregate<{ _id: string; n: number }>([{ $match: { ...match, slug: null } }, { $group: { _id: "$path", n: { $sum: 1 } } }, { $sort: { n: -1 } }, { $limit: 10 }]).toArray(),
      events.aggregate<{ _id: { name: string; slug: string | null }; n: number }>([{ $match: match }, now, { $group: { _id: { name: "$name", slug: "$slug" }, n: { $sum: 1 } } }]).toArray(),
      db.collection<{ _id: string; n: number }>("likeCounts").find(slug ? { _id: slug } : {}).toArray(),
      views
        .aggregate<{ _id: null; ms: number; timed: number; scroll: number; n: number }>([
          { $match: match },
          { $group: { _id: null, ms: { $sum: "$activeMs" }, timed: { $sum: { $cond: [{ $gt: ["$activeMs", 0] }, 1, 0] } }, scroll: { $sum: "$scroll" }, n: { $sum: 1 } } },
        ])
        .toArray(),
      views.countDocuments({ ts: { $gte: new Date(Date.now() - 30 * 60_000) }, ...(slugs ? { slug: slugs } : {}) }),
      slug ? Promise.resolve([]) : db.collection<SubscriberDoc>("subscribers").aggregate<{ _id: string; n: number }>([{ $group: { _id: "$status", n: { $sum: 1 } } }]).toArray(),
      events.aggregate<{ _id: string; n: number }>([{ $match: { day: { $gte: start }, name: { $in: ["subscribe", "unsubscribe"] } } }, { $group: { _id: "$name", n: { $sum: 1 } } }]).toArray(),
      slug ? Promise.resolve(null) : db.collection("campaigns").find({}).sort({ ts: -1 }).limit(1).next(),
    ]);

  const byDay = new Map(daily.map((d) => [d._id, d]));
  const series: DayPoint[] = range.map((day) => ({ day, views: byDay.get(day)?.views ?? 0, visitors: byDay.get(day)?.visitors ?? 0 }));

  const ev = (name: string, s?: string | null) =>
    eventCounts.filter((e) => e._id.name === name && (s === undefined || e._id.slug === s)).reduce((a, e) => a + e.n, 0);
  const likesAll = new Map(likeCounts.map((l) => [l._id, l.n]));

  const index = postIndex();
  const info = new Map(index.map((p) => [p.slug, p]));
  const rows: PostRow[] = perPost.map((r) => {
    const p = info.get(r._id);
    return {
      slug: r._id,
      title: p?.title ?? r._id,
      date: p?.date ?? "",
      category: p?.tags[0] ?? "other",
      views: r.views,
      visitors: r.visitors,
      avgSeconds: avg(r.ms, r.timed) / 1000,
      avgScroll: avg(r.scroll, r.views),
      readThrough: avg(r.deep, r.views) * 100,
      likes: likesAll.get(r._id) ?? 0,
      likesInRange: ev("like", r._id) - ev("unlike", r._id),
      shares: ev("share", r._id) + ev("copy_link", r._id) + ev("download_image", r._id),
    };
  });
  rows.sort((a, b) => b.views - a.views);

  // Per category (a post's first tag is its category).
  const cats = new Map<string, { views: number; ms: number; posts: number; likes: number }>();
  for (const r of rows) {
    const c = cats.get(r.category) ?? { views: 0, ms: 0, posts: 0, likes: 0 };
    c.views += r.views;
    c.ms += r.avgSeconds * r.views;
    c.posts += 1;
    c.likes += r.likesInRange;
    cats.set(r.category, c);
  }
  const categories = [...cats.entries()]
    .map(([tag, c]) => ({ tag, name: topicName(tag), views: c.views, avgSeconds: avg(c.ms, c.views), posts: c.posts, likes: c.likes }))
    .sort((a, b) => b.views - a.views);

  const e = engaged[0];
  const subStatus = new Map(subs.map((s) => [s._id, s.n]));
  const subEv = new Map(subDaily.map((s) => [s._id, s.n]));
  return {
    range,
    series,
    totals: {
      views: series.reduce((a, d) => a + d.views, 0),
      visitors: series.reduce((a, d) => a + d.visitors, 0),
      avgSeconds: e ? avg(e.ms, e.timed) / 1000 : 0,
      avgScroll: e ? avg(e.scroll, e.n) : 0,
      likes: ev("like") - ev("unlike"),
      shares: ev("share") + ev("copy_link") + ev("download_image"),
      outbound: ev("outbound"),
      live,
    },
    rows,
    categories,
    referrers: refs.map((r) => ({ key: r._id ?? "Direct or unknown", n: r.n })),
    countries: countries.map((r) => ({ key: r._id ?? "Unknown", n: r.n })),
    devices: devices.map((r) => ({ key: r._id, n: r.n })),
    pages: pages.map((r) => ({ key: r._id, n: r.n })),
    subscribers: {
      confirmed: subStatus.get("confirmed") ?? 0,
      pending: subStatus.get("pending") ?? 0,
      unsubscribed: subStatus.get("unsubscribed") ?? 0,
      joined: subEv.get("subscribe") ?? 0,
      left: subEv.get("unsubscribe") ?? 0,
      formOpens: ev("subscribe_form"),
    },
    lastCampaign: lastCampaign as null | { ts: Date; slugs: string[]; recipients: number; sent: number; failed: number },
  };
}

export type Stats = Awaited<ReturnType<typeof loadStats>>;
