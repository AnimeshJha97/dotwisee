import type { NextRequest } from "next/server";
import { pingIndexNow } from "@/lib/server/indexnow";
import { sendNewPosts } from "@/lib/server/newsletter";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Sends the "new charts" email and tells search engines about new pages (IndexNow). Vercel Cron calls this once a day (see vercel.json) with
 * "Authorization: Bearer $CRON_SECRET". Add ?dry=1 to see what would be sent.
 */
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "unauthorised" }, { status: 401 });
  }
  const dryRun = req.nextUrl.searchParams.get("dry") === "1";
  // First, and it never throws: an email problem must not stop the search engines being told.
  const indexNow = await pingIndexNow({ dryRun });
  const result = await sendNewPosts({ dryRun });
  return Response.json({ ...result, indexNow });
}
