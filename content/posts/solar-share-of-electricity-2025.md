---
title: "Solar's Share of Electricity, by Country (2025)"
date: "2026-12-20"
summary: "Solar made 8.7% of the world's electricity in 2025, up from 6.9% a year earlier. Among big power users, Spain leads at 21.8%."
tags: ["climate", "tech"]
region: "global"
kind: "current"
dataYear: 2025
sources: ["https://github.com/owid/energy-data", "https://ember-energy.org/data/yearly-electricity-data/", "https://www.energyinst.org/statistical-review"]
related: ["world-electricity-mix-2000-2025", "nuclear-power-share-2025", "coal-power-share-2025", "electricity-demand-growth-2025"]
faq:
  - q: "Which country gets the most electricity from solar?"
    a: "Luxembourg gets the largest share of its electricity from solar, 30.5% in 2025, followed by Hungary (27.3%) and Chile (25.1%). Among the 30 biggest power producers, Spain leads at 21.8%."
  - q: "How much of the world's electricity comes from solar?"
    a: "Solar made 8.7% of the world's electricity in 2025, up from 1.1% in 2015."
---

Solar panels produced 8.7% of the world's electricity in 2025, up from 6.9% in 2024 and
1.1% in 2015. Among the 30 countries that generate the most power, Spain gets the biggest share from
the sun (21.8%), just ahead of the Netherlands (21.1%) and Australia (19.6%).

```chart
type: bar
title: "Solar share of electricity, 2025"
subtitle: "% of electricity generated, the 30 biggest generators"
suffix: "%"
decimals: 1
source: "Ember via Our World in Data"
sourceUrl: "https://github.com/owid/energy-data"
data:
  - ["Spain", 21.8]
  - ["Netherlands", 21.1]
  - ["Australia", 19.6]
  - ["Pakistan", 18.8]
  - ["Germany", 17.9]
  - ["Italy", 16.9]
  - ["Brazil", 11.8]
  - ["Poland", 11.3]
  - ["China", 11.1]
  - ["Turkey", 10.5]
  - ["Japan", 9.8]
  - ["India", 9.4]
  - ["United States", 8.6]
  - ["South Africa", 8.0]
  - ["Mexico", 7.4]
  - ["Vietnam", 7.4]
  - ["United Kingdom", 6.6]
  - ["South Korea", 6.1]
  - ["France", 5.6]
  - ["Taiwan", 5.4]
  - ["Thailand", 5.3]
  - ["Argentina", 3.4]
  - ["Egypt", 3.1]
  - ["Sweden", 2.6]
  - ["Malaysia", 2.2]
  - ["Canada", 1.6]
  - ["Kazakhstan", 1.6]
  - ["Norway", 0.3]
  - ["Russia", 0.2]
  - ["Iran", 0.2]
```

- 12 of the 30 biggest power producers beat the world average.
- China gets 11.1% of its electricity from solar, the United States 8.6% and the EU 13.1%.
- Among all 90 countries with 2025 data, the highest shares are in Luxembourg (30.5%),
  Hungary (27.3%) and Chile (25.1%).
- Pakistan (18.8%) is in the top four, ahead of Germany.

```chart
type: line
title: "Solar share of the world's electricity, 2000–2025"
subtitle: "%"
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

We used OWID's energy dataset (downloaded 20 December 2026), which combines Ember's yearly electricity data with the
Energy Institute's Statistical Review. The share is solar generation divided by all electricity generated. We took the
30 countries with the most electricity generation in 2025 that have a 2025 solar figure. Ember's 2025 numbers are
partly estimates and may be revised. Ember publishes its data under CC BY 4.0. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in
`data/solar-share-of-electricity-2025/`.
