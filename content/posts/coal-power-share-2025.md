---
title: "The Countries Still Running on Coal Power (2026)"
date: "2026-12-20"
updated: "2026-12-31"
checked: "2026-12-31"
summary: "Coal made 32.8% of the world's electricity in the 12 months to May 2026. South Africa (79.1%) and India (67.5%) rely on it most among big producers."
tags: ["climate", "countries"]
region: "global"
kind: "current"
dataYear: 2026
sources: ["https://ourworldindata.org/grapher/electricity-mix?frequency=monthly", "https://ember-energy.org/data/monthly-electricity-data/", "https://github.com/owid/energy-data"]
related: ["world-electricity-mix-2000-2025", "solar-share-of-electricity-2025", "nuclear-power-share-2025", "biggest-co2-emitters-2025"]
faq:
  - q: "Which country relies on coal the most for electricity?"
    a: "Mongolia relies on coal the most, for 91.7% of its electricity in its latest 12 months of data, which end in 2026. Among the 30 biggest power producers with 2026 data, South Africa is highest at 79.1%."
  - q: "How much of the world's electricity comes from coal?"
    a: "Coal made 32.8% of the world's electricity in the 12 months to May 2026, down from 33.6% a year earlier. It is still the biggest single source."
---

Coal is still the world's biggest single source of electricity: it made 32.8% of all power in the 12 months to May 2026,
down from 33.6% in the 12 months before. Among the 30 biggest power producers with 2026 data, South Africa depends on it
most (79.1%), followed by India (67.5%) and the Philippines (56.8%).

```chart
type: bar
title: "Coal share of electricity, 2026"
subtitle: "% of electricity generated, latest 12 months, ending March to June 2026"
suffix: "%"
decimals: 1
source: "Ember via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/electricity-mix?frequency=monthly"
data:
  - ["South Africa", 79.1]
  - ["India", 67.5]
  - ["Philippines", 56.8]
  - ["China", 55.0]
  - ["Kazakhstan", 54.4]
  - ["Poland", 53.2]
  - ["Australia", 48.6]
  - ["Malaysia", 43.3]
  - ["Bangladesh", 37.3]
  - ["Taiwan", 34.9]
  - ["Turkey", 32.1]
  - ["South Korea", 31.2]
  - ["Japan", 28.9]
  - ["Germany", 19.4]
  - ["Chile", 17.8]
  - ["Russia", 17.6]
  - ["Pakistan", 16.7]
  - ["Thailand", 15.6]
  - ["United States", 15.3]
  - ["Netherlands", 6.6]
  - ["Mexico", 6.3]
  - ["Canada", 2.4]
  - ["Brazil", 1.5]
  - ["Argentina", 1.1]
  - ["Italy", 1.1]
  - ["France", 0.2]
  - ["Spain", 0.1]
  - ["Norway", 0.0]
  - ["Sweden", 0.0]
  - ["United Kingdom", 0.0]
```

- Coal's share fell, but the amount did not: coal plants made 10,229 TWh, 0.6% more than a year earlier, because total
  electricity use grew faster.
- 10 of these 30 countries use more coal than the world average.
- China, the world's largest electricity producer, gets 55.0% of its power from coal; the United States 15.3% and the EU
  9.0%.
- The United Kingdom, where the industrial revolution ran on coal, is at 0.0%, along with Norway and Sweden.
- The highest share anywhere is Mongolia's, 91.7%.

```chart
type: line
title: "Coal share of the world's electricity, 2000–2025"
subtitle: "%, full years"
suffix: "%"
decimals: 1
source: "Ember via Our World in Data"
sourceUrl: "https://github.com/owid/energy-data"
x: [2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
series:
  - name: "World"
    values: [38.0, 38.0, 38.3, 39.5, 39.0, 39.5, 40.2, 40.8, 40.2, 39.9, 39.8, 40.6, 39.8, 40.7, 40.4, 38.7, 37.8, 38.0, 37.9, 36.6, 35.3, 35.9, 35.4, 35.0, 34.1, 33.0]
```

## How we made this

We used Ember's monthly electricity data, as published by Our World in Data and checked on 31 December 2026. A single
month can't be compared fairly, because sun, wind, heating and cooling change with the seasons, so we added up the latest
12 months available for each country. Those end between March and June 2026, depending on the country, and in May 2026 for
the world. Big power producers without 2026 figures, such as Saudi Arabia, Iran, Indonesia, Vietnam and Egypt, are left out.
The line chart uses Ember's yearly data, which has full years only, so it ends in 2025. Values shown as 0.0% are below 0.05%. Monthly figures can miss some small-scale generation, so they differ a little from yearly statistics.
Ember publishes its data under CC BY 4.0. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/coal-power-share-2025/`.
