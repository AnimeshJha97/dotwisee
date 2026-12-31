---
title: "World Population by Region, 1950 to 2100"
date: "2026-12-20"
summary: "The world has 8.3 billion people in 2026, up from 2.49 billion in 1950. The UN expects a peak of 10.29 billion in 2084, with Africa home to 37.5% of humanity by 2100."
tags: ["people", "countries"]
region: "global"
kind: "history"
dataYear: 2026
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/population-regions-with-projections", "https://population.un.org/wpp/"]
related: ["fastest-growing-populations-2026", "shrinking-populations-2026", "births-per-woman-1950-2026", "urban-population-share-2025"]
faq:
  - q: "What is the world population in 2026?"
    a: "The world population is 8.3 billion in 2026, up from 2.49 billion in 1950. Asia is home to 58.6% of it."
  - q: "When will the world population peak?"
    a: "The UN projects that the world population will peak at 10.29 billion in 2084, then shrink slowly."
---
The world has 8.3 billion people in 2026, 3.3 times the 2.49 billion of 1950.
The UN projects the total will peak at 10.29 billion in 2084, and by 2100 more than a third of
humanity (37.5%) will live in Africa.

```chart
type: bar
title: "World population by region, 2026"
subtitle: "Billions of people (UN projection for 2026)"
suffix: "B"
decimals: 2
source: "UN World Population Prospects via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/population-regions-with-projections"
data:
  - ["Asia", 4.86]
  - ["Africa", 1.58]
  - ["Europe", 0.74]
  - ["Latin America", 0.67]
  - ["Northern America", 0.39]
  - ["Oceania", 0.05]
```

```chart
type: line
title: "Population by region, 1950–2100"
subtitle: "Billions of people; UN estimates to 2023, then the UN's medium projection"
suffix: "B"
decimals: 2
source: "UN World Population Prospects via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/population-regions-with-projections"
x: [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020, 2030, 2040, 2050, 2060, 2070, 2080, 2090, 2100]
series:
  - name: "Asia"
    values: [1.37, 1.69, 2.14, 2.63, 3.21, 3.75, 4.24, 4.69, 4.97, 5.17, 5.28, 5.27, 5.17, 5.02, 4.83, 4.61]
  - name: "Africa"
    values: [0.23, 0.28, 0.37, 0.48, 0.64, 0.83, 1.07, 1.38, 1.73, 2.1, 2.47, 2.82, 3.15, 3.42, 3.65, 3.81]
  - name: "Europe"
    values: [0.55, 0.61, 0.66, 0.69, 0.72, 0.73, 0.74, 0.75, 0.74, 0.72, 0.7, 0.68, 0.65, 0.63, 0.61, 0.59]
  - name: "Latin America"
    values: [0.17, 0.22, 0.29, 0.36, 0.44, 0.52, 0.59, 0.65, 0.69, 0.72, 0.73, 0.73, 0.71, 0.68, 0.65, 0.61]
  - name: "Northern America"
    values: [0.17, 0.2, 0.23, 0.25, 0.28, 0.31, 0.35, 0.38, 0.4, 0.41, 0.43, 0.44, 0.45, 0.46, 0.47, 0.47]
  - name: "Oceania"
    values: [0.01, 0.02, 0.02, 0.02, 0.03, 0.03, 0.04, 0.04, 0.05, 0.05, 0.06, 0.06, 0.06, 0.07, 0.07, 0.07]
```

- Asia holds 58.6% of the world's people today. Its population is projected to peak at 5.29 billion in 2054.
- Africa's share rises from 9.1% in 1950 to 19.1% in 2026 and 37.5% in 2100, when it would have 3.81 billion people.
- Europe's population peaked in 2020. Its share of the world falls from 22.0% in 1950 to 5.8% by 2100.
- After 2084 the world population is projected to shrink slowly, to 10.18 billion in 2100.

## How we made this

We used the UN World Population Prospects 2024: estimates up to 2023 and the medium projection after that, as published
by Our World in Data (downloaded 20 December 2026). Regions are the UN's continental groupings; "Latin America" includes
the Caribbean. Projections depend on assumptions about births, deaths and migration and become less certain further
ahead. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/world-population-by-region-1950-2100/`.
