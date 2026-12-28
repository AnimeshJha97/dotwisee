---
title: "Which Countries Build the Most Powerful AI Models? (2025)"
date: "2026-12-20"
summary: "By the end of 2025, the United States had built 221 of the world's large-scale AI models and China 194. Together they made 81% of them."
tags: ["tech", "countries"]
region: "global"
kind: "current"
dataYear: 2025
sources: ["https://ourworldindata.org/grapher/cumulative-number-of-large-scale-ai-systems-by-country", "https://epoch.ai/data/large-scale-ai-models"]
related: ["ai-training-compute-2010-2026", "objects-launched-into-space-2025", "biggest-economies-2026", "electricity-demand-growth-2025"]
faq:
  - q: "Which country leads the world in building AI models?"
    a: "The United States leads with 221 large-scale AI models released by the end of 2025. China is second with 194, and France is a distant third with 20."
  - q: "How many countries have built a large-scale AI model?"
    a: "Only 20 countries had built at least one large-scale AI model by the end of 2025. The United States and China made 81% of the models whose country is known."
---

Two countries build almost all of the world's most powerful AI models. By the end of 2025, organisations in the United
States had released 221 large-scale models and those in China 194, together 81% of the
models whose country is known.

```chart
type: bar
title: "Large-scale AI models built, to the end of 2025"
subtitle: "Cumulative number, by country of the developer"
source: "Epoch AI via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/cumulative-number-of-large-scale-ai-systems-by-country"
data:
  - ["United States", 221]
  - ["China", 194]
  - ["France", 20]
  - ["South Korea", 18]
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

- France is a distant third with 20 models, ahead of South Korea with 18.
- Only 20 countries had built at least one such model by the end of 2025.
- Both leaders added many models in 2025: the United States went from 155 to 221, and China from
  112 to 194.
- Models built jointly by teams in several countries are counted separately by Epoch AI and are not in the chart.

```chart
type: line
title: "Large-scale AI models built, by year"
subtitle: "Cumulative number, top four countries"
source: "Epoch AI via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/cumulative-number-of-large-scale-ai-systems-by-country"
x: [2019, 2020, 2021, 2022, 2023, 2024, 2025]
series:
  - name: "United States"
    values: [0, 2, 4, 27, 74, 155, 221]
  - name: "China"
    values: [0, 0, 3, 5, 53, 112, 194]
  - name: "France"
    values: [0, 0, 0, 2, 7, 17, 20]
  - name: "South Korea"
    values: [0, 0, 3, 3, 11, 14, 18]
```

## How we made this

The data is Epoch AI's database of large-scale AI models, as published by Our World in Data (downloaded 20 December
2026). Epoch AI counts as "large-scale" the models trained with the most computing power, using a fixed compute
threshold, and assigns each model to the country of the organisation that built it. The chart shows the running total
at the end of 2025, the last full year. Models from multinational teams are left out of the country ranking. Epoch AI
releases its data under CC BY 4.0. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/ai-models-by-country-2025/`.
