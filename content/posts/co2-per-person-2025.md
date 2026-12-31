---
title: "CO2 Emissions per Person, by Country (2025)"
date: "2026-12-20"
summary: "The average person emitted 4.7 tonnes of CO2 in 2025. Among the 30 biggest emitters, the United Arab Emirates tops the list at 20.7 t, 26 times Pakistan."
tags: ["climate", "countries"]
region: "global"
kind: "current"
dataYear: 2025
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/co-emissions-per-capita", "https://globalcarbonbudget.org/"]
related: ["biggest-co2-emitters-2025", "cumulative-co2-emissions-1750-2025", "electricity-use-per-person-2025", "countries-warmed-most-since-1950"]
faq:
  - q: "Which country has the highest CO2 emissions per person?"
    a: "Among the 30 biggest emitters, the United Arab Emirates has the highest CO2 emissions per person, at 20.7 tonnes in 2025. Saudi Arabia (18.5) and Kazakhstan (14.9) follow."
  - q: "How much CO2 does the average person emit in a year?"
    a: "The average person on Earth emitted 4.7 tonnes of CO2 from fossil fuels and industry in 2025."
---

Fossil fuels and industry released 4.7 tonnes of CO2 for every person on Earth in 2025. Among the 30 countries
that emit the most in total, the United Arab Emirates has the highest emissions per person at 20.7 tonnes, followed by
Saudi Arabia (18.5t) and Kazakhstan (14.9t).

```chart
type: bar
title: "CO2 emissions per person, 2025"
subtitle: "Tonnes per person, the 30 biggest-emitting countries"
suffix: " t"
decimals: 1
source: "Global Carbon Project via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/co-emissions-per-capita"
data:
  - ["United Arab Emirates", 20.7]
  - ["Saudi Arabia", 18.5]
  - ["Kazakhstan", 14.9]
  - ["United States", 14.5]
  - ["Australia", 14.0]
  - ["Canada", 13.6]
  - ["Russia", 12.3]
  - ["South Korea", 11.2]
  - ["Taiwan", 10.8]
  - ["Iran", 9.3]
  - ["China", 8.8]
  - ["Malaysia", 8.5]
  - ["Japan", 7.8]
  - ["Poland", 7.4]
  - ["South Africa", 7.1]
  - ["Germany", 6.8]
  - ["Turkey", 5.5]
  - ["Iraq", 5.4]
  - ["Italy", 5.0]
  - ["United Kingdom", 4.6]
  - ["Spain", 4.4]
  - ["France", 3.8]
  - ["Vietnam", 3.7]
  - ["Mexico", 3.6]
  - ["Thailand", 3.6]
  - ["Indonesia", 2.9]
  - ["Brazil", 2.3]
  - ["India", 2.2]
  - ["Egypt", 2.1]
  - ["Pakistan", 0.8]
```

- 19 of these 30 countries emit more per person than the world average.
- The average American emits 14.5 tonnes, the average person in China 8.8 and in the EU 5.4.
- Pakistan, at 0.8 tonnes per person, is in the top 30 only because of its large population.

## How we made this

We used CO2 emissions per person from fossil fuels and industry from the Global Carbon Project, as published by Our World
in Data (downloaded 20 December 2026). We picked the 30 countries with the highest total emissions in 2025 and compared
their emissions per person. Emissions are counted where they happen, not where the goods made with them are used. The
latest year is a preliminary estimate. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/co2-per-person-2025/`.
