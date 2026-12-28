---
title: "The Happiest Countries in the World (2025)"
date: "2026-12-20"
summary: "Finland is the happiest country again, scoring 7.76 out of 10 in the latest World Happiness Report. See the top 30 of 146 countries."
tags: ["people", "countries"]
region: "global"
kind: "current"
dataYear: 2025
sources: ["https://ourworldindata.org/grapher/happiness-cantril-ladder", "https://worldhappiness.report/"]
related: ["human-development-index-2025", "richest-countries-gdp-per-person-2026", "hours-worked-per-year-1950-2023", "electoral-democracy-score-2025"]
faq:
  - q: "What is the happiest country in the world?"
    a: "Finland is the happiest country in the world, scoring 7.76 out of 10. Iceland and Denmark follow at 7.54 each."
  - q: "What is the least happy country in the world?"
    a: "Afghanistan scores lowest of the 146 countries surveyed, at 1.45 out of 10."
  - q: "How is a country's happiness measured?"
    a: "People rate their own lives from 0 (the worst possible) to 10 (the best), and the ranking averages the 2023–2025 surveys."
---

When people rate their lives from 0 (the worst possible) to 10 (the best), Finland comes out on top with an average
of 7.76, ahead of Iceland and Denmark (7.54 each). The typical country scores
5.94.

```chart
type: bar
title: "The 30 happiest countries"
subtitle: "Average life evaluation, 0–10, 2023–2025 surveys"
decimals: 2
source: "World Happiness Report via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/happiness-cantril-ladder"
data:
  - ["Finland", 7.76]
  - ["Iceland", 7.54]
  - ["Denmark", 7.54]
  - ["Costa Rica", 7.44]
  - ["Sweden", 7.26]
  - ["Norway", 7.24]
  - ["Netherlands", 7.22]
  - ["Israel", 7.19]
  - ["Luxembourg", 7.06]
  - ["Switzerland", 7.02]
  - ["New Zealand", 7.0]
  - ["Mexico", 6.97]
  - ["Ireland", 6.93]
  - ["Belgium", 6.93]
  - ["Australia", 6.92]
  - ["Germany", 6.88]
  - ["Slovenia", 6.87]
  - ["Austria", 6.85]
  - ["Czechia", 6.82]
  - ["United Arab Emirates", 6.82]
  - ["Saudi Arabia", 6.82]
  - ["United States", 6.82]
  - ["Poland", 6.77]
  - ["Canada", 6.74]
  - ["Taiwan", 6.71]
  - ["Belize", 6.71]
  - ["Lithuania", 6.7]
  - ["United Kingdom", 6.69]
  - ["Serbia", 6.69]
  - ["Uruguay", 6.64]
```

- 5 Nordic countries are in the top 10.
- Costa Rica (7.44) and Mexico (6.97) are the highest-ranked countries in the Americas.
- The United States is 22nd.
- Afghanistan scores lowest of the 146 countries, at 1.45.

```chart
type: bar
title: "The 10 least happy countries"
subtitle: "Average life evaluation, 0–10"
decimals: 2
sort: asc
source: "World Happiness Report via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/happiness-cantril-ladder"
data:
  - ["Tanzania", 3.9]
  - ["Egypt", 3.86]
  - ["Democratic Republic of Congo", 3.76]
  - ["Lebanon", 3.72]
  - ["Yemen", 3.53]
  - ["Botswana", 3.46]
  - ["Zimbabwe", 3.35]
  - ["Malawi", 3.28]
  - ["Sierra Leone", 3.25]
  - ["Afghanistan", 1.45]
```

## How we made this

The scores are from the World Happiness Report 2026, based on Gallup World Poll surveys, as published by Our World in
Data (downloaded 20 December 2026). Each country's score is the average answer to the question "imagine a ladder from 0
to 10, where 10 is the best possible life for you: where do you stand now?", pooled over three years of surveys
(2023–2025, shown as 2025). Differences of a few hundredths are within the surveys' margin of error. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in
`data/happiest-countries-2025/`.
