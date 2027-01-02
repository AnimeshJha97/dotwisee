import moved from "@/lib/moved.json";
import { site } from "@/lib/site";
import { getDb, type SubscriberDoc } from "./db";
import { emailConfigured, sendMany } from "./email";
import { postIndex, today } from "./request";
import { digestMail } from "./subscribers";

type SentPost = { _id: string; sentAt: Date; campaign: string | null };
export type Campaign = { ts: Date; slugs: string[]; recipients: number; sent: number; failed: number; errors: string[] };

const MAX_POSTS_PER_EMAIL = 6;

/** True when the post's page is live (deploys can lag a few minutes behind a commit). */
async function isLive(slug: string): Promise<boolean> {
  try {
    const r = await fetch(`${site.url}/posts/${slug}`, { method: "HEAD", cache: "no-store", redirect: "manual" });
    return r.status === 200;
  } catch {
    return false;
  }
}

/**
 * Emails confirmed subscribers about posts they haven't been told about yet: one email per
 * run listing every new post, so a day with several posts still means one email.
 * The first run only marks existing posts as sent, so nobody gets the whole back catalogue.
 */
export async function sendNewPosts(opts: { dryRun?: boolean } = {}) {
  const db = await getDb();
  if (!db) return { status: "skipped", reason: "the database is not set up (DB_URL / MONGODB_URI)" } as const;
  if (!emailConfigured()) return { status: "skipped", reason: "RESEND_API_KEY / EMAIL_FROM are not set" } as const;

  const sentPosts = db.collection<SentPost>("sentPosts");
  const published = postIndex().filter((p) => !p.draft && p.date && p.date <= today());

  if ((await sentPosts.estimatedDocumentCount()) === 0) {
    if (!opts.dryRun && published.length) {
      await sentPosts.insertMany(published.map((p) => ({ _id: p.slug, sentAt: new Date(), campaign: null })), { ordered: false }).catch(() => {});
    }
    return { status: "seeded", posts: published.length } as const;
  }

  const done = new Set((await sentPosts.find({}, { projection: { _id: 1 } }).toArray()).map((d) => d._id));
  // A post that only changed its address is not new.
  for (const [from, to] of Object.entries(moved)) if (done.has(from)) done.add(to);
  const candidates = published.filter((p) => !done.has(p.slug));
  const fresh = [];
  for (const p of candidates) if (await isLive(p.slug)) fresh.push(p);
  if (!fresh.length) return { status: "nothing-new" } as const;

  const posts = fresh.slice(0, MAX_POSTS_PER_EMAIL);
  const subs = await db
    .collection<SubscriberDoc>("subscribers")
    .find({ status: "confirmed" }, { projection: { email: 1, token: 1 } })
    .toArray();
  if (opts.dryRun) return { status: "dry-run", posts: posts.map((p) => p.slug), recipients: subs.length } as const;

  const result = subs.length ? await sendMany(subs.map((s) => digestMail(s.email, s.token, posts))) : { sent: 0, failed: 0, errors: [] };
  const campaign: Campaign = { ts: new Date(), slugs: fresh.map((p) => p.slug), recipients: subs.length, ...result };
  const { insertedId } = await db.collection<Campaign>("campaigns").insertOne(campaign);
  // Only mark posts as sent when the email went out (or there was nobody to send to).
  if (result.failed === 0 || result.sent > 0) {
    await sentPosts
      .insertMany(fresh.map((p) => ({ _id: p.slug, sentAt: new Date(), campaign: String(insertedId) })), { ordered: false })
      .catch(() => {});
  }
  return { status: "sent", posts: posts.map((p) => p.slug), recipients: subs.length, ...result } as const;
}
