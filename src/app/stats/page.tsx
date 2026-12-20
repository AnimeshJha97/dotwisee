import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BarList, TrafficChart } from "@/components/stats/Charts";
import { TrackingToggle } from "@/components/stats/TrackingToggle";
import { adminConfigured, endAdminSession, isAdmin, passwordMatches, startAdminSession } from "@/lib/server/admin";
import { dbConfigured, getDb } from "@/lib/server/db";
import { emailConfigured } from "@/lib/server/email";
import { sendNewPosts } from "@/lib/server/newsletter";
import { loadStats } from "@/lib/server/stats";
import { formatDate, site, topicOf } from "@/lib/site";
import { countryName } from "@/lib/server/country-names";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Stats", robots: { index: false, follow: false } };

const RANGES = [7, 30, 90, 365];
const fmt = (n: number) => Math.round(n).toLocaleString("en");
const secs = (s: number) => (s >= 60 ? `${Math.floor(s / 60)}m ${String(Math.round(s % 60)).padStart(2, "0")}s` : `${Math.round(s)}s`);

async function login(form: FormData) {
  "use server";
  if (!passwordMatches(String(form.get("password") ?? ""))) redirect("/stats?error=1");
  await startAdminSession();
  redirect("/stats");
}

async function logout() {
  "use server";
  await endAdminSession();
  redirect("/stats");
}

async function sendNow(form: FormData) {
  "use server";
  if (!(await isAdmin())) redirect("/stats");
  const r = await sendNewPosts({ dryRun: form.get("dry") === "1" });
  const msg =
    r.status === "sent"
      ? `Sent ${r.sent} of ${r.recipients} emails about ${r.posts.length} post(s).${r.failed ? ` ${r.failed} failed.` : ""}`
      : r.status === "dry-run"
        ? `Would email ${r.recipients} subscriber(s) about: ${r.posts.join(", ")}`
        : r.status === "seeded"
          ? `First run: marked ${r.posts} existing posts as already sent. New posts will be emailed from now on.`
          : r.status === "nothing-new"
            ? "No new posts since the last email."
            : `Not sent: ${r.reason}.`;
  redirect(`/stats?msg=${encodeURIComponent(msg)}`);
}

function Tile({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="card p-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{label}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums">{value}</p>
      {note && <p className="mt-0.5 text-xs text-zinc-500">{note}</p>}
    </div>
  );
}

function Panel({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`card p-5 ${className}`}>
      <h2 className="mb-4 text-sm font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Login({ error }: { error: boolean }) {
  return (
    <div className="card mx-auto max-w-sm p-8">
      <h1 className="font-serif text-2xl font-bold">{site.name} stats</h1>
      {!adminConfigured() ? (
        <p className="mt-3 text-sm text-zinc-600">Set ADMIN_PASSWORD in Vercel to turn this page on (see docs/STATS.md).</p>
      ) : (
        <form action={login} className="mt-5 space-y-3">
          <label className="block text-sm font-medium" htmlFor="pw">Password</label>
          <input id="pw" name="password" type="password" required autoComplete="current-password" className="w-full rounded-lg border border-zinc-300 px-3 py-2" />
          {error && <p className="text-sm text-rose-700">Wrong password.</p>}
          <button className="w-full rounded-full bg-zinc-900 py-2 text-sm font-semibold text-white hover:bg-zinc-700">Sign in</button>
        </form>
      )}
    </div>
  );
}

export default async function StatsPage({ searchParams }: PageProps<"/stats">) {
  const sp = await searchParams;
  if (!(await isAdmin())) return <Login error={sp.error === "1"} />;

  const db = dbConfigured() ? await getDb().catch(() => null) : null;
  if (!db) {
    return (
      <div className="card mx-auto max-w-xl p-8">
        <h1 className="font-serif text-2xl font-bold">Stats</h1>
        <p className="mt-3 text-zinc-600">
          {dbConfigured() ? "Couldn't reach MongoDB. Check DB_URL / DB_PASSWORD (or MONGODB_URI) and that Atlas Network Access allows 0.0.0.0/0." : "Set DB_URL and DB_PASSWORD (or MONGODB_URI) in Vercel to start recording visits (see docs/STATS.md)."}
        </p>
      </div>
    );
  }

  const days = RANGES.includes(Number(sp.days)) ? Number(sp.days) : 30;
  const slug = typeof sp.post === "string" && /^[a-z0-9-]+$/.test(sp.post) ? sp.post : undefined;
  const s = await loadStats(db, days, slug);
  const post = slug ? s.rows[0] : undefined;
  const q = (o: Record<string, string | number | undefined>) => {
    const p = new URLSearchParams();
    const v = { days, post: slug, ...o };
    if (v.days && v.days !== 30) p.set("days", String(v.days));
    if (v.post) p.set("post", String(v.post));
    const str = p.toString();
    return `/stats${str ? `?${str}` : ""}`;
  };
  const msg = typeof sp.msg === "string" ? sp.msg : "";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          {slug && <Link href={q({ post: undefined })} className="text-sm text-[var(--dw-blue-text)] hover:underline">← All posts</Link>}
          <h1 className="font-serif text-3xl font-bold">{slug ? (post?.title ?? slug) : "Site stats"}</h1>
          <p className="text-sm text-zinc-500">
            Last {days} days · {fmt(s.totals.live)} page view{s.totals.live === 1 ? "" : "s"} in the last 30 minutes
            {slug && (<> · <Link href={`/posts/${slug}`} className="underline">open post</Link></>)}
          </p>
        </div>
        <nav aria-label="Date range" className="flex gap-1 rounded-full bg-white p-1 text-sm ring-1 ring-[var(--line)]">
          {RANGES.map((r) => (
            <Link key={r} href={q({ days: r })} className={`rounded-full px-3 py-1 ${r === days ? "bg-zinc-900 text-white" : "text-zinc-600 hover:text-zinc-900"}`}>
              {r === 365 ? "1 year" : `${r} days`}
            </Link>
          ))}
        </nav>
      </div>

      {msg && <p role="status" className="rounded-lg bg-white px-4 py-3 text-sm ring-1 ring-[var(--line)]">{msg}</p>}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        <Tile label="Page views" value={fmt(s.totals.views)} />
        <Tile label="Visitors" value={fmt(s.totals.visitors)} note="Unique per day, added up" />
        <Tile label="Avg time on page" value={secs(s.totals.avgSeconds)} note="Active reading time" />
        <Tile label="Avg scroll depth" value={`${fmt(s.totals.avgScroll)}%`} />
        <Tile label="Likes" value={fmt(s.totals.likes)} note={post ? `${fmt(post.likes)} all time` : undefined} />
        <Tile label="Shares" value={fmt(s.totals.shares)} note="Share buttons, copy link, image download" />
      </div>

      <Panel title="Daily traffic">
        <TrafficChart series={s.series} />
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        {!slug && (
          <Panel title="Views by category">
            <BarList
              items={s.categories.map((c) => ({ key: c.tag, label: c.name, n: c.views, note: `${c.posts} post(s) · avg ${secs(c.avgSeconds)} · ${c.likes} likes` }))}
            />
          </Panel>
        )}
        <Panel title="Where readers come from">
          <BarList items={s.referrers} />
        </Panel>
        <Panel title="Countries">
          <BarList items={s.countries.map((c) => ({ ...c, label: countryName(c.key) }))} />
        </Panel>
        <Panel title="Devices">
          <BarList items={s.devices.map((d) => ({ ...d, label: d.key[0].toUpperCase() + d.key.slice(1) }))} />
        </Panel>
        {!slug && (
          <Panel title="Other pages">
            <BarList items={s.pages} />
          </Panel>
        )}
      </div>

      {!slug && (
        <Panel title={`Posts (${s.rows.length} viewed in this period)`}>
          <div className="-mx-5 overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-zinc-500">
                <tr className="border-b border-[var(--line)]">
                  <th className="px-5 py-2 font-semibold">Post</th>
                  <th className="px-2 py-2 font-semibold">Category</th>
                  <th className="px-2 py-2 text-right font-semibold">Views</th>
                  <th className="px-2 py-2 text-right font-semibold">Visitors</th>
                  <th className="px-2 py-2 text-right font-semibold">Avg time</th>
                  <th className="px-2 py-2 text-right font-semibold" title="Share of views that scrolled at least 75% of the page">Read to end</th>
                  <th className="px-2 py-2 text-right font-semibold" title="All-time likes">Likes</th>
                  <th className="px-5 py-2 text-right font-semibold">Shares</th>
                </tr>
              </thead>
              <tbody>
                {s.rows.map((r) => {
                  const t = topicOf(r.category);
                  return (
                    <tr key={r.slug} className="border-b border-[var(--line)] last:border-0 hover:bg-[var(--dw-surface-2)]">
                      <td className="max-w-[22rem] px-5 py-2">
                        <Link href={q({ post: r.slug })} className="line-clamp-1 font-medium hover:underline">{r.title}</Link>
                        <span className="text-xs text-zinc-500">{r.date ? formatDate(r.date) : ""}</span>
                      </td>
                      <td className="px-2 py-2"><span className="rounded-full px-2 py-0.5 text-xs font-medium" style={{ color: t.color, background: t.tint }}>{t.name}</span></td>
                      <td className="px-2 py-2 text-right tabular-nums">{fmt(r.views)}</td>
                      <td className="px-2 py-2 text-right tabular-nums">{fmt(r.visitors)}</td>
                      <td className="px-2 py-2 text-right tabular-nums">{secs(r.avgSeconds)}</td>
                      <td className="px-2 py-2 text-right tabular-nums">{fmt(r.readThrough)}%</td>
                      <td className="px-2 py-2 text-right tabular-nums">{fmt(r.likes)}</td>
                      <td className="px-5 py-2 text-right tabular-nums">{fmt(r.shares)}</td>
                    </tr>
                  );
                })}
                {!s.rows.length && (
                  <tr><td colSpan={8} className="px-5 py-6 text-center text-zinc-500">No post views in this period yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </Panel>
      )}

      {!slug && (
        <Panel title="Email subscribers">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Tile label="Subscribed" value={fmt(s.subscribers.confirmed)} />
            <Tile label={`Joined (${days}d)`} value={fmt(s.subscribers.joined)} note={`${fmt(s.subscribers.formOpens)} started the form`} />
            <Tile label={`Left (${days}d)`} value={fmt(s.subscribers.left)} />
            <Tile label="Not confirmed yet" value={fmt(s.subscribers.pending)} />
          </div>
          <p className="mt-4 text-sm text-zinc-600">
            {s.lastCampaign
              ? `Last email: ${s.lastCampaign.ts.toISOString().slice(0, 16).replace("T", " ")} UTC, ${s.lastCampaign.sent} sent${s.lastCampaign.failed ? `, ${s.lastCampaign.failed} failed` : ""}, about ${s.lastCampaign.slugs.length} post(s).`
              : "No new-post email has gone out yet."}{" "}
            The email goes out automatically once a day (about 10:00 IST) when there are new posts.
            {!emailConfigured() && " Email is not set up yet: add RESEND_API_KEY and EMAIL_FROM."}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <form action={sendNow}>
              <input type="hidden" name="dry" value="1" />
              <button className="rounded-full border border-zinc-300 px-4 py-1.5 text-sm hover:border-zinc-900">Preview who gets it</button>
            </form>
            <form action={sendNow}>
              <button className="rounded-full bg-[var(--dw-blue-text)] px-4 py-1.5 text-sm font-semibold text-white hover:brightness-110">Send new-post email now</button>
            </form>
          </div>
        </Panel>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
        <TrackingToggle />
        <form action={logout}>
          <button className="text-sm text-zinc-500 underline hover:text-zinc-900">Sign out</button>
        </form>
      </div>
    </div>
  );
}
