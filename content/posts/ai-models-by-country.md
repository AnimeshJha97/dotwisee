---
title: "Which Countries Build the Most Powerful AI Models? (2027 Update)"
date: "2026-12-20"
checked: "2026-12-28"
updated: "2027-01-02"
summary: "By 17 December 2026, developers in the United States had built 246 of the world's large-scale AI models and those in China 208. France is third with 23."
scene: "ai"
poster: "Who Builds the Top AI?"
tags: ["tech", "countries"]
region: "global"
kind: "current"
dataYear: 2026
sources: ["https://epoch.ai/data/ai-models"]
related: ["ai-training-compute", "objects-launched-into-space", "biggest-economies", "electricity-demand-growth"]
faq:
  - q: "Which country leads the world in building AI models?"
    a: "The United States leads with 246 large-scale AI models as of 17 December 2026. China is second with 208, and France is a distant third with 23."
  - q: "How many countries have built a large-scale AI model?"
    a: "Only 20 countries have helped build at least one large-scale AI model so far."
---

Two countries build almost all of the world's most powerful AI models. By 17 December 2026, organisations in the United
States had worked on 246 large-scale models and those in China on 208. The US or China had a hand in 84% of the
models whose country is known.

```chart
type: bar
title: "Large-scale AI models built, to December 2026"
subtitle: "Cumulative number to 17 December 2026, by country of the developer"
source: "Epoch AI"
sourceUrl: "https://epoch.ai/data/ai-models"
data:
  - ["United States", 246]
  - ["China", 208]
  - ["France", 23]
  - ["South Korea", 22]
  - ["United Arab Emirates", 8]
  - ["United Kingdom", 8]
  - ["Canada", 7]
  - ["Hong Kong", 7]
  - ["Germany", 4]
  - ["Israel", 4]
  - ["Japan", 4]
  - ["Russia", 4]
  - ["Finland", 2]
  - ["Saudi Arabia", 2]
  - ["Singapore", 2]
  - ["Switzerland", 2]
  - ["Australia", 1]
  - ["Bulgaria", 1]
  - ["Poland", 1]
  - ["Ukraine", 1]
```

- France is a distant third with 23 models, just ahead of South Korea with 22.
- Only 20 countries have helped build at least one such model.
- Since the end of 2025, the United States has gone from 221 to 246 and China from 194 to 208.
- A model built jointly by teams in several countries counts once for each of those countries.
- Epoch AI says its list is not complete, and recent models can be added later, so the 2026 numbers may still rise.

```chart
type: line
title: "Large-scale AI models built, by year"
subtitle: "Cumulative number, top four countries, 2026 to 17 December"
source: "Epoch AI"
sourceUrl: "https://epoch.ai/data/ai-models"
x: [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]
series:
  - name: "United States"
    values: [0, 2, 4, 27, 74, 155, 221, 246]
  - name: "China"
    values: [0, 0, 3, 5, 53, 112, 194, 208]
  - name: "France"
    values: [0, 0, 0, 2, 7, 17, 20, 23]
  - name: "South Korea"
    values: [0, 0, 3, 3, 11, 14, 18, 22]
```

## The gap between the two leaders

```chart
type: line
title: "New large-scale models each year"
subtitle: "Models added per year, 2026 up to 17 December"
source: "Epoch AI; Dotwisee calculation"
sourceUrl: "https://epoch.ai/data/ai-models"
x: [2020, 2021, 2022, 2023, 2024, 2025, 2026]
series:
  - name: "United States"
    values: [2, 2, 23, 47, 81, 66, 25]
  - name: "China"
    values: [0, 3, 2, 48, 59, 82, 14]
```

At the end of 2022, the United States had 27 large models and China 5. One year later it was 74 to 53. China added 48 models in 2023 alone, about the
same as the United States (47), and in 2025 it added more: 82 against 66.

Looking at the running totals, China had 72 models for every 100 American ones at the end of 2023 and 85 for every 100 now. So the gap has narrowed, though 2026 went the other way, with 25
new American models and 14 Chinese ones.

## Has the boom slowed down?

The 2026 numbers are much lower than those of 2025. We would not call that a slowdown yet, for two reasons. Epoch AI adds models after they are published, sometimes months later, so the latest year is always
the least complete. And the line for "large" was set at 10²³ operations, which used to be rare and is now ordinary, so there is less reason to track every model that passes it.

If you want to know how large the largest models are, our post on [AI training compute](/posts/ai-training-compute) covers that.

## Measured by population

```chart
type: bar
title: "Large AI models per ten million people"
subtitle: "Cumulative number to 17 December 2026, countries and territories with at least two models"
decimals: 1
highlight: []
source: "Epoch AI; UN population; Dotwisee calculation"
sourceUrl: "https://epoch.ai/data/ai-models"
data:
  - ["Hong Kong", 9.5]
  - ["United States", 7.0]
  - ["United Arab Emirates", 6.9]
  - ["South Korea", 4.3]
  - ["Israel", 4.1]
  - ["Finland", 3.6]
  - ["France", 3.4]
  - ["Singapore", 3.4]
  - ["Switzerland", 2.2]
  - ["Canada", 1.7]
  - ["China", 1.5]
  - ["United Kingdom", 1.1]
```

Per person, some small places do very well. Hong Kong has 9.5 models for every ten million people, ahead of the United States (7.0) and the United Arab Emirates
(6.9). South Korea has 4.3 and Israel 4.1. China, with 208 models but 1.4 billion people, has 1.5.

Be careful with the smallest numbers. Finland and Singapore have two models each, so one more would change their rate by half.

## What counting models can't tell you

A model just above the threshold and one a thousand times larger both count as one. The count says how many teams can train at this scale, not whose models are best or most used. It also
places a model where the organisation is based, which is not always where the computers stand or where the researchers come from.

Money and electricity matter here too, since large models need both. See [the biggest economies](/posts/biggest-economies) and
[electricity use per person](/posts/electricity-use-per-person).

## How we made this

The data is Epoch AI's list of large-scale AI models (file updated 17 December 2026, downloaded 28 December 2026). Epoch
AI counts as "large-scale" the models trained with more than 10^23 operations (FLOP) of computing power. We counted
models by the country of the organisations that built them and by publication date. Epoch AI releases its data under
CC BY 4.0. The code is in `data/ai-models-by-country/`.

*Update, 28 December 2026: this story first ran with numbers to the end of 2025, taken from Our World in Data. We
extended them to December 2026 using Epoch AI's own file. We also corrected two statements: models built jointly by
several countries are included in the chart, and the earlier "81% of the models" was a share of the country counts, not of
the models.*

New models per year, the comparison of the two leaders and the per-person figures (UN population for 2026) are our own calculations from the same counts. They are worked out by `data/insights/world_cup_ai.py` and saved in `data/ai-models-by-country/insights.json`.
