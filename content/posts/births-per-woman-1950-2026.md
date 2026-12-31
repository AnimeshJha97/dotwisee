---
title: "The Great Fall in Births per Woman, 1950 to 2026"
date: "2026-12-20"
summary: "In 1950 the average woman had 4.85 children; in 2026 the figure is 2.23. In the Philippines and Iran it fell by more than 5 children per woman."
tags: ["people", "countries"]
region: "global"
kind: "history"
dataYear: 2026
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/fertility-rate-with-projections", "https://population.un.org/wpp/"]
related: ["births-per-woman-2026", "world-population-by-region-1950-2100", "shrinking-populations-2026", "child-mortality-1950-2024"]
faq:
  - q: "How much has the world fertility rate fallen since 1950?"
    a: "The world fertility rate fell from 4.85 children per woman in 1950 to a projected 2.23 in 2026, less than half as many."
  - q: "Which region has the highest fertility rate?"
    a: "Africa has the highest fertility rate, at 3.89 children per woman in 2026, down from 6.52 in 1950. Europe has the lowest, at 1.41."
---

The average woman in 1950 had 4.85 children. In 2026 the UN projects 2.23, less than half as many.
The fall has been steepest in countries like the Philippines, where births per woman dropped from 7.13
to 1.86, and Iran (6.97 to 1.66).

```chart
type: bar
title: "How far births per woman have fallen since 1950"
subtitle: "Drop in births per woman, 1950 to 2026, the 30 most populous countries"
decimals: 1
source: "UN World Population Prospects via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/fertility-rate-with-projections"
data:
  - ["Philippines", 5.3]
  - ["Iran", 5.3]
  - ["Thailand", 5.2]
  - ["Mexico", 4.9]
  - ["China", 4.8]
  - ["Turkey", 4.8]
  - ["Colombia", 4.8]
  - ["Brazil", 4.5]
  - ["Egypt", 4.4]
  - ["Bangladesh", 4.3]
  - ["Kenya", 4.3]
  - ["South Africa", 3.9]
  - ["Myanmar", 3.9]
  - ["India", 3.8]
  - ["Pakistan", 3.4]
  - ["Vietnam", 3.3]
  - ["Indonesia", 3.0]
  - ["Ethiopia", 2.7]
  - ["Uganda", 2.7]
  - ["Sudan", 2.5]
  - ["Japan", 2.4]
  - ["Nigeria", 2.2]
  - ["Tanzania", 1.8]
  - ["United States", 1.5]
  - ["Russia", 1.5]
  - ["France", 1.3]
  - ["Italy", 1.3]
  - ["Germany", 0.7]
  - ["United Kingdom", 0.7]
  - ["Democratic Republic of Congo", 0.2]
```

- Every region has fallen. Asia went from 5.69 to 1.87 births per woman, and Latin
  America from 5.79 to 1.77.
- Africa has the highest rate today at 3.89, down from 6.52.
- Europe (1.41) and Northern America (1.6) were the lowest in 1950 and still are.
- The Democratic Republic of Congo has changed least of the 30, by 0.2 births per woman.

```chart
type: line
title: "Births per woman by region, 1950–2026"
subtitle: "UN estimates to 2023, then the medium projection"
decimals: 2
source: "UN World Population Prospects via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/fertility-rate-with-projections"
x: [1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025, 2026]
series:
  - name: "Africa"
    values: [6.52, 6.58, 6.65, 6.68, 6.69, 6.69, 6.59, 6.32, 5.91, 5.51, 5.2, 5.04, 4.89, 4.63, 4.24, 3.95, 3.89]
  - name: "Asia"
    values: [5.69, 5.85, 5.18, 5.95, 5.59, 4.43, 3.91, 3.59, 3.31, 2.75, 2.58, 2.4, 2.32, 2.23, 1.97, 1.87, 1.87]
  - name: "Latin America"
    values: [5.79, 5.83, 5.87, 5.68, 5.17, 4.64, 4.15, 3.67, 3.24, 2.92, 2.61, 2.34, 2.18, 2.07, 1.87, 1.78, 1.77]
  - name: "Oceania"
    values: [3.69, 3.92, 4.13, 3.74, 3.57, 2.93, 2.61, 2.55, 2.55, 2.46, 2.45, 2.49, 2.52, 2.36, 2.14, 2.13, 2.12]
  - name: "Northern America"
    values: [3.11, 3.53, 3.74, 2.99, 2.49, 1.81, 1.84, 1.83, 2.03, 1.94, 1.98, 1.99, 1.89, 1.81, 1.6, 1.59, 1.6]
  - name: "Europe"
    values: [2.7, 2.62, 2.59, 2.44, 2.28, 2.07, 1.93, 1.83, 1.72, 1.45, 1.41, 1.46, 1.61, 1.61, 1.47, 1.41, 1.41]
  - name: "World"
    values: [4.85, 5.0, 4.7, 5.07, 4.83, 4.08, 3.74, 3.52, 3.31, 2.89, 2.75, 2.63, 2.6, 2.54, 2.32, 2.24, 2.23]
```

## How we made this

The figures are the UN's total fertility rate (births per woman) from the World Population Prospects 2024, as published by
Our World in Data (downloaded 20 December 2026): estimates to 2023, then the medium projection for 2024–2026. For the
bar chart we took the 30 most populous countries in 2026 and subtracted the 2026 rate from the 1950 rate. Regions are
the UN's continental groups. The UN World Population Prospects are © United Nations, used with attribution. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/births-per-woman-1950-2026/`.
