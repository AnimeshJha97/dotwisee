---
title: "Years in School, 1870 to 2020"
date: "2026-12-20"
summary: "The average adult had 8.8 years of schooling in 2020, up from just 0.5 in 1870. Among the 30 most populous countries, South Korea leads with 13.7 years."
tags: ["people", "careers"]
region: "global"
kind: "history"
dataYear: 2020
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/mean-years-of-schooling-long-run", "https://dataexplorer.wittgensteincentre.org/"]
related: ["university-degree-share-1970-2020", "pisa-scores-2003-2025", "human-development-index-2025", "women-in-the-workforce-2025"]
faq:
  - q: "Which country has the most years of schooling?"
    a: "Ireland and South Korea have the most schooling of the 146 countries with data, at 13.7 years per adult in 2020. Niger has the least, at 3.0."
  - q: "How many years do people spend in school on average?"
    a: "The average person aged 15 to 64 had 8.8 years of schooling in 2020, up from 0.5 years in 1870."
---
The average person aged 15 to 64 had 8.8 years of schooling in 2020. In 1870 it was 0.5 years:
most people never went to school at all. Among the 30 most populous countries, South Korea (13.7 years) and
United States (13.3) lead, while Sudan (4.4) is at the bottom.

```chart
type: bar
title: "Average years of schooling, 2020"
subtitle: "People aged 15–64, the 30 most populous countries"
suffix: " yrs"
decimals: 1
highlight: []
source: "Wittgenstein Centre / Lee and Lee via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/mean-years-of-schooling-long-run"
data:
  - ["South Korea", 13.7]
  - ["United States", 13.3]
  - ["Germany", 13.1]
  - ["United Kingdom", 12.9]
  - ["Japan", 12.8]
  - ["France", 11.9]
  - ["Russia", 11.6]
  - ["Italy", 11.5]
  - ["Spain", 11.5]
  - ["South Africa", 10.5]
  - ["Mexico", 10.2]
  - ["Colombia", 10.2]
  - ["Argentina", 9.9]
  - ["Iran", 9.8]
  - ["Philippines", 9.4]
  - ["Thailand", 9.3]
  - ["Indonesia", 9.1]
  - ["China", 9.0]
  - ["Turkey", 8.5]
  - ["Vietnam", 8.4]
  - ["Brazil", 8.0]
  - ["Egypt", 8.0]
  - ["India", 7.8]
  - ["Bangladesh", 7.2]
  - ["Tanzania", 6.9]
  - ["Kenya", 6.7]
  - ["Myanmar", 6.5]
  - ["Pakistan", 6.4]
  - ["Democratic Republic of Congo", 4.9]
  - ["Sudan", 4.4]
```

```chart
type: line
title: "Average years of schooling worldwide, 1870–2020"
subtitle: "People aged 15–64"
decimals: 1
source: "Wittgenstein Centre / Lee and Lee via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/mean-years-of-schooling-long-run"
x: [1870, 1880, 1890, 1900, 1910, 1920, 1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020]
series:
  - name: "World"
    values: [0.5, 0.6, 0.8, 1.0, 1.3, 1.6, 2.0, 2.6, 3.0, 3.5, 4.3, 5.3, 6.2, 7.3, 8.1, 8.8]
```

- The middle of these 30 countries has about 9.3 years of schooling, roughly finishing lower secondary school.
- Of all 146 countries with data, Ireland and South Korea have the most (13.7 years); Niger has the least (3.0).
- The best-schooled of these 30 countries has 3.1 times as many years in school as the least.
- In 1950 the world average was still 3.0 years; it has more than doubled since.

## How we made this

We used average years of education for people aged 15 to 64, combining the Wittgenstein Centre's estimates with Lee and
Lee's long-run series, as published by Our World in Data (downloaded 20 December 2026). The series is given every five
years and 2020 is the latest point. We picked the 30 countries with the largest populations. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/years-in-school-1870-2020/`.
