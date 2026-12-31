---
title: "Who Has Emitted the Most CO2 in History? 1750 to 2025"
date: "2026-12-20"
summary: "Since 1750 humans have emitted 1,887 billion tonnes of CO2 from fossil fuels. The United States emitted 23% of it, China 16%."
tags: ["climate", "countries"]
region: "global"
kind: "history"
dataYear: 2025
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/cumulative-co-emissions", "https://globalcarbonbudget.org/"]
related: ["biggest-co2-emitters-2025", "co2-per-person-2025", "countries-warmed-most-since-1950", "top-oil-producers-1965-2025"]
faq:
  - q: "Which country has emitted the most CO2 in history?"
    a: "The United States has emitted the most CO2 since 1750, 439 billion tonnes or 23% of the world total. China is second with 298 billion tonnes."
  - q: "How much CO2 have humans emitted in total?"
    a: "Humans released 1,887 billion tonnes of CO2 from fossil fuels and cement between 1750 and 2025. Half of it was released since 1996."
---

From 1750 to 2025, burning fossil fuels and making cement released 1,887 billion tonnes of CO2. The United
States has emitted the most, 439 billion tonnes or 23% of the total, followed by China
(298bn t) and Russia (124bn t).

```chart
type: bar
title: "Total CO2 emitted since 1750"
subtitle: "Billion tonnes, fossil fuels and industry, 1750–2025"
suffix: "bn t"
source: "Global Carbon Project via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/cumulative-co-emissions"
data:
  - ["United States", 439]
  - ["China", 298]
  - ["Russia", 124]
  - ["Germany", 96]
  - ["United Kingdom", 81]
  - ["Japan", 71]
  - ["India", 69]
  - ["France", 40]
  - ["Canada", 36]
  - ["Ukraine", 31]
  - ["Poland", 29]
  - ["Italy", 26]
  - ["South Africa", 23]
  - ["Iran", 23]
  - ["Mexico", 22]
  - ["South Korea", 21]
  - ["Australia", 20]
  - ["Brazil", 19]
  - ["Saudi Arabia", 19]
  - ["Indonesia", 18]
  - ["Spain", 16]
  - ["Kazakhstan", 15]
  - ["Turkey", 13]
  - ["Belgium", 13]
  - ["Netherlands", 12]
  - ["Czechia", 12]
  - ["Taiwan", 10]
  - ["Argentina", 9]
  - ["Romania", 9]
  - ["Thailand", 8]
```

- Half of all the CO2 humans have ever emitted from fossil fuels was released since 1996.
- The top 10 countries account for 68% of all emissions since 1750.
- The 27 countries of today's European Union together emitted 303 billion tonnes, more than China.
- The United Kingdom, where the industrial revolution began, has emitted 81 billion tonnes.

```chart
type: line
title: "Total CO2 emitted since 1750, 1850–2025"
subtitle: "Billion tonnes, running total"
suffix: "bn t"
source: "Global Carbon Project via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/cumulative-co-emissions"
x: [1850, 1875, 1900, 1925, 1950, 1975, 2000, 2025]
series:
  - name: "United States"
    values: [0, 2, 11, 44, 92, 177, 302, 439]
  - name: "China"
    values: [0, 0, 0, 1, 2, 16, 75, 298]
  - name: "Russia"
    values: [0, 0, 0, 2, 7, 33, 83, 124]
  - name: "Germany"
    values: [0, 2, 6, 17, 29, 51, 77, 96]
```

## How we made this

We used cumulative CO2 emissions from fossil fuels and industry from the Global Carbon Project, as published by Our
World in Data (downloaded 20 December 2026). It is the running total of each country's yearly emissions since 1750,
within today's borders. It leaves out land-use change such as deforestation. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in
`data/cumulative-co2-emissions-1750-2025/`.
