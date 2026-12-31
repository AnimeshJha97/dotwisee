---
title: "Solar's Share of Electricity, by Country (2026)"
date: "2026-12-20"
updated: "2026-12-31"
checked: "2026-12-31"
summary: "Solar made 9.3% of the world's electricity in the 12 months to May 2026, up from 7.7% a year earlier. Among big power producers, Chile leads at 25.6%."
tags: ["climate", "tech"]
region: "global"
kind: "current"
dataYear: 2026
sources: ["https://ourworldindata.org/grapher/electricity-mix?frequency=monthly", "https://ember-energy.org/data/monthly-electricity-data/", "https://github.com/owid/energy-data"]
related: ["world-electricity-mix-2000-2025", "nuclear-power-share-2025", "coal-power-share-2025", "electricity-demand-growth-2025"]
faq:
  - q: "Which country gets the most electricity from solar?"
    a: "Luxembourg gets the largest share of its electricity from solar, 33.3% in the 12 months to mid-2026, followed by Hungary (29.5%) and Chile (25.6%). Chile leads the 30 biggest power producers with 2026 data."
  - q: "How much of the world's electricity comes from solar?"
    a: "Solar made 9.3% of the world's electricity in the 12 months to May 2026. In 2015 it made 1.1%."
---

Solar panels produced 9.3% of the world's electricity in the 12 months to May 2026, up from 7.7% in the 12 months
before. Among the 30 biggest power producers with 2026 data, Chile gets the largest share from the sun (25.6%), ahead of
Pakistan (24.1%) and Spain (23.5%).

```chart
type: bar
title: "Solar share of electricity, 2026"
subtitle: "% of electricity generated, latest 12 months, ending March to June 2026"
suffix: "%"
decimals: 1
source: "Ember via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/electricity-mix?frequency=monthly"
data:
  - ["Chile", 25.6]
  - ["Pakistan", 24.1]
  - ["Spain", 23.5]
  - ["Australia", 22.5]
  - ["Netherlands", 21.3]
  - ["Germany", 19.2]
  - ["Italy", 18.9]
  - ["Brazil", 13.2]
  - ["Poland", 13.0]
  - ["India", 12.3]
  - ["China", 12.1]
  - ["Turkey", 10.7]
  - ["Japan", 10.6]
  - ["United States", 9.4]
  - ["South Africa", 8.6]
  - ["United Kingdom", 7.6]
  - ["South Korea", 6.8]
  - ["France", 6.0]
  - ["Taiwan", 6.0]
  - ["Thailand", 5.7]
  - ["Mexico", 5.4]
  - ["Philippines", 4.4]
  - ["Argentina", 4.1]
  - ["Sweden", 2.9]
  - ["Malaysia", 1.9]
  - ["Kazakhstan", 1.7]
  - ["Bangladesh", 1.6]
  - ["Canada", 1.0]
  - ["Russia", 0.2]
  - ["Norway", 0.0]
```

- 14 of these 30 countries get a larger share from solar than the world average.
- Solar generation worldwide grew 24.0% in a year, to 2,888 TWh.
- China gets 12.1% of its electricity from solar, the United States 9.4% and the EU 14.2%.
- Among all 75 countries with 2026 data, the highest shares are in Luxembourg (33.3%), Hungary (29.5%) and Chile (25.6%).

```chart
type: line
title: "Solar share of the world's electricity, 2000–2025"
subtitle: "%, full years"
suffix: "%"
decimals: 1
source: "Ember via Our World in Data"
sourceUrl: "https://github.com/owid/energy-data"
x: [2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
series:
  - name: "World"
    values: [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.1, 0.1, 0.2, 0.3, 0.4, 0.6, 0.8, 1.1, 1.3, 1.7, 2.2, 2.6, 3.2, 3.7, 4.6, 5.6, 6.9, 8.7]
```

## How we made this

We used Ember's monthly electricity data, as published by Our World in Data and checked on 31 December 2026. A single
month can't be compared fairly, because sun, wind, heating and cooling change with the seasons, so we added up the latest
12 months available for each country. Those end between March and June 2026, depending on the country, and in May 2026 for
the world. Big power producers without 2026 figures, such as Saudi Arabia, Iran, Indonesia, Vietnam and Egypt, are left out.
The line chart uses Ember's yearly data, which has full years only, so it ends in 2025. Monthly figures can miss some small-scale generation, so they differ a little from yearly statistics.
Ember publishes its data under CC BY 4.0. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/solar-share-of-electricity-2025/`.
