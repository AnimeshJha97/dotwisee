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

1. Read every file in `content/posts/` (title, tags, date). Don't repeat a topic from
   the last 60 days. Revisiting an older topic with newer data is fine (say "updated for <year>").
2. Rotate the pillars so no tag leads two days running: `money`, `careers`, `tech`, `countries`, `india`.
3. Pick a question a US/UK reader would click on, where India makes an interesting comparison point:
   "Which countries…", "How much…", "Ranked: …". India must be in the data.
4. Prefer topics tied to the week's news or season when a dataset supports it.

## 2. Get the data (code only)

1. Create `data/<slug>/fetch.py` (Python 3, standard library only) that downloads the raw data, filters it, and
   prints the exact chart rows as JSON. Hosts that work: `ourworldindata.org` (grapher CSVs, e.g.
   `https://ourworldindata.org/grapher/<chart>.csv`), `www.imf.org` (DataMapper API),
   `raw.githubusercontent.com` (OWID's GitHub data repos such as `owid/co2-data`, `owid/energy-data`).
   `api.worldbank.org` is allowed but its own firewall currently answers cloud servers with HTTP 502; for World
   Bank indicators use OWID's copies (OWID republishes most WDI series, credited "World Bank via OWID"), and
   cite both. If a host is refused, use another source or another topic; don't try to work around it.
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

Current mode: **auto-publish straight to `main`** (Animesh chose this on 19 Dec 2026; he reviews posts after they
go live). This is his standing permission for the daily task to push to `main`.

1. Make sure your work is on top of the latest `main` (`git fetch origin main` and rebase onto it).
2. Commit the post and its `data/<slug>/` folder in one commit: `Daily post: <post title>`.
3. Run `npm run check -- <slug>` and `npm run build` once more, then `git push origin HEAD:main`.
   Vercel deploys it within a few minutes.
4. Never force-push `main`. If the push is rejected, fetch, rebase, re-run the checks and push again.
5. Only touch your own post's files (`content/posts/<slug>.md`, `data/<slug>/`). If something else in the repo
   needs fixing, don't change it: say so in the report.

(To switch back to approval mode: open a pull request into `main` titled `Daily post: <post title>` instead of
pushing, and assign it to `AnimeshJha97`.)

## 6. Finish

End with a short report: the post title, the post URL (`https://dotwisee.arkionlabs.in/posts/<slug>`), the main number, and anything that went wrong or was
skipped.
