import type { NextRequest } from "next/server";
import { STATE_COOKIE, oauthConfig, popupPage } from "@/lib/cms-oauth";

export const dynamic = "force-dynamic";

// Step 2: GitHub sends the popup back here with a code; swap it for a token and hand it to the editor.
export async function GET(request: NextRequest) {
  const { clientId, clientSecret, ready } = oauthConfig();
  if (!ready) return popupPage("error", { message: "GitHub sign-in is not set up (missing OAuth env vars)." });

  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const expected = request.cookies.get(STATE_COOKIE)?.value;
  if (!code || !state || !expected || state !== expected) {
    return popupPage("error", { message: "Sign-in expired or was tampered with. Please try again." });
  }

  const r = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code }),
    cache: "no-store",
  });
  const data = (await r.json().catch(() => ({}))) as { access_token?: string; error_description?: string };
  if (!r.ok || !data.access_token) {
    return popupPage("error", { message: data.error_description || "GitHub did not return a token." });
  }

  const res = popupPage("success", { token: data.access_token, provider: "github" });
  res.headers.append("Set-Cookie", `${STATE_COOKIE}=; Path=/api; Max-Age=0; HttpOnly; Secure; SameSite=Lax`);
  return res;
}
