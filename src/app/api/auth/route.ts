import type { NextRequest } from "next/server";
import { STATE_COOKIE, oauthConfig, popupPage } from "@/lib/cms-oauth";

export const dynamic = "force-dynamic";

// Step 1 of the editor's GitHub sign-in: send the popup to GitHub.
export function GET(request: NextRequest) {
  const { clientId, ready } = oauthConfig();
  if (!ready) return popupPage("error", { message: "GitHub sign-in is not set up (missing OAuth env vars)." });

  const state = crypto.randomUUID();
  const authorize = new URL("https://github.com/login/oauth/authorize");
  authorize.searchParams.set("client_id", clientId);
  authorize.searchParams.set("redirect_uri", new URL("/api/callback", request.nextUrl.origin).toString());
  // Decap needs "repo" to read and commit posts ("public_repo" is enough while the repo is public).
  authorize.searchParams.set("scope", request.nextUrl.searchParams.get("scope") || "repo");
  authorize.searchParams.set("state", state);

  const headers = new Headers({ Location: authorize.toString(), "Cache-Control": "no-store" });
  headers.append(
    "Set-Cookie",
    `${STATE_COOKIE}=${state}; Path=/api; Max-Age=600; HttpOnly; Secure; SameSite=Lax`,
  );
  return new Response(null, { status: 302, headers });
}
