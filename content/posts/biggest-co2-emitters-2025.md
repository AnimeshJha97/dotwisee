---
title: "Ranked: The Biggest CO2 Emitters (2025)"
date: "2026-12-20"
summary: "The world emitted 39.0 billion tonnes of CO2 from fossil fuels and industry in 2025. China emitted 32% of it, more than the next three countries combined."
tags: ["climate", "countries"]
region: "global"
kind: "current"
dataYear: 2025
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/annual-co2-emissions-per-country", "https://globalcarbonbudget.org/"]
related: ["co2-per-person-2025", "cumulative-co2-emissions-1750-2025", "coal-power-share-2025", "countries-warmed-most-since-1950"]
faq:
  - q: "Which country emits the most CO2?"
    a: "China emits the most CO2, 12,417 million tonnes in 2025, or 32% of the world total. The United States is second with 5,036 million tonnes and India third with 3,203 million."
  - q: "Are global CO2 emissions still rising?"
    a: "Yes. The world emitted 39.0 billion tonnes of CO2 in 2025, 0.9% more than in 2024 and 71% more than in 1990."
  - q: "How much of the world's CO2 comes from the top 10 emitters?"
    a: "The 10 biggest emitters produce 69% of the world's CO2 from fossil fuels and industry. China and the United States alone produce 45%."
---

Burning fossil fuels and making cement released 39.0 billion tonnes of CO2 in 2025, 0.9% more
than in 2024. China emitted the most, 12,417 million tonnes (32% of the world), followed by the
United States (5,036Mt) and India (3,203Mt).

```chart
type: bar
title: "CO2 emissions, 2025"
subtitle: "Million tonnes, fossil fuels and industry, top 30 countries"
suffix: " Mt"
source: "Global Carbon Project via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/annual-co2-emissions-per-country"
data:
  - ["China", 12417]
  - ["United States", 5036]
  - ["India", 3203]
  - ["Russia", 1767]
  - ["Japan", 960]
  - ["Iran", 855]
  - ["Indonesia", 822]
  - ["Saudi Arabia", 638]
  - ["South Korea", 581]
  - ["Germany", 573]
  - ["Canada", 547]
  - ["Brazil", 497]
  - ["Turkey", 486]
  - ["Mexico", 471]
  - ["South Africa", 460]
  - ["Australia", 379]
  - ["Vietnam", 375]
  - ["United Kingdom", 320]
  - ["Kazakhstan", 310]
  - ["Malaysia", 306]
  - ["Italy", 294]
  - ["Poland", 284]
  - ["Thailand", 256]
  - ["France", 255]
  - ["Iraq", 255]
  - ["Taiwan", 250]
  - ["Egypt", 247]
  - ["United Arab Emirates", 235]
  - ["Pakistan", 212]
  - ["Spain", 210]
```

- The top two emitters, China and the United States, produce 45% of the world's CO2, and the top 10 produce
  69%.
- China's emissions were almost flat in 2025, changing 0.1%.
- World emissions are 71% higher than in 1990.

```chart
type: line
title: "CO2 emissions of the four biggest emitters, 1990–2025"
subtitle: "Billion tonnes a year"
suffix: "bn t"
decimals: 2
source: "Global Carbon Project via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/annual-co2-emissions-per-country"
x: [1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025]
series:
  - name: "China"
    values: [2.49, 3.36, 3.66, 5.91, 8.69, 9.94, 10.87, 12.42]
  - name: "United States"
    values: [5.13, 5.43, 6.02, 6.13, 5.66, 5.37, 4.69, 5.04]
  - name: "India"
    values: [0.58, 0.77, 0.96, 1.18, 1.68, 2.23, 2.42, 3.2]
  - name: "Russia"
    values: [2.55, 1.62, 1.48, 1.57, 1.63, 1.64, 1.63, 1.77]
```

## How we made this

The data is the Global Carbon Project's Global Carbon Budget, as published by Our World in Data (downloaded
20 December 2026). It covers CO2 from fossil fuels and industry (mainly cement), counted where it is emitted; it leaves
out land-use change and other greenhouse gases. The latest year is a preliminary estimate. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in
`data/biggest-co2-emitters-2025/`.
