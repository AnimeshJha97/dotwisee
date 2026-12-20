import type { NextRequest } from "next/server";
import { getDb, type EventDoc, type SubscriberDoc } from "@/lib/server/db";
import { emailConfigured, sendOne } from "@/lib/server/email";
import { country, isBot, isKnownSlug, sameOrigin, today, visitorHash } from "@/lib/server/request";
import { confirmMail, newToken, validEmail } from "@/lib/server/subscribers";

export const dynamic = "force-dynamic";

const ok = (message: string) => Response.json({ ok: true, message });
const fail = (message: string, status = 400) => Response.json({ ok: false, message }, { status });

/** POST {email, slug?, website?} → sends a confirmation email (double opt-in). */
export async function POST(req: NextRequest) {
  if (isBot(req) || !sameOrigin(req)) return fail("Please subscribe from the website.", 403);
  const body = (await req.json().catch(() => ({}))) as { email?: unknown; slug?: unknown; website?: unknown };
  // "website" is a hidden field people never fill in; bots do.
  if (body.website) return ok("Check your inbox to confirm.");
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!validEmail(email)) return fail("That email doesn't look right.");

  const db = await getDb().catch(() => null);
  if (!db || !emailConfigured()) return fail("Subscriptions open soon. Please try again later.", 503);

  const day = today();
  const visitor = visitorHash(req, day);
  const events = db.collection<EventDoc>("events");
  // At most 5 sign-up attempts per reader per day.
  if ((await events.countDocuments({ day, name: "subscribe_attempt", visitor })) >= 5) {
    return fail("Too many tries today. Please try again tomorrow.", 429);
  }
  await events.insertOne({ ts: new Date(), day, name: "subscribe_attempt", slug: isKnownSlug(body.slug) ? body.slug : null, visitor });

  const subs = db.collection<SubscriberDoc>("subscribers");
  const existing = await subs.findOne({ email });
  if (existing?.status === "confirmed") return ok("You're already subscribed. Thanks!");
  // Don't resend a confirmation more than once every 10 minutes.
  if (existing?.confirmSentAt && Date.now() - existing.confirmSentAt.getTime() < 10 * 60 * 1000) {
    return ok("We've sent you a confirmation email. Check your inbox (and spam folder).");
  }
  const token = existing?.token ?? newToken();
  await subs.updateOne(
    { email },
    {
      $set: { status: "pending", confirmSentAt: new Date() },
      $setOnInsert: { email, token, createdAt: new Date(), source: isKnownSlug(body.slug) ? body.slug : null, country: country(req) },
    },
    { upsert: true },
  );
  const sent = await sendOne(confirmMail(email, token));
  if (!sent.ok) {
    console.error("confirm email failed", sent.status, sent.error);
    return fail("We couldn't send the email just now. Please try again later.", 502);
  }
  return ok("Almost done: check your inbox and tap the link to confirm.");
}
