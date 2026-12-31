---
title: "Nuclear Power's Share of Electricity, by Country (2026)"
date: "2026-12-20"
updated: "2026-12-31"
checked: "2026-12-31"
summary: "Nuclear made 8.6% of the world's electricity in the 12 months to May 2026, about half its 2000 share. France (70.5%) and Slovakia (67.3%) rely on it most."
tags: ["climate", "tech"]
region: "global"
kind: "current"
dataYear: 2026
sources: ["https://ourworldindata.org/grapher/electricity-mix?frequency=monthly", "https://ember-energy.org/data/monthly-electricity-data/", "https://github.com/owid/energy-data"]
related: ["world-electricity-mix-2000-2025", "solar-share-of-electricity-2025", "coal-power-share-2025", "electricity-use-per-person-2025"]
faq:
  - q: "Which country gets the most of its electricity from nuclear power?"
    a: "France gets the largest share of its electricity from nuclear power, 70.5% in the 12 months to June 2026. Slovakia is close behind at 67.3%."
  - q: "How many countries use nuclear power?"
    a: "28 countries with 2026 data made electricity from nuclear power. 11 of them got a quarter or more of their electricity from it."
---

Nuclear plants produced 8.6% of the world's electricity in the 12 months to May 2026, about half their 16.6% share in
2000, as other sources grew faster. France relies on nuclear the most (70.5%), with Slovakia (67.3%) close behind.

```chart
type: bar
title: "Nuclear share of electricity, 2026"
subtitle: "% of electricity generated, latest 12 months, ending March to June 2026"
suffix: "%"
decimals: 1
source: "Ember via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/electricity-mix?frequency=monthly"
data:
  - ["France", 70.5]
  - ["Slovakia", 67.3]
  - ["Czechia", 42.4]
  - ["Slovenia", 41.4]
  - ["Finland", 40.7]
  - ["Hungary", 39.2]
  - ["Bulgaria", 38.6]
  - ["Belarus", 37.7]
  - ["Armenia", 29.3]
  - ["South Korea", 28.6]
  - ["Sweden", 25.7]
  - ["Switzerland", 24.6]
  - ["Belgium", 22.9]
  - ["Spain", 20.5]
  - ["Romania", 19.2]
  - ["Russia", 19.1]
  - ["United States", 17.4]
  - ["Pakistan", 13.2]
  - ["United Kingdom", 13.2]
  - ["Canada", 12.9]
  - ["Japan", 10.0]
  - ["Argentina", 6.9]
  - ["South Africa", 5.1]
  - ["China", 4.5]
  - ["Mexico", 3.1]
  - ["India", 2.9]
  - ["Netherlands", 2.6]
  - ["Brazil", 1.9]
```

- 28 countries with 2026 data made electricity from nuclear power.
- 11 of them get a quarter or more of their power from it, most in Europe.
- Nuclear output worldwide slipped 1.0% in a year, to 2,694 TWh.
- The United States gets 17.4% and China 4.5%, though both are among the largest nuclear producers in absolute terms.
- The EU as a whole gets 23.3%.

```chart
type: line
title: "Nuclear share of the world's electricity, 2000–2025"
subtitle: "%, full years"
suffix: "%"
decimals: 1
source: "Ember via Our World in Data"
sourceUrl: "https://github.com/owid/energy-data"
x: [2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
series:
  - name: "World"
    values: [16.6, 16.9, 16.5, 15.6, 15.6, 15.0, 14.7, 13.7, 13.4, 13.3, 12.8, 11.9, 10.8, 10.6, 10.5, 10.6, 10.4, 10.2, 10.0, 10.3, 9.9, 9.8, 9.1, 9.1, 9.0, 8.8]
```

## How we made this

We used Ember's monthly electricity data, as published by Our World in Data and checked on 31 December 2026. A single
month can't be compared fairly, because sun, wind, heating and cooling change with the seasons, so we added up the latest
12 months available for each country. Those end between March and June 2026, depending on the country, and in May 2026 for
the world. Big power producers without 2026 figures, such as Saudi Arabia, Iran, Indonesia, Vietnam and Egypt, are left out.
The line chart uses Ember's yearly data, which has full years only, so it ends in 2025. A few nuclear countries without 2026 data, such as Ukraine, are missing from the ranking. Monthly figures can miss some small-scale generation, so they differ a little from yearly statistics.
Ember publishes its data under CC BY 4.0. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/nuclear-power-share-2025/`.
