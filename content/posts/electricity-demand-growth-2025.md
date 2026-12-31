---
title: "Electricity Demand Growth by Country (2026)"
date: "2026-12-20"
updated: "2026-12-31"
checked: "2026-12-31"
summary: "World electricity demand grew 3.1% in the 12 months to May 2026, adding 942 TWh. Among the 30 biggest users, Pakistan grew fastest (15.1%)."
tags: ["climate", "tech"]
region: "global"
kind: "current"
dataYear: 2026
sources: ["https://ourworldindata.org/grapher/electricity-mix?frequency=monthly", "https://ember-energy.org/data/monthly-electricity-data/", "https://github.com/owid/energy-data"]
related: ["electricity-use-per-person-2025", "world-electricity-mix-2000-2025", "electric-car-share-2025", "people-without-electricity-2000-2024"]
faq:
  - q: "How much electricity does the world use?"
    a: "The world used 31,165 terawatt-hours of electricity in the 12 months to May 2026, 3.1% more than in the 12 months before."
  - q: "Which country is adding the most electricity demand?"
    a: "China added the most, 559 terawatt-hours in the 12 months to June 2026. The United States added 112 terawatt-hours."
---

The world used 31,165 terawatt-hours of electricity in the 12 months to May 2026, 3.1% more than in the 12 months before.
Among the 30 biggest users with 2026 data, demand grew fastest in Pakistan (15.1%), China (5.6%) and Malaysia (4.3%), and
fell in 6 of them.

```chart
type: bar
title: "Change in electricity demand, 2026"
subtitle: "Percent change, latest 12 months (ending March to June 2026) against the 12 months before"
suffix: "%"
decimals: 1
highlight: []
source: "Ember via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/electricity-mix?frequency=monthly"
data:
  - ["Pakistan", 15.1]
  - ["China", 5.6]
  - ["Malaysia", 4.3]
  - ["Norway", 4.2]
  - ["India", 4.1]
  - ["Finland", 4.1]
  - ["Kazakhstan", 3.6]
  - ["Bangladesh", 2.6]
  - ["United States", 2.5]
  - ["Argentina", 2.0]
  - ["Poland", 1.9]
  - ["Canada", 1.7]
  - ["United Kingdom", 1.7]
  - ["Turkey", 1.6]
  - ["Australia", 1.6]
  - ["France", 1.5]
  - ["Mexico", 1.3]
  - ["Thailand", 1.2]
  - ["Italy", 1.0]
  - ["Taiwan", 1.0]
  - ["Sweden", 0.9]
  - ["Japan", 0.8]
  - ["Germany", 0.3]
  - ["South Korea", 0.0]
  - ["Russia", -0.2]
  - ["Brazil", -0.2]
  - ["Netherlands", -0.4]
  - ["Spain", -0.7]
  - ["Philippines", -3.8]
  - ["South Africa", -5.4]
```

```chart
type: column
title: "Extra electricity the world used each year"
subtitle: "Increase in world demand over the year before, terawatt-hours, full years"
suffix: " TWh"
sort: "none"
source: "Ember via Our World in Data"
sourceUrl: "https://github.com/owid/energy-data"
data:
  - ["2015", 255]
  - ["2016", 692]
  - ["2017", 747]
  - ["2018", 1023]
  - ["2019", 368]
  - ["2020", -109]
  - ["2021", 1536]
  - ["2022", 659]
  - ["2023", 748]
  - ["2024", 1265]
  - ["2025", 842]
```

- China added 559 TWh in the 12 months to June 2026, the United States 112 TWh (2.5%) and India 74 TWh in the 12 months
  to May 2026.
- Growth has picked up: world demand rose 2.7% in the full year 2025.
- The European Union's demand rose 1.0%.
- South Africa saw the biggest fall of the 30, at -5.4%, followed by the Philippines at -3.8%.

## How we made this

We used Ember's monthly electricity data, as published by Our World in Data and checked on 31 December 2026. A single
month can't be compared fairly, because sun, wind, heating and cooling change with the seasons, so we added up the latest
12 months available for each country. Those end between March and June 2026, depending on the country, and in May 2026 for
the world. Big power producers without 2026 figures, such as Saudi Arabia, Iran, Indonesia, Vietnam and Egypt, are left out.
Demand is generation plus net imports. We compared each country's total with the same 12 months a year earlier. The column chart uses Ember's yearly data, which has full years only, so it ends in 2025. Monthly figures can miss some small-scale generation, so they differ a little from yearly statistics.
Ember publishes its data under CC BY 4.0. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/electricity-demand-growth-2025/`.
