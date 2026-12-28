---
title: "Which Countries Build the Most Powerful AI Models? (2026)"
date: "2026-12-20"
updated: "2026-12-28"
summary: "By 17 December 2026, developers in the United States had built 246 of the world's large-scale AI models and those in China 208. France is third with 23."
tags: ["tech", "countries"]
region: "global"
kind: "current"
dataYear: 2026
sources: ["https://epoch.ai/data/ai-models"]
related: ["ai-training-compute-2010-2026", "objects-launched-into-space-2025", "biggest-economies-2026", "electricity-demand-growth-2025"]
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

## How we made this

The data is Epoch AI's list of large-scale AI models (file updated 17 December 2026, downloaded 28 December 2026). Epoch
AI counts as "large-scale" the models trained with more than 10^23 operations (FLOP) of computing power. We counted
models by the country of the organisations that built them and by publication date. Epoch AI releases its data under
CC BY 4.0. The code is in `data/ai-models-by-country-2026/`.

*Update, 28 December 2026: this story first ran with numbers to the end of 2025, taken from Our World in Data. We
extended them to December 2026 using Epoch AI's own file. We also corrected two statements: models built jointly by
several countries are included in the chart, and the earlier "81% of the models" was a share of the country counts, not of
the models.*
