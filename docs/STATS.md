# Visitor stats, likes and the email list

The site records its own reading statistics in MongoDB, shows them on a private
stats page at **/stats**, has a heart (like) button on every post, and emails
subscribers when new posts go live. Everything is off until the environment
variables below are set, so the site builds and runs without them.

## What gets recorded

| What | How |
| --- | --- |
| Page views | One record per page opened (`views` collection) |
| Visitors | A code made from IP address + browser with a secret salt that changes every day. Can't be reversed, no cookie, nothing stored on the reader's device |
| Time on page | Only while the tab is visible and the reader has moved, scrolled or typed in the last minute (capped at 1 hour) |
| Scroll depth | Furthest point reached, 0–100% |
| Where from | Referring site, or `utm_source` (new-post emails are tagged `newsletter`) |
| Country, device | From Vercel's IP-country header and the browser's user agent |
| Likes | Heart button. One like per reader per post per day (`likeCounts`) |
| Shares | Share buttons, copy link, share-image download (`events`) |
| Outbound clicks | Clicks to other sites, e.g. sources (`events`) |
| Subscribers | Sign-ups, confirmations, unsubscribes (`subscribers`, `events`) |

Bots and crawlers are skipped. Visits to /stats and /admin are never counted, and
signing in to /stats turns off counting of your own visits on that browser.

## The stats page

`/stats` (password protected) shows, for the last 7 / 30 / 90 / 365 days:

- page views, visitors, average reading time, scroll depth, likes, shares
- a daily traffic chart
- views by category (a post's first tag is its category)
- where readers come from, countries, devices, other pages
- a table of every post: views, visitors, average time, share that read to the end, likes, shares
- click any post for the same breakdown for that post alone
- email subscribers, the last email sent, and buttons to preview or send the new-post email

## New-post emails

- Readers subscribe from the sidebar, under each article, or the footer.
- They get a confirmation email first (double opt-in), so only real addresses join.
- Once a day (Vercel Cron at 04:30 UTC, which is 10:00 IST; Vercel's free plan runs it
  some time within that hour) `/api/notify` emails every confirmed subscriber **one**
  email listing all posts published since the last email (up to 6 newest). A day with
  no new posts sends nothing.
- A post is only included once its page is live, so a post committed just before the
  run waits for the next day.
- The very first run sends nothing: it only marks existing posts as already sent.
- Every email has an unsubscribe link and one-click unsubscribe headers (Gmail and
  Yahoo require these).
- Resend's free plan sends **100 emails a day, 3,000 a month**. With more than about 100
  subscribers, move to Resend Pro (50,000 emails a month), or the daily send will stop at 100.

## Setup (one time, about 20 minutes)

### 1. MongoDB Atlas (free)

The code accepts either `MONGODB_URI` (a full connection string) or `DB_URL` +
`DB_PASSWORD`: `DB_URL` is the Atlas string with `<db_password>` left in it (or with no
password), and the code fills in `DB_PASSWORD`, escaping special characters.
Whichever way you create it, **Network Access in Atlas must allow `0.0.0.0/0`**,
because Vercel functions have no fixed IP addresses.

1. Vercel → your dotwisee project → **Storage** → **Create Database** → **MongoDB Atlas**
   (Marketplace) → create a free cluster (M0). Connect it to the dotwisee project for
   Production and Preview. This adds `MONGODB_URI` to the project automatically and
   allows Vercel to reach the database.
2. If you'd rather create it on mongodb.com: create a free M0 cluster, add a database
   user, under **Network Access** allow `0.0.0.0/0` (Vercel has no fixed IPs), then copy the
   connection string (Connect → Drivers) into a Vercel env var `MONGODB_URI`.

The database name defaults to `dotwisee` (`MONGODB_DB` to change it). Collections and
indexes are created automatically.

### 2. Resend (free email sending)

1. Sign up at resend.com.
2. **Domains → Add domain** → `arkionlabs.in` (or a subdomain such as `mail.arkionlabs.in`).
   Add the DNS records it shows (SPF, DKIM, and the suggested DMARC record) at the place
   that manages arkionlabs.in DNS, then click Verify.
3. **API Keys → Create** with "Sending access", copy it.

### 3. Vercel environment variables

Project → Settings → Environment Variables (Production and Preview):

| Name | Value |
| --- | --- |
| `MONGODB_URI`, or `DB_URL` + `DB_PASSWORD` | from step 1 |
| `ADMIN_PASSWORD` | a long password for /stats |
| `CRON_SECRET` | a long random string (32+ characters). Vercel sends it with the daily cron call; also used to salt visitor codes and sign the stats login |
| `RESEND_API_KEY` | from step 2 |
| `EMAIL_FROM` | `Dotwisee <charts@arkionlabs.in>` (any address on the verified domain) |

Also make sure `NEXT_PUBLIC_SITE_URL` is the live address (e.g. `https://dotwisee.arkionlabs.in`):
links in emails use it.

Then **redeploy** (Deployments → ⋯ → Redeploy). The subscribe boxes and heart buttons
appear once the variables are set.

### 4. Check it works

1. Open a post, click the heart, then visit `/stats` and sign in.
2. Subscribe with your own email, confirm, then on /stats press **Preview who gets it**.
3. The first **Send new-post email now** (or the first daily run) only marks existing posts
   as sent; the next new post is the first one emailed.

## Testing locally

```bash
docker run -d -p 27017:27017 mongo:8
MONGODB_URI=mongodb://localhost:27017 ADMIN_PASSWORD=test CRON_SECRET=dev npm run dev
```

`RESEND_API_BASE` can point email at a local mock server instead of api.resend.com.
