import type { NextRequest } from "next/server";
import { sendNewPosts } from "@/lib/server/newsletter";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Sends the "new charts" email. Vercel Cron calls this once a day (see vercel.json) with
 * "Authorization: Bearer $CRON_SECRET". Add ?dry=1 to see what would be sent.
 */
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "unauthorised" }, { status: 401 });
  }
  const result = await sendNewPosts({ dryRun: req.nextUrl.searchParams.get("dry") === "1" });
  return Response.json(result);
}
