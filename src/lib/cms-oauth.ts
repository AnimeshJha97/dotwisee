// GitHub sign-in for the Decap CMS editor at /admin.
// Needs a GitHub OAuth App (github.com → Settings → Developer settings → OAuth Apps) whose
// callback URL is <site>/api/callback, and two Vercel environment variables:
//   GITHUB_OAUTH_CLIENT_ID, GITHUB_OAUTH_CLIENT_SECRET
// Only GitHub accounts with write access to the repository can publish: GitHub enforces that.

export const STATE_COOKIE = "dw_cms_oauth_state";

export function oauthConfig() {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID || "";
  const clientSecret = process.env.GITHUB_OAUTH_CLIENT_SECRET || "";
  return { clientId, clientSecret, ready: Boolean(clientId && clientSecret) };
}

/**
 * The page the GitHub popup ends on. Decap's protocol: tell the opener we are
 * authorizing, wait for it to answer, then post the result back to that origin only.
 */
export function popupPage(status: "success" | "error", content: Record<string, string>): Response {
  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Signing in…</title></head>
<body style="font-family:system-ui;padding:2rem">
<p>${status === "success" ? "Signed in. You can close this window." : "Sign-in failed. Close this window and try again."}</p>
<script>
(function () {
  var message = ${JSON.stringify(message)};
  if (!window.opener) return;
  function receive(e) {
    if (e.origin !== window.location.origin) return;
    window.removeEventListener("message", receive, false);
    window.opener.postMessage(message, e.origin);
    setTimeout(function () { window.close(); }, 300);
  }
  window.addEventListener("message", receive, false);
  window.opener.postMessage("authorizing:github", window.location.origin);
})();
</script></body></html>`;
  return new Response(html, {
    status: status === "success" ? 200 : 400,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
}
