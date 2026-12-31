---
title: "Share of Adults With a University Degree, 1970 to 2020"
date: "2026-12-20"
summary: "15.8% of adults aged 25–64 had a university or college degree in 2020, up from 3.6% in 1970. Russia (69.8%) and the US (60.9%) lead the 30 most populous."
tags: ["careers", "people"]
region: "global"
kind: "history"
dataYear: 2020
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/share-of-the-population-with-completed-tertiary-education", "https://dataexplorer.wittgensteincentre.org/"]
related: ["years-in-school-1870-2020", "pisa-scores-2003-2025", "labor-productivity-per-hour-1950-2023"]
faq:
  - q: "Which country has the most university graduates as a share of adults?"
    a: "Russia has the highest share of the 30 most populous countries, with 69.8% of adults aged 25–64 having completed tertiary education in 2020. The United States follows at 60.9%."
  - q: "What percentage of the world has a degree?"
    a: "15.8% of the world's adults aged 25–64 had completed tertiary education in 2020, up from 3.6% in 1970. That includes universities, colleges and vocational programmes after secondary school."
---
15.8% of adults aged 25 to 64 had completed a university or college education in 2020, 4.4 times
the 3.6% of 1970. Among the 30 most populous countries, the share is highest in Russia
(69.8%), United States (60.9%) and South Korea (58.3%), and below 2% in
Democratic Republic of Congo and Tanzania.

```chart
type: bar
title: "Adults with a completed tertiary education, 2020"
subtitle: "Percent of people aged 25–64, the 30 most populous countries"
suffix: "%"
decimals: 1
highlight: []
source: "Wittgenstein Centre / Lee and Lee via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/share-of-the-population-with-completed-tertiary-education"
data:
  - ["Russia", 69.8]
  - ["United States", 60.9]
  - ["South Korea", 58.3]
  - ["Japan", 47.2]
  - ["France", 31.9]
  - ["Spain", 31.3]
  - ["United Kingdom", 31.1]
  - ["Germany", 30.4]
  - ["Philippines", 29.7]
  - ["Colombia", 26.4]
  - ["Iran", 24.4]
  - ["Mexico", 22.9]
  - ["Thailand", 17.2]
  - ["Italy", 15.9]
  - ["Egypt", 15.0]
  - ["Myanmar", 13.9]
  - ["Argentina", 13.8]
  - ["Brazil", 11.2]
  - ["Turkey", 10.8]
  - ["China", 8.7]
  - ["Kenya", 8.4]
  - ["Indonesia", 8.1]
  - ["India", 7.9]
  - ["Vietnam", 7.4]
  - ["Sudan", 6.6]
  - ["Pakistan", 5.9]
  - ["South Africa", 5.4]
  - ["Bangladesh", 3.5]
  - ["Democratic Republic of Congo", 1.2]
  - ["Tanzania", 0.9]
```

```chart
type: line
title: "Adults with a completed tertiary education worldwide, 1970–2020"
subtitle: "Percent of people aged 25–64"
suffix: "%"
decimals: 1
source: "Wittgenstein Centre / Lee and Lee via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/share-of-the-population-with-completed-tertiary-education"
x: [1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020]
series:
  - name: "World"
    values: [3.6, 4.8, 6.1, 7.4, 9.1, 10.5, 12.7, 13.5, 14.6, 15.2, 15.8]
```

- The middle of these 30 countries is at about 13.9%.
- Tertiary education includes universities, colleges and vocational programmes after secondary school, not only bachelor's degrees.
- Of all countries with data, Malawi (0.2%) and Guatemala (0.4%) have the lowest shares.
- The top country of the 30 has 77.6 times the share of the bottom one.

## How we made this

We used the share of people aged 25 to 64 whose highest completed level of education is tertiary, combining the
Wittgenstein Centre's estimates with Lee and Lee's series, as published by Our World in Data (downloaded 20 December
2026). The data is given every five years and 2020 is the latest point. We picked the 30 countries with the largest
populations. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/university-degree-share-1970-2020/`.
