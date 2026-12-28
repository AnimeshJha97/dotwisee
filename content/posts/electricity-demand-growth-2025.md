---
title: "Electricity Demand Growth by Country (2025)"
date: "2026-12-20"
summary: "World electricity demand grew 2.7% in 2025, adding 842 TWh. Among the 30 biggest users, Pakistan grew fastest (11.4%), while 10 countries used less."
tags: ["climate", "tech"]
region: "global"
kind: "current"
dataYear: 2025
sources: ["https://github.com/owid/energy-data", "https://ember-energy.org/data/"]
related: ["electricity-use-per-person-2025", "world-electricity-mix-2000-2025", "electric-car-share-2025", "people-without-electricity-2000-2024"]
faq:
  - q: "How much electricity does the world use?"
    a: "The world used 31,772 terawatt-hours of electricity in 2025, 2.7% more than in 2024."
  - q: "Which country added the most electricity demand in 2025?"
    a: "China added the most, 494 terawatt-hours, which was 59% of the world's increase. The United States added 131 terawatt-hours."
---
The world used 31,772 terawatt-hours of electricity in 2025, 2.7% more than in 2024. Among
the 30 countries that use the most, demand grew fastest in Pakistan (11.4%), China
(4.9%) and Kazakhstan (4.3%), and fell in 10 of them.

```chart
type: bar
title: "Change in electricity demand, 2024 to 2025"
subtitle: "Percent change, the 30 countries that use the most electricity"
suffix: "%"
decimals: 1
highlight: []
source: "Ember via Our World in Data"
sourceUrl: "https://github.com/owid/energy-data"
data:
  - ["Pakistan", 11.4]
  - ["China", 4.9]
  - ["Kazakhstan", 4.3]
  - ["Egypt", 3.5]
  - ["Canada", 3.4]
  - ["Turkey", 3.4]
  - ["United States", 3.0]
  - ["India", 2.4]
  - ["Vietnam", 2.1]
  - ["Australia", 1.7]
  - ["Spain", 1.6]
  - ["Malaysia", 1.5]
  - ["Japan", 1.3]
  - ["United Kingdom", 1.3]
  - ["France", 1.0]
  - ["Brazil", 0.6]
  - ["Iran", 0.6]
  - ["Mexico", 0.5]
  - ["Argentina", 0.5]
  - ["Poland", 0.1]
  - ["South Korea", -0.1]
  - ["Taiwan", -0.1]
  - ["Germany", -0.4]
  - ["Norway", -0.7]
  - ["Philippines", -0.8]
  - ["Sweden", -1.2]
  - ["Russia", -1.4]
  - ["Italy", -2.2]
  - ["Thailand", -2.9]
  - ["South Africa", -3.8]
```

```chart
type: column
title: "Extra electricity the world used each year"
subtitle: "Increase in world demand over the year before, terawatt-hours"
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

- China added 494 TWh, 59% of the world's increase. The United States added 131 TWh (3.0%), helped by new data centres.
- World growth slowed from 4.3% in 2024 to 2.7% in 2025, in line with the 2015–2024 average of 2.7% a year.
- The European Union's demand rose just 0.5%.
- South Africa saw the biggest fall of the 30, at -3.8%.

## How we made this

We used electricity demand (generation plus net imports) from Ember's yearly electricity data, as compiled in Our World
in Data's energy dataset on GitHub (downloaded 20 December 2026). We picked the 30 countries with the highest demand in
2025 and compared it with 2024. 2025 figures are Ember's first estimates and may be revised. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/electricity-demand-growth-2025/`.
