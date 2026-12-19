# Daily posting task

This is the full instruction set for the scheduled task that writes one Dotwisee post a day. The scheduled task's
own prompt only says "follow docs/DAILY_TASK.md", so change the process by editing this file.

The task runs in a fresh cloud session with this repo cloned. Nobody is watching while it runs, so it must finish
on its own, and when in doubt it should skip a day rather than publish something wrong.

## 0. Rules that never bend

- **Every number comes from a dataset, fetched and computed by code.** Never type a figure from memory, from a
  news article, or from an LLM answer. If the data can't be fetched, pick another topic.
- Only use data that may be republished with credit (World Bank, OWID, IMF, UN, OECD, ILO, national statistics
  offices and other CC BY / open-licence sources). Note the licence in "How we made this".
- One post per run. Never edit or rename a published post (except to fix a broken build).
- Follow `docs/POSTING.md` for the file format and chart blocks. It wins if this file and it ever disagree.

## 1. Pick today's topic

1. Read every file in `content/posts/` (title, tags, date) and the titles of open pull requests that start with
   `Daily post:` (`gh api "repos/AnimeshJha97/dotwisee/pulls?state=open&per_page=100"`). Don't repeat a topic from
   the last 60 days. Revisiting an older topic with newer data is fine (say "updated for <year>").
2. Rotate the pillars so no tag leads two days running: `money`, `careers`, `tech`, `countries`, `india`.
3. Pick a question a US/UK reader would click on, where India makes an interesting comparison point:
   "Which countries…", "How much…", "Ranked: …". India must be in the data.
4. Prefer topics tied to the week's news or season when a dataset supports it.

## 2. Get the data (code only)

1. Create `data/<slug>/fetch.py` (Python 3, standard library only) that downloads the raw data, filters it, and
   prints the exact chart rows as JSON. Hosts that work: `api.worldbank.org`, `ourworldindata.org`,
   `www.imf.org`, `raw.githubusercontent.com` (OWID's GitHub data repos such as `owid/co2-data`,
   `owid/energy-data`). If a host is refused, use another source or another topic; don't try to work around it.
2. Run it and save the output as `data/<slug>/chart.json`. Commit both files with the post so anyone can re-run it.
3. Use the latest year with data for most countries, and say which year. Drop countries with missing values
   rather than guessing. Round in code.
4. Sanity-check: India's value and the top value should be plausible. If anything looks wrong (a unit off by
   1000, a country far off the rest), check the dataset's units and notes; if still unsure, choose another topic.

## 3. Write the post

1. `content/posts/<slug>.md`, `date:` = today's date (UTC), `region: "global"` unless the topic is aimed at one
   region. Add `sources:` with the dataset URLs.
2. Body, in this order (see `docs/POSTING.md` §3):
   - Two sentences with the finding and its number, India's rank and value.
   - 1 to 3 `chart` blocks, built from `chart.json` (copy the values exactly; a small script that prints the YAML is
     best). The first chart is the headline chart: usually a ranked `bar` of 15–30 countries including India.
     A second chart can show India vs the US/UK/world over time (`line`).
   - 3–5 bullet takeaways, each with a number from the data.
   - `## How we made this`: source, year, filters, calculations, licence.
3. Plain, friendly English for a general reader. No hype, no claims the data doesn't show, no investment, medical
   or legal advice.

## 4. Check

```bash
npm ci
npm run check -- <slug>
npm run build
```

Both must pass. Fix and re-run until they do. If the build still fails after a couple of tries, stop without
publishing and report the error.

## 5. Publish

Current mode: **pull request for approval.**

1. Work on the branch the session was given (start it from the latest `main`), commit the post and its
   `data/<slug>/` folder, and push.
2. Open a pull request into `main` titled `Daily post: <post title>`. Body: the summary, the headline numbers,
   the sources, and one line on why this topic was picked. Assign it to `AnimeshJha97` and request their review.
3. Merging the PR publishes the post (Vercel deploys `main`). If it is merged on a later day, the post shows its
   original date, which is fine.

(If the mode is ever switched to auto-publish, step 5 becomes: commit straight to `main` and push, once
`npm run build` has passed.)

## 6. Finish

End with a short report: the post title, the PR link, the main number, and anything that went wrong or was
skipped.
