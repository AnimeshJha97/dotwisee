# Posting guide (for people and the daily posting task)

Every post is one Markdown file: `content/posts/<slug>.md`. Commit it to `main` and Vercel publishes it.

## 1. File name

`<slug>.md`, lowercase words joined by dashes, **without a year**, e.g. `average-salary-by-country.md`. The slug becomes the
URL (`/posts/average-salary-by-country`) and stays the same when the numbers are refreshed each year, so the page keeps
its place in Google. Never rename a published post; if you must, add the old and new slug to `src/lib/moved.json`.

## 2. Frontmatter

```yaml
---
title: "Average Monthly Salary by Country (2027 Update)"   # what the chart shows, and the year of the last update (§2b)
date: "2026-12-20"          # publish date. Future dates stay hidden until a build on/after that day
summary: "Switzerland paid the most in 2026, $6,100 a month, 15 times the lowest."  # the answer, with a number
tags: ["money", "careers"] # first tag is the topic label. Pillars: money, careers, tech, countries, climate, people
region: "global"            # target audience region (used by the scheduler, not shown)
sources: ["https://data.worldbank.org/..."]   # every dataset used
kind: "current"             # "current" = how things stand now, or "history" = change over time. Both use the newest data that exists
dataYear: 2026              # year the headline numbers are for; shown under the headline and on the preview images
related: ["slug-one", "slug-two"]   # 2 to 4 closely related posts, linked inside the article (§4b)
faq:                                # 2 or 3 questions people search for, answered in one or two sentences (§4b)
  - q: "Which country has the highest average salary?"
    a: "Switzerland has the highest average salary, at $6,100 a month in 2026."
# optional:
updated: "2027-01-15"       # set when the numbers are refreshed; shown under the headline
checked: "2026-12-31"       # day you confirmed the data is the newest its source has; shown with the data year
author: "Name"              # overrides the site's default byline
image: "/charts/my-preview.png"  # custom 1200x675 share image in public/; otherwise one is drawn from the first chart
scene: "electric-car"       # photo behind the preview images: a file name in src/scenes/ (§4c)
poster: "Where Electric Cars Rule"   # headline on the share image, 6 words or fewer (§4c)
draft: true                 # hide the post until a person approves it (then delete this line)
---
```

Posts saved from the CMS editor (`/admin`, see [CMS.md](CMS.md)) write the same fields in YAML block style
(`tags:` followed by `- item` lines, unquoted dates). Both styles are valid; leave either as it is.

Dates are compared in UTC at build time. A post dated in the future only appears after a build on or after that
date, and a build happens on every commit, so the daily task should commit on (or after) the publish date.

`npm run check` rejects a data post without `kind` and `dataYear`. Posts published from 31 December 2026 on must use the
newest data that exists: if no source has this year yet, the newest year is fine, but the post must name it in the text
and set `checked:` to the day someone looked. The check also compares `dataYear` with the `"year"` in
`data/<slug>/chart.json`. The full rule is in [DAILY_TASK.md](DAILY_TASK.md) §0.

## 2b. The year in the title

The title always shows the year of the last update (Animesh, 2 January 2027), and never makes older numbers look new:

- The data is for this year: put the year next to the subject. "The World's 30 Biggest Economies in 2027",
  "Inflation by Country (2027)". IMF and UN figures for this year are forecasts or projections; say so in the text.
- The newest data is older: end with "(2027 Update)", and name the data year in the summary, the first paragraph and the
  chart title. "Obesity Rates by Country (2027 Update)", with "in 2024" in the text.

Keep it near 60 characters. The page and the preview images add "Newest data: 2024" on their own, from `dataYear`.
When you refresh a post, set `updated:` and `checked:`. `npm run check` enforces all of this.

## 3. Body: answer first

The **first chart** in the file is always shown right under the headline and summary (and on the homepage),
wherever it sits in the Markdown. So the `summary` must state the finding with its number.

1. First two sentences: the finding and its number.
2. The chart (a `chart` block, below).
3. 3–5 takeaways as a bulleted list.
4. 2 to 4 `##` sections of our own analysis, 400 words or more in all, with at least one more chart.
5. `## How we made this`: the method, any calculation, data years.

Sources go in the frontmatter, not the body; the page lists them automatically.

## 4. Charts

Write a fenced code block with the language `chart`. The contents are YAML (JSON also works). The site draws it,
adds hover values and a "Show the data" table, puts a flag next to every country name it knows
(`src/lib/countries.ts`). No country is highlighted by default (the site is for everyone): all bars take the
accent colour unless the post lists `highlight:`. The top five of the first chart also go on the post's share image.

**Numbers must come from the dataset via code, never typed from memory.**

### Ranked bar (the workhorse)

````md
```chart
type: bar
title: "Average monthly salary, 2026"
subtitle: "US dollars, after tax"
prefix: "$"
source: "ILO, ILOSTAT"
sourceUrl: "https://ilostat.ilo.org/data/"
data:
  - [Switzerland, 6100]
  - [United States, 4800]
  - [Brazil, 1100]
```
````

### Line over time

````md
```chart
type: line
title: "GDP per person, 2000–2024"
prefix: "$"
x: [2000, 2008, 2016, 2024]
series:
  - name: Low-income countries
    values: [270, 480, 640, 720]
  - name: World
    values: [5500, 9400, 10300, 13100]
```
````

### All options

| Key | Used by | Meaning |
| --- | --- | --- |
| `type` | all | `bar` (ranked, horizontal), `column`, `dot` (dot plot, axis need not start at 0), `line` |
| `title`, `subtitle` | all | shown above the chart |
| `data` | bar, column, dot | list of `[label, value]` or `{ label, value }` |
| `x`, `series` | line | `x`: list of years/labels; `series`: list of `{ name, values }`, one value per x (`null` for gaps) |
| `sort` | bar, column, dot | `desc` (default), `asc` or `none` (keep the given order; use for years in columns) |
| `highlight` | all | labels/series to show in blue. Default: none (every bar in the accent colour) |
| `prefix`, `suffix` | all | e.g. `"$"`, `"%"`, `" kWh"` (note the space) |
| `decimals` | all | fixed number of decimals |
| `compact` | all | `true` shows 1.2M, 3.4B |
| `source`, `sourceUrl`, `note` | all | shown under the chart |

Limits: line charts take at most 8 series (4 or fewer get labels at the line ends). Keep column charts to about
15 bars and ranked bars to about 30.

See `content/examples/chart-gallery.md` for every type (that folder is never published). The example numbers in
this guide and the gallery are illustrative only.

## 4b. Questions and related posts

Both sit in the frontmatter and appear after the article text. They help people who arrive from a search, and they
connect the posts to each other.

**`faq`** (shown as "Common questions"):

- Write the questions people type into Google around the topic, not a repeat of the title: the highest, the lowest,
  whether it is rising, what a term means, the world average.
- Answer in the first sentence, name the subject in full ("Norway uses the most electricity per person"), and give the
  number, unit and year. The answer must make sense when read on its own.
- Use only numbers that are already in the post's text or charts. `npm run check` rejects any other number.

**`related`** (shown as "Read next"): slugs of 2 to 4 posts a reader of this one would want next. Choose by
subject, not only by tag. `npm run check` rejects a slug that doesn't exist.

## 4c. The preview images

Every post gets a share image (1200×675, in the article, on Google and social sites) and a smaller card image, drawn at
build time by `src/lib/og.tsx`: a photo scene with one expressive person, a short bold headline, the year, and the top of
the first chart as white cards with flags and bars to scale.

- `scene:` is a file name in `src/scenes/` without `.jpg`. Pick the one that fits the story; look at the pictures, since
  the same one twice in a row looks lazy. Left out, one is picked from the title (`src/lib/scene.ts`).
- `poster:` is the headline on the image: 6 words or fewer, a question or a claim people want to click on, and true of the
  chart. If the chart only covers some countries ("the 30 most populous"), don't write "the world's highest"; the image
  prints the scope from the chart's `subtitle` when it says "the 30 most populous countries" or similar.
- To add a scene: a 1200×675 JPG, bright, photo-style, person on the right, calm pale space on the left 60%. No text, logos,
  flags or real people. Keep subjects such as war, refugees and crime respectful: no violence, no suffering.

## 5. Check before committing

```bash
npm run check          # checks frontmatter and every chart block
npm run build          # full build; fails on a broken chart
```

A broken chart fails the build, and Vercel then keeps the previous version live, so always run `npm run check`
first.
