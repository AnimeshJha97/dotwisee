import type { NextRequest } from "next/server";
import { getDb, type EventDoc, type ViewDoc } from "@/lib/server/db";
import { country, device, isBot, isKnownSlug, sameOrigin, today, visitorHash } from "@/lib/server/request";

export const dynamic = "force-dynamic";

const EVENTS = new Set(["share", "copy_link", "download_image", "subscribe_form", "outbound"]);
const MAX_ACTIVE_MS = 60 * 60 * 1000;

function hostOf(u: unknown): string | null {
  if (typeof u !== "string" || !u) return null;
  try {
    return new URL(u).hostname.replace(/^www\./, "").slice(0, 100);
  } catch {
    return null;
  }
}

function str(v: unknown, max: number): string | null {
  return typeof v === "string" && v ? v.slice(0, max) : null;
}

/**
 * Receives the page-view beacons sent by <Tracker />.
 *  {t:"view", id, path, slug?, ref?, utm?}   a page was opened
 *  {t:"ping", id, ms, scroll}                time on page and scroll depth so far
 *  {t:"event", name, slug?, detail?}         a share, copy, download…
 * Always answers 204 so a failure never shows up for the reader.
 */
export async function POST(req: NextRequest) {
  const done = new Response(null, { status: 204 });
  if (isBot(req) || !sameOrigin(req)) return done;
  let body: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 2000) return done;
    body = JSON.parse(text);
  } catch {
    return done;
  }
  const db = await getDb().catch(() => null);
  if (!db) return done;
  const id = str(body.id, 40);
  const day = today();
  try {
    if (body.t === "view" && id && /^[\w-]{8,40}$/.test(id)) {
      const pathName = str(body.path, 200) ?? "/";
      const slug = isKnownSlug(body.slug) ? body.slug : null;
      const ref = hostOf(body.ref);
      const self = hostOf(`https://${req.headers.get("host")}`);
      const doc: ViewDoc = {
        _id: id,
        ts: new Date(),
        day,
        path: pathName,
        slug,
        visitor: visitorHash(req, day),
        ref: ref && ref !== self ? ref : null,
        utm: str(body.utm, 60),
        country: country(req),
        device: device(req),
        activeMs: 0,
        scroll: 0,
      };
      await db.collection<ViewDoc>("views").insertOne(doc).catch(() => {});
    } else if (body.t === "ping" && id) {
      const ms = Math.max(0, Math.min(MAX_ACTIVE_MS, Number(body.ms) || 0));
      const scroll = Math.max(0, Math.min(100, Math.round(Number(body.scroll) || 0)));
      await db.collection<ViewDoc>("views").updateOne({ _id: id }, { $max: { activeMs: ms, scroll } });
    } else if (body.t === "event" && typeof body.name === "string" && EVENTS.has(body.name)) {
      const doc: EventDoc = {
        ts: new Date(),
        day,
        name: body.name,
        slug: isKnownSlug(body.slug) ? body.slug : null,
        detail: str(body.detail, 60) ?? undefined,
        visitor: visitorHash(req, day),
      };
      await db.collection<EventDoc>("events").insertOne(doc);
    }
  } catch {
    /* never fail the reader's page */
  }
  return done;
}
