# Dotwisee

Daily data stories in charts. Next.js site deployed on Vercel (dotwisee.vercel.app).

## Adding a post

Create `content/posts/<slug>.md`:

```md
---
title: "Post title"
date: "YYYY-MM-DD"        # posts dated in the future stay hidden until that day's build
summary: "One-line summary"
tags: ["energy", "india"]
region: "global"          # target audience region
sources: ["https://..."]  # every dataset the numbers come from
---

Body in Markdown. Charts go in as SVG/PNG files under public/charts/.
```

Commit to `main` and Vercel deploys it.

## Develop

```bash
npm install
npm run dev
```
