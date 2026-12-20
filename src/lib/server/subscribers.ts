import crypto from "node:crypto";
import { site } from "@/lib/site";
import { esc, layout, type Mail } from "./email";

export function newToken(): string {
  return crypto.randomBytes(24).toString("base64url");
}

export function validEmail(v: unknown): v is string {
  return typeof v === "string" && v.length <= 254 && /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i.test(v);
}

export const unsubscribeUrl = (token: string) => `${site.url}/unsubscribe?token=${encodeURIComponent(token)}`;
const oneClickUrl = (token: string) => `${site.url}/api/unsubscribe?token=${encodeURIComponent(token)}`;

export function unsubscribeHeaders(token: string): Record<string, string> {
  return {
    "List-Unsubscribe": `<${oneClickUrl(token)}>${site.contactEmail ? `, <mailto:${site.contactEmail}?subject=unsubscribe>` : ""}`,
    "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
  };
}

export function confirmMail(email: string, token: string): Mail {
  const link = `${site.url}/api/subscribe/confirm?token=${encodeURIComponent(token)}`;
  return {
    to: email,
    subject: `Confirm your ${site.name} subscription`,
    text: `Tap this link to start getting new ${site.name} charts by email:\n${link}\n\nIf you didn't ask for this, ignore this email and you won't hear from us again.`,
    html: layout({
      preheader: "One tap and you're in.",
      body: `<p style="margin:0 0 14px;font-size:22px;font-weight:700;line-height:1.25">One tap and you're in</p>
<p style="margin:0 0 20px">Confirm your email to get new charts from ${esc(site.name)} when they come out. Free, at most one email a day, and you can leave any time.</p>
<p style="margin:0 0 20px"><a href="${esc(link)}" style="display:inline-block;background:#1b64be;color:#ffffff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:999px">Confirm my subscription</a></p>
<p style="margin:0;font-size:14px;color:#5f5f5f">If you didn't ask for this, ignore this email and you won't hear from us again.</p>`,
      footer: `You got this email because someone entered this address at ${esc(site.url.replace(/^https?:\/\//, ""))}.`,
    }),
  };
}

export type DigestPost = { slug: string; title: string; summary: string };

export function digestMail(email: string, token: string, posts: DigestPost[]): Mail {
  const lead = posts[0];
  const subject = posts.length === 1 ? lead.title : `${lead.title} + ${posts.length - 1} more new chart${posts.length > 2 ? "s" : ""}`;
  const utm = "utm_source=newsletter&utm_medium=email";
  const items = posts
    .map((p, i) => {
      const url = `${site.url}/posts/${p.slug}?${utm}`;
      const img = `${site.url}/posts/${p.slug}/opengraph-image`;
      return i === 0
        ? `<a href="${esc(url)}" style="text-decoration:none;color:#16181d"><img src="${esc(img)}" width="544" alt="${esc(p.title)}" style="display:block;width:100%;height:auto;border:1px solid #e7e5df;border-radius:10px;margin:6px 0 14px"/>
<span style="display:block;font-size:22px;font-weight:700;line-height:1.25;margin:0 0 6px">${esc(p.title)}</span></a>
<p style="margin:0 0 12px;color:#3f3f46">${esc(p.summary)}</p>
<p style="margin:0 0 26px"><a href="${esc(url)}" style="color:#1b64be;font-weight:700">See the chart →</a></p>`
        : `<div style="border-top:1px solid #e7e5df;padding:16px 0 0;margin:0 0 16px"><a href="${esc(url)}" style="color:#16181d;font-weight:700;font-size:17px;text-decoration:none">${esc(p.title)}</a>
<p style="margin:4px 0 0;font-size:15px;color:#52525b">${esc(p.summary)}</p></div>`;
    })
    .join("\n");
  const text = posts.map((p) => `${p.title}\n${p.summary}\n${site.url}/posts/${p.slug}?${utm}`).join("\n\n");
  return {
    to: email,
    subject,
    text: `${text}\n\nUnsubscribe: ${unsubscribeUrl(token)}`,
    html: layout({
      preheader: lead.summary,
      body: items,
      footer: `You're getting this because you subscribed to new charts from ${esc(site.name)}. <a href="${esc(unsubscribeUrl(token))}" style="color:#6b6b6b">Unsubscribe</a>.`,
    }),
    headers: unsubscribeHeaders(token),
  };
}
