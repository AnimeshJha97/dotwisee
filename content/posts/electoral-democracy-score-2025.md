---
title: "Electoral Democracy Score, by Country (2025)"
date: "2026-12-20"
summary: "Denmark scored highest of 174 countries on V-Dem's electoral democracy index in 2025 (0.91 of 1). Of the 30 most populous, France leads (0.87) and China is lowest (0.07)."
tags: ["countries", "people"]
region: "global"
kind: "current"
dataYear: 2025
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/electoral-democracy-index", "https://www.v-dem.net/"]
related: ["people-living-in-democracies-2025", "happiest-countries-2025", "income-inequality-gini-by-country", "human-development-index-2025"]
faq:
  - q: "Which is the most democratic country in the world?"
    a: "Denmark has the highest score on V-Dem's electoral democracy index in 2025, at 0.91 out of 1. Norway, Belgium and Sweden follow at 0.89."
  - q: "Which countries became less democratic in the last ten years?"
    a: "Among the 30 most populous countries, Myanmar fell the most (by 0.29), followed by Indonesia (0.19) and India (0.17). Thailand rose the most, by 0.26."
---
On V-Dem's electoral democracy index, which runs from 0 to 1, France (0.87), Germany
(0.83) and Japan (0.82) score highest among the 30 most populous countries in 2025.
China (0.07) and Myanmar (0.08) score lowest.

```chart
type: bar
title: "Electoral democracy index, 2025"
subtitle: "Score from 0 (least democratic) to 1 (most democratic), the 30 most populous countries"
decimals: 2
highlight: []
source: "V-Dem via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/electoral-democracy-index"
data:
  - ["France", 0.87]
  - ["Germany", 0.83]
  - ["Japan", 0.82]
  - ["South Korea", 0.82]
  - ["Brazil", 0.78]
  - ["United Kingdom", 0.77]
  - ["Italy", 0.75]
  - ["United States", 0.74]
  - ["South Africa", 0.74]
  - ["Colombia", 0.68]
  - ["Kenya", 0.56]
  - ["Nigeria", 0.51]
  - ["Mexico", 0.47]
  - ["Indonesia", 0.46]
  - ["Thailand", 0.42]
  - ["Philippines", 0.39]
  - ["India", 0.38]
  - ["Tanzania", 0.37]
  - ["Democratic Republic of Congo", 0.31]
  - ["Pakistan", 0.3]
  - ["Turkey", 0.29]
  - ["Ethiopia", 0.26]
  - ["Bangladesh", 0.2]
  - ["Egypt", 0.19]
  - ["Russia", 0.17]
  - ["Iran", 0.16]
  - ["Vietnam", 0.15]
  - ["Sudan", 0.13]
  - ["Myanmar", 0.08]
  - ["China", 0.07]
```

- Only 12 of these 30 countries score 0.5 or more.
- Of all 174 countries, Denmark (0.91) scores highest, followed by Norway, Belgium and Sweden (0.89).
- Over the last ten years, Myanmar (-0.29), Indonesia (-0.19) and India (-0.17) fell the most of these 30; Thailand rose the most (+0.26).
- The United States fell from 0.9 in 2015 to 0.74 in 2025.
- The average country scores 0.49, but weighted by population the average is 0.38, because many of the most populous countries score low.

## How we made this

We used the electoral democracy index from the Varieties of Democracy (V-Dem) project, as published by Our World in Data
(downloaded 20 December 2026). The index, built from the ratings of country experts, measures how far elections are free
and fair, people can vote and organise, and the media and citizens can speak freely. 2025 is the latest year. We picked
the 30 countries with the largest populations. V-Dem data is free to use with credit; Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/electoral-democracy-score-2025/`.
