import type { NextRequest } from "next/server";
import { getDb, type EventDoc, type SubscriberDoc } from "@/lib/server/db";
import { today } from "@/lib/server/request";

export const dynamic = "force-dynamic";

/** The link in the confirmation email. */
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token") ?? "";
  const to = (status: string) => Response.redirect(new URL(`/subscribed?status=${status}`, req.nextUrl.origin), 303);
  const db = await getDb().catch(() => null);
  if (!db || !/^[\w-]{20,64}$/.test(token)) return to("invalid");
  const subs = db.collection<SubscriberDoc>("subscribers");
  const sub = await subs.findOne({ token });
  if (!sub) return to("invalid");
  if (sub.status !== "confirmed") {
    await subs.updateOne({ token }, { $set: { status: "confirmed", confirmedAt: new Date() }, $unset: { unsubscribedAt: "" } });
    await db.collection<EventDoc>("events").insertOne({ ts: new Date(), day: today(), name: "subscribe", slug: sub.source, visitor: "" });
  }
  return to("confirmed");
}
