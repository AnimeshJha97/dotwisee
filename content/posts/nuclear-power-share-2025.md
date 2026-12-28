---
title: "Nuclear Power's Share of Electricity, by Country (2025)"
date: "2026-12-20"
summary: "Nuclear made 8.8% of the world's electricity in 2025, half its 2000 share. France (68.8%) and Slovakia (66.4%) rely on it most."
tags: ["climate", "tech"]
region: "global"
kind: "current"
dataYear: 2025
sources: ["https://github.com/owid/energy-data", "https://ember-energy.org/data/yearly-electricity-data/", "https://www.energyinst.org/statistical-review"]
related: ["world-electricity-mix-2000-2025", "solar-share-of-electricity-2025", "coal-power-share-2025", "electricity-use-per-person-2025"]
faq:
  - q: "Which country gets the most of its electricity from nuclear power?"
    a: "France gets the largest share of its electricity from nuclear power, 68.8% in 2025. Slovakia is close behind at 66.4%."
  - q: "How many countries use nuclear power?"
    a: "30 countries in the 2025 data made electricity from nuclear power. 13 of them got a quarter or more of their electricity from it."
---

Nuclear plants produced 8.8% of the world's electricity in 2025, about half their 16.6% share in 2000,
as other sources grew faster. France relies on nuclear the most (68.8%), with Slovakia
(66.4%) close behind.

```chart
type: bar
title: "Nuclear share of electricity, 2025"
subtitle: "% of electricity generated, every country with nuclear output and 2025 data"
suffix: "%"
decimals: 1
source: "Ember via Our World in Data"
sourceUrl: "https://github.com/owid/energy-data"
data:
  - ["France", 68.8]
  - ["Slovakia", 66.4]
  - ["Czechia", 42.3]
  - ["Hungary", 40.0]
  - ["Finland", 39.9]
  - ["Slovenia", 39.3]
  - ["Bulgaria", 39.1]
  - ["Belarus", 36.6]
  - ["Belgium", 33.1]
  - ["Switzerland", 29.9]
  - ["South Korea", 29.6]
  - ["Sweden", 27.6]
  - ["Armenia", 27.0]
  - ["Romania", 20.5]
  - ["Spain", 18.8]
  - ["Russia", 18.3]
  - ["United States", 17.4]
  - ["Canada", 13.1]
  - ["United Kingdom", 12.4]
  - ["Pakistan", 12.2]
  - ["Japan", 9.1]
  - ["Argentina", 7.0]
  - ["China", 4.6]
  - ["South Africa", 4.2]
  - ["Netherlands", 3.0]
  - ["Mexico", 2.8]
  - ["India", 2.6]
  - ["Brazil", 2.1]
  - ["Iran", 1.9]
  - ["Taiwan", 1.1]
```

- 30 countries in the 2025 data made electricity from nuclear power.
- 13 of them get a quarter or more of their power from it, most in Europe.
- The United States gets 17.4% and China 4.6%, though both are among the largest nuclear producers in
  absolute terms.
- The EU as a whole gets 23.3%.

```chart
type: line
title: "Nuclear share of the world's electricity, 2000–2025"
subtitle: "%"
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

We used OWID's energy dataset (downloaded 20 December 2026), which combines Ember's yearly electricity data with the
Energy Institute's Statistical Review. The share is nuclear generation divided by all electricity generated. The chart
includes every country with any nuclear generation in 2025 and a 2025 figure in the dataset (81
countries have 2025 data in all); a few nuclear countries without 2025 data yet are missing. Ember publishes its data
under CC BY 4.0. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/nuclear-power-share-2025/`.
