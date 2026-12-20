import crypto from "node:crypto";
import type { NextRequest } from "next/server";
import { getDb, type EventDoc } from "@/lib/server/db";
import { isBot, isKnownSlug, sameOrigin, today, visitorHash } from "@/lib/server/request";

export const dynamic = "force-dynamic";

type LikeCount = { _id: string; n: number };

/** GET /api/like?slug=… → { count } */
export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");
  if (!isKnownSlug(slug)) return Response.json({ count: 0, enabled: false }, { status: 404 });
  const db = await getDb().catch(() => null);
  if (!db) return Response.json({ count: 0, enabled: false });
  const doc = await db.collection<LikeCount>("likeCounts").findOne({ _id: slug });
  return Response.json(
    { count: doc?.n ?? 0, enabled: true },
    { headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=300" } },
  );
}

/** POST {slug, liked: true|false} → { count }. One like per reader per post per day. */
export async function POST(req: NextRequest) {
  if (isBot(req) || !sameOrigin(req)) return Response.json({ error: "forbidden" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { slug?: unknown; liked?: unknown };
  if (!isKnownSlug(body.slug)) return Response.json({ error: "unknown post" }, { status: 404 });
  const slug = body.slug;
  const db = await getDb().catch(() => null);
  if (!db) return Response.json({ error: "likes are not set up" }, { status: 503 });

  const day = today();
  const visitor = visitorHash(req, day);
  const guardId = crypto.createHash("sha256").update(`${slug}|${visitor}`).digest("base64url").slice(0, 24);
  const guards = db.collection<{ _id: string; ts: Date }>("likeGuards");
  const counts = db.collection<LikeCount>("likeCounts");
  const liked = body.liked !== false;

  if (liked) {
    const fresh = await guards.insertOne({ _id: guardId, ts: new Date() }).then(() => true, () => false);
    if (fresh) {
      await counts.updateOne({ _id: slug }, { $inc: { n: 1 } }, { upsert: true });
      await db.collection<EventDoc>("events").insertOne({ ts: new Date(), day, name: "like", slug, visitor });
    }
  } else {
    // Take a like back. Never goes below zero.
    await guards.deleteOne({ _id: guardId });
    const r = await counts.updateOne({ _id: slug, n: { $gt: 0 } }, { $inc: { n: -1 } });
    if (r.modifiedCount) await db.collection<EventDoc>("events").insertOne({ ts: new Date(), day, name: "unlike", slug, visitor });
  }
  const doc = await counts.findOne({ _id: slug });
  return Response.json({ count: doc?.n ?? 0 });
}
