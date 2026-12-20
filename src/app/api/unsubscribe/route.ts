import type { NextRequest } from "next/server";
import { getDb, type EventDoc, type SubscriberDoc } from "@/lib/server/db";
import { today } from "@/lib/server/request";

export const dynamic = "force-dynamic";

async function unsubscribe(token: string): Promise<boolean> {
  const db = await getDb().catch(() => null);
  if (!db || !/^[\w-]{20,64}$/.test(token)) return false;
  const subs = db.collection<SubscriberDoc>("subscribers");
  const sub = await subs.findOne({ token });
  if (!sub) return false;
  if (sub.status !== "unsubscribed") {
    await subs.updateOne({ token }, { $set: { status: "unsubscribed", unsubscribedAt: new Date() } });
    if (sub.status === "confirmed") {
      await db.collection<EventDoc>("events").insertOne({ ts: new Date(), day: today(), name: "unsubscribe", slug: null, visitor: "" });
    }
  }
  return true;
}

/**
 * POST: one-click unsubscribe from the mail app (List-Unsubscribe-Post) and from the
 * button on /unsubscribe. A plain GET never unsubscribes, because email scanners open links.
 */
export async function POST(req: NextRequest) {
  let token = req.nextUrl.searchParams.get("token") ?? "";
  if (!token) {
    const form = await req.formData().catch(() => null);
    token = String(form?.get("token") ?? "");
  }
  const done = await unsubscribe(token);
  const fromForm = (req.headers.get("content-type") ?? "").includes("form") && !req.nextUrl.searchParams.get("token");
  if (fromForm) return Response.redirect(new URL(`/unsubscribe?done=${done ? 1 : 0}`, req.nextUrl.origin), 303);
  return new Response(done ? "Unsubscribed" : "Unknown link", { status: done ? 200 : 404 });
}

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token") ?? "";
  return Response.redirect(new URL(`/unsubscribe?token=${encodeURIComponent(token)}`, req.nextUrl.origin), 303);
}
