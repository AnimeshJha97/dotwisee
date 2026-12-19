# Dotwisee

Daily data stories in charts: how countries compare, with India always in the picture.
Next.js site, deployed on Vercel at dotwisee.vercel.app.

## Adding a post

Create `content/posts/<slug>.md` and commit it to `main`. The full format, including charts, is in
[docs/POSTING.md](docs/POSTING.md). Quick version:

````md
---
title: "Ranked: Electricity Use per Person, 2024"
date: "2026-12-20"
summary: "Iceland uses 40 times more electricity per person than India."
tags: ["countries", "india"]
region: "global"
sources: ["https://..."]
---

Iceland uses 51,000 kWh per person a year; India uses 1,300.

```chart
type: bar
title: "Electricity use per person, 2024"
suffix: " kWh"
data:
  - [Iceland, 51000]
  - [India, 1300]
```
````

Run `npm run check` before committing. Add `draft: true` to keep a post hidden until it is approved.

## Settings (Vercel → Project → Settings → Environment Variables)

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Full site address once you have a custom domain (default `https://dotwisee.vercel.app`) |
| `NEXT_PUBLIC_AUTHOR_NAME` | Byline on posts and in article markup (default "Dotwisee Editors") |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Shown on Contact, Privacy, Corrections |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | `ca-pub-...` from AdSense. Turns on the AdSense script and `/ads.txt` |
| `NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE` | Ad unit id for the slot at the end of each post |
| `NEXT_PUBLIC_ADSENSE_SLOT_FEED` | Ad unit id for the slot in the homepage list |

Redeploy after changing a variable. Turn on **Web Analytics** in the Vercel project to start counting visits.

## What's where

- `content/posts/` — published posts. `content/examples/` — examples, never published.
- `src/lib/chart.ts` — chart blocks → HTML/SVG. `src/lib/posts.ts` — reads posts.
- `src/app/` — pages, plus `sitemap.ts`, `robots.ts`, `feed.xml`, `ads.txt` and social preview images.

## Develop

```bash
npm install
npm run dev
```
