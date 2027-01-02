# Daily posting task

This is the full instruction set for the scheduled task that writes one Dotwisee post a day. The scheduled task's
own prompt only says "follow docs/DAILY_TASK.md", so change the process by editing this file.

**If the scheduled task's prompt disagrees with this file, this file wins.** The prompt was written on 19 Dec 2026
and still says "India must be in the data" and links to dotwisee.arkionlabs.in. Both are out of date: no country is
singled out (§0), and the site lives at https://dotwisee.com. Only change your post's files and your topic's line in
`docs/TOPICS.md` (§5).

The task runs in a fresh cloud session with this repo cloned. Nobody is watching while it runs, so it must finish
on its own, and when in doubt it should skip a day rather than publish something wrong.

## 0. Rules that never bend

- **Every number comes from a dataset, fetched and computed by code.** Never type a figure from memory, from a
  news article, or from an LLM answer. If the data can't be fetched, pick another topic.
- Only use data that may be republished with credit (World Bank, OWID, IMF, UN, OECD, ILO, national statistics
  offices and other CC BY / open-licence sources). Note the licence in "How we made this".
- **The newest data that exists, up to today.** (Animesh, 30 and 31 Dec 2026.) Every post, `current` or `history`, uses
  the newest data published anywhere we can use, as close to today's date as it goes.
  - **Look for this year first** (§2.0). If any usable source has this year's numbers for enough countries, use them.
    Finding a 2025 dataset is not a reason to stop looking for a 2026 one.
  - **If no source has this year yet, the newest year is up to date.** Use it, and name that year in the summary, in the
    first sentences and in the chart. Set `checked:` to the day you looked. In the report, say
    which sources you tried.
  - `kind: "current"` is how things stand now. It uses this year's or last year's data; two years back is allowed only early
    in a year, when a yearly dataset has nothing newer and you have checked. `kind: "history"` is change over a
    long span, and its last point is the newest year that exists.
  - **The title shows the year of the update** (Animesh, 2 Jan 2027): "… in 2027" or "… (2027)" when the data is for this
    year, "… (2027 Update)" when the newest data is older. See `docs/POSTING.md` §2b.
  - Prefer topics that have this year's data when choosing between topics (§1).
  - **Say exactly what the number is.** A year that isn't over is "2026, January to November", never just "2026". An IMF
    or UN figure for this year is an "estimate" or "projection": say so in the chart's subtitle and in "How we made
    this". Never compare a part-year with a full year; compare the same months.
  - Never relabel older data. A 2026 report built on 2025 numbers is 2025 data. If a score mixes years, say which.
  - Set `dataYear:` to the year of the newest data. `npm run check` compares it with the `"year"` in
    `data/<slug>/chart.json`, and fails a post whose data stops before this year without a recent `checked:` date and
    the year in its text. Never fill in `checked:` without having looked.
- **No country in the spotlight** (Animesh, 20 Dec 2026): the site is for everyone. Titles, summaries and the first
  sentence talk about the world, never one nation. Charts show a broad set of countries (20–30) so most readers find
  their own, and set `highlight: []` (or highlight only the leader when the story is about the leader). Don't add a
  country to a chart just to compare against it.
- One post per run. Never rename a published post, and edit one only to refresh it with newer data (§1.2) or to fix a
  broken build.
- Follow `docs/POSTING.md` for the file format and chart blocks. It wins if this file and it ever disagree.

## 1. Pick today's topic

1. Take the first unticked topic in `docs/TOPICS.md` (the planned queue). Do its **Check** first if it has one; if
   the check fails, or the data is too old for its kind (§0), add `(skipped <date>: <reason>)` to its line and take
   the next one. Pass over lines already marked `(skipped …)` unless you can see the reason no longer holds (for
   example, the newer data is now out). When you publish, tick it (`- [x]`) and add `→ <slug>` in the same commit as the post.
2. Read every file in `content/posts/` (title, tags, date). Never write a second post on a topic we already have. If its
   source has newer data now, refresh that post instead: same file, new numbers in the charts and text, `updated:` and
   `checked:` set to today. That counts as the day's post.
3. A news story this week can jump the queue when an open dataset supports it; otherwise follow the order.
   If the queue is empty, pick a question readers anywhere would click on ("Which countries…", "How much…",
   "Ranked: …") and add it to the end of the queue as ticked.
4. Tags: the first tag is the topic label. Pillars: `money`, `careers`, `tech`, `countries`, `climate`, `people`. Don't use `india`.

## 2. Get the data (code only)

0. **Prove the source is the newest one.** Run `python3 data/_lib/newest.py <owid-slug> [more slugs]`: it prints the
   newest year or month in each OWID chart and how many countries have it. If it stops before this year, try, in order:
   a monthly or year-to-date version of the same subject, the original publisher (OWID copies often lag it by months),
   then IMF WEO or UN estimates for this year. If none has this year, the newest year you found is up to date (§0). On 30 Dec 2026 only about 120 of 3,500 OWID charts had
   any 2026 data, so expect to look beyond the first chart. Sources known to reach the current year:
   - IMF DataMapper (`imf()`): economy, prices, jobs, debt, government revenue and spending, population.
   - UN population estimates and projections via OWID: births, deaths, age, life expectancy, density.
   - Copernicus ERA5 via OWID (temperature by month and country) and GWIS via OWID (wildfires, year to date).
   - UCDP via OWID (conflict deaths, year to date), Epoch AI (AI models).
   - DataHub copies on `raw.githubusercontent.com/datasets/` (gold, silver, food, gas and other prices, by month).
   - Ember monthly electricity via OWID (`electricity-mix.csv?frequency=monthly&...`), but OWID's copy stops in spring.
1. Create `data/<slug>/fetch.py` (Python 3, standard library only) that downloads the raw data, filters it, and
   prints the exact chart rows as JSON. Hosts that work: `ourworldindata.org` (grapher CSVs, e.g.
   `https://ourworldindata.org/grapher/<chart>.csv`), `www.imf.org` (DataMapper API),
   `raw.githubusercontent.com` (OWID's GitHub data repos such as `owid/co2-data`, `owid/energy-data`).
   `api.worldbank.org` is allowed but its own firewall currently answers cloud servers with HTTP 502; for World
   Bank indicators use OWID's copies (OWID republishes most WDI series, credited "World Bank via OWID"), and
   cite both. If a host is refused, use another source or another topic; don't try to work around it.
   Shared helpers live in `data/_lib/`: `dotdata.py` has `owid(slug)` (OWID grapher CSVs; it sends a browser-like
   User-Agent, without which OWID answers 403), `imf(indicator)` and `imf_largest(year)` (IMF DataMapper), country names
   for IMF codes, and `owid_population(year)`; `worldcup.py` reads openfootball's World Cup results. Any existing
   `data/<slug>/fetch.py` is a working example.
2. Run it and save the output as `data/<slug>/chart.json`. Commit both files with the post so anyone can re-run it.
3. Use the newest year that most countries have (§0) and say which year or months it covers. In `chart.json`, `"year"`
   must be the newest year in the data, computed by the script (not typed). When a few countries lack that year, drop or
   swap them rather than falling back to an older year. Round in code.
4. Sanity-check: the top values and the world total or average should be plausible. If anything looks wrong (a unit off by
   1000, a country far off the rest), check the dataset's units and notes; if still unsure, choose another topic.

## 3. Write the post

1. `content/posts/<slug>.md` (no year in the slug, `docs/POSTING.md` §1), `date:` = today's date (UTC), `region: "global"` unless the topic is aimed at one
   region. Add `sources:` with the dataset URLs.
2. Body, in this order (see `docs/POSTING.md` §3):
   - Two sentences with the finding and its number (the leader, the spread, or the world figure).
   - 1 to 3 `chart` blocks, built from `chart.json` (copy the values exactly; a small script that prints the YAML is
     best). The first chart is the headline chart: usually a ranked `bar` of 20–30 countries with
     `highlight: []`. A second chart can show the world or the regions over time (`line`).
   - 3–5 bullet takeaways, each with a number from the data.
   - 3 or 4 `##` sections of our own analysis, 400 words or more of article text before `## How we made this` (Google
     AdSense rejected the site for "Low value content" in December 2026 because posts were too short). Compute something
     the source page doesn't show: who changed most, the figure per person, who breaks the pattern, or how long a change
     took. Say what the data can't tell the reader, and link to 1 to 3 related posts. Write headings for this story;
     don't reuse the same ones each day. Save the extra numbers from a script, as in `data/insights/`, and
     check every count and "most/least" claim against them.
   - `## How we made this`: source, year, filters, calculations, licence.
   - In the frontmatter, `faq:` with 2 or 3 questions and `related:` with 2 to 4 existing posts (`docs/POSTING.md` §4b).
     Every number in an answer must already be in the post.
3. Plain, friendly English for a general reader. No hype, no claims the data doesn't show, no investment, medical
   or legal advice.

## 3b. The share image (our answer to Visual Capitalist)

Visual Capitalist is our direct competitor. Their posts win clicks with a big image that shows up in Google
results, Google Discover and social shares, and makes people ask "is my country on this?". Every Dotwisee post
gets one automatically at `/posts/<slug>/opengraph-image` (1200×675): a photo scene, a short headline, the year, and the top
five of the **first chart** with flags and bars. Make it earn the click:

- Choose `scene:` and write `poster:` for every post (`docs/POSTING.md` §4c).

- The first chart should be a ranked `bar` of countries (the image shows the top of the ranking).
  Use country names exactly as in `src/lib/countries.ts` (e.g. "United States", "South Korea") so flags appear.
- Give it a short, plain `title` (it is printed on the image) and a `subtitle` with the unit.
- Write the post title as the question the image answers: "Ranked: …", "Which countries …", "… by Country (2027)".
- Open `/posts/<slug>/opengraph-image` after `npm run build && npx next start` if you want to see it.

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
2. Commit the post, its `data/<slug>/` folder and the ticked line in `docs/TOPICS.md` in one commit:
   `Daily post: <post title>`.
3. Run `npm run check -- <slug>` and `npm run build` once more, then `git push origin HEAD:main`.
   Vercel deploys it within a few minutes.
4. Never force-push `main`. If the push is rejected, fetch, rebase, re-run the checks and push again.
5. Only touch your own post's files (`content/posts/<slug>.md`, `data/<slug>/`) and your topic's line in
   `docs/TOPICS.md`. If something else in the repo
   needs fixing, don't change it: say so in the report.

(To switch back to approval mode: open a pull request into `main` titled `Daily post: <post title>` instead of
pushing, and assign it to `AnimeshJha97`.)

## 6. Finish

End with a short report: the post title, the post URL (`https://dotwisee.com/posts/<slug>`), the main number, and anything that went wrong or was
skipped.
