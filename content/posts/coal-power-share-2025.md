---
title: "The Countries Still Running on Coal Power (2025)"
date: "2026-12-20"
summary: "Coal still made 33.0% of the world's electricity in 2025. South Africa (81.4%) and India (70.8%) rely on it most among big power users."
tags: ["climate", "countries"]
region: "global"
kind: "current"
dataYear: 2025
sources: ["https://github.com/owid/energy-data", "https://ember-energy.org/data/yearly-electricity-data/", "https://www.energyinst.org/statistical-review"]
related: ["world-electricity-mix-2000-2025", "solar-share-of-electricity-2025", "nuclear-power-share-2025", "biggest-co2-emitters-2025"]
faq:
  - q: "Which country relies on coal the most for electricity?"
    a: "Mongolia relies on coal the most, for 85.8% of its electricity in 2025. Among the 30 biggest power producers, South Africa is highest at 81.4%."
  - q: "How much of the world's electricity comes from coal?"
    a: "Coal made 33.0% of the world's electricity in 2025, down from 34.1% in 2024. It is still the biggest single source."
---

Coal is still the world's biggest single source of electricity: it made 33.0% of all power in 2025, down from
34.1% in 2024. Among the 30 countries that generate the most electricity, South Africa depends on it most
(81.4%), followed by India (70.8%) and China (54.3%).

```chart
type: bar
title: "Coal share of electricity, 2025"
subtitle: "% of electricity generated, the 30 biggest generators"
suffix: "%"
decimals: 1
source: "Ember via Our World in Data"
sourceUrl: "https://github.com/owid/energy-data"
data:
  - ["South Africa", 81.4]
  - ["India", 70.8]
  - ["China", 54.3]
  - ["Kazakhstan", 54.3]
  - ["Poland", 50.4]
  - ["Vietnam", 48.1]
  - ["Malaysia", 44.6]
  - ["Australia", 42.7]
  - ["Taiwan", 36.3]
  - ["Turkey", 34.3]
  - ["Japan", 32.1]
  - ["South Korea", 31.1]
  - ["Germany", 20.6]
  - ["Russia", 18.4]
  - ["Thailand", 17.8]
  - ["United States", 16.3]
  - ["Pakistan", 14.8]
  - ["Netherlands", 7.1]
  - ["Canada", 4.1]
  - ["Mexico", 3.0]
  - ["Brazil", 2.3]
  - ["Argentina", 1.8]
  - ["Italy", 1.4]
  - ["France", 0.3]
  - ["Spain", 0.3]
  - ["Iran", 0.2]
  - ["United Kingdom", 0.1]
  - ["Egypt", 0.0]
  - ["Sweden", 0.0]
  - ["Norway", 0.0]
```

- 10 of the 30 biggest power producers use more coal than the world average.
- China, the world's largest electricity producer, still gets 54.3% of its power from coal; the United States
  16.3% and the EU 9.2%.
- The United Kingdom, where the industrial revolution ran on coal, is down to 0.1%, and 3 of the 30 round
  to zero.
- The highest share anywhere is Mongolia's, 85.8%.

```chart
type: line
title: "Coal share of the world's electricity, 2000–2025"
subtitle: "%"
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

We used OWID's energy dataset (downloaded 20 December 2026), which combines Ember's yearly electricity data with the
Energy Institute's Statistical Review. The share is coal-fired generation divided by all electricity generated. We took
the 30 countries with the most generation in 2025 that have a 2025 figure. Values shown as 0.0% are below 0.05%. Ember's
2025 numbers are partly estimates. Ember publishes its data under CC BY 4.0. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in
`data/coal-power-share-2025/`.
