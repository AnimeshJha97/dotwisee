import { site } from "@/lib/site";

// Sends email through Resend (resend.com). Needs RESEND_API_KEY and EMAIL_FROM,
// e.g. EMAIL_FROM="Dotwisee <charts@arkionlabs.in>" on a domain verified in Resend.

export type Mail = { to: string; subject: string; html: string; text: string; headers?: Record<string, string> };

export function emailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
}

function payload(m: Mail) {
  return {
    from: process.env.EMAIL_FROM,
    to: [m.to],
    subject: m.subject,
    html: m.html,
    text: m.text,
    headers: m.headers,
    ...(site.contactEmail ? { reply_to: site.contactEmail } : {}),
  };
}

async function call(path: string, body: unknown): Promise<{ ok: boolean; status: number; error?: string }> {
  const r = await fetch(`${process.env.RESEND_API_BASE || "https://api.resend.com"}${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (r.ok) return { ok: true, status: r.status };
  const text = await r.text().catch(() => "");
  return { ok: false, status: r.status, error: text.slice(0, 300) };
}

export async function sendOne(m: Mail) {
  if (!emailConfigured()) return { ok: false, status: 503, error: "email is not set up" };
  return call("/emails", payload(m));
}

/** Sends up to 100 emails per request (Resend's batch limit), pausing between requests. */
export async function sendMany(mails: Mail[]): Promise<{ sent: number; failed: number; errors: string[] }> {
  let sent = 0;
  let failed = 0;
  const errors: string[] = [];
  for (let i = 0; i < mails.length; i += 100) {
    const chunk = mails.slice(i, i + 100);
    const r = await call("/emails/batch", chunk.map(payload));
    if (r.ok) sent += chunk.length;
    else {
      failed += chunk.length;
      if (r.error) errors.push(`${r.status}: ${r.error}`);
      if (r.status === 429) break; // daily or monthly quota reached; try again next run
    }
    await new Promise((res) => setTimeout(res, 600));
  }
  return { sent, failed, errors };
}

export function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** Simple, light email layout that renders well in Gmail, Outlook and Apple Mail. */
export function layout(opts: { preheader: string; body: string; footer: string }): string {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"></head>
<body style="margin:0;background:#f7f6f2;font-family:-apple-system,Segoe UI,Inter,Arial,sans-serif;color:#16181d">
<span style="display:none;max-height:0;overflow:hidden">${esc(opts.preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f6f2"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #e7e5df;border-radius:14px">
<tr><td style="padding:22px 28px 0;font-weight:800;font-size:20px;letter-spacing:-0.02em">
<span style="color:#c3ccd8">●</span><span style="color:#257de0">●</span> ${esc(site.name)}</td></tr>
<tr><td style="padding:12px 28px 28px;font-size:16px;line-height:1.55">${opts.body}</td></tr>
</table>
<p style="max-width:600px;font-size:12px;line-height:1.5;color:#6b6b6b;padding:14px 8px 0;margin:0">${opts.footer}</p>
</td></tr></table></body></html>`;
}
