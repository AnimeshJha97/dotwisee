---
title: "The Most and Least Urban Countries (2025)"
date: "2026-12-20"
summary: "57.8% of people lived in cities and towns in 2025. Of the 30 most populous, Japan is the most urban (92.3%) and Ethiopia the least (24.1%)."
tags: ["people", "countries"]
region: "global"
kind: "current"
dataYear: 2025
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/share-of-population-urban", "https://population.un.org/wup/"]
related: ["world-population-by-region-1950-2100", "fastest-growing-populations-2026", "people-without-electricity-2000-2024"]
faq:
  - q: "What percentage of people live in cities?"
    a: "57.8% of the world's people lived in cities and towns in 2025, up from 28.8% in 1950."
  - q: "When did more people start living in cities than in the countryside?"
    a: "The world became more urban than rural in 2007."
---
57.8% of the world's people lived in cities and towns in 2025, up from 28.8% in 1950. Among the
30 most populous countries, Japan (92.3%) and Turkey (89.5%) are the most urban,
while in Ethiopia only 24.1% of people live in urban areas.

```chart
type: bar
title: "Share of people living in urban areas, 2025"
subtitle: "Percent of the population, the 30 most populous countries"
suffix: "%"
decimals: 1
highlight: []
source: "UN World Urbanization Prospects via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/share-of-population-urban"
data:
  - ["Japan", 92.3]
  - ["Turkey", 89.5]
  - ["Brazil", 88.2]
  - ["United Kingdom", 83.3]
  - ["Germany", 82.1]
  - ["South Korea", 81.2]
  - ["United States", 80.2]
  - ["Mexico", 80.0]
  - ["France", 78.8]
  - ["Colombia", 78.8]
  - ["Iran", 77.4]
  - ["Russia", 75.3]
  - ["Italy", 69.7]
  - ["China", 66.3]
  - ["Nigeria", 63.8]
  - ["South Africa", 63.8]
  - ["Thailand", 62.8]
  - ["Indonesia", 59.4]
  - ["Philippines", 55.8]
  - ["Democratic Republic of Congo", 45.1]
  - ["Egypt", 42.9]
  - ["Pakistan", 39.5]
  - ["Vietnam", 38.8]
  - ["Tanzania", 36.9]
  - ["India", 35.7]
  - ["Sudan", 34.9]
  - ["Bangladesh", 33.2]
  - ["Kenya", 32.2]
  - ["Myanmar", 30.6]
  - ["Ethiopia", 24.1]
```

```chart
type: line
title: "Share of people living in urban areas, 1950–2025"
subtitle: "Percent of the population"
suffix: "%"
decimals: 1
source: "UN World Urbanization Prospects via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/share-of-population-urban"
x: [1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025]
series:
  - name: "World"
    values: [28.8, 31.3, 34.3, 35.3, 36.5, 37.7, 39.5, 41.4, 42.8, 44.3, 46.8, 49.4, 51.8, 54.5, 56.5, 57.8]
  - name: "Africa"
    values: [14.6, 16.2, 18.3, 20.5, 22.8, 25.2, 27.5, 29.8, 32.4, 34.3, 36.1, 38.2, 40.3, 42.3, 44.3, 46.4]
  - name: "Asia"
    values: [15.9, 18.9, 22.5, 22.7, 23.6, 24.9, 27.1, 29.9, 31.8, 33.9, 37.6, 41.2, 44.8, 48.9, 51.9, 53.6]
  - name: "Europe"
    values: [51.3, 54.0, 57.1, 60.3, 63.3, 65.8, 67.8, 69.2, 70.4, 70.8, 71.5, 72.2, 73.0, 73.9, 74.7, 75.4]
  - name: "Latin America"
    values: [42.1, 45.4, 48.9, 52.5, 56.5, 61.0, 65.2, 68.2, 70.8, 73.1, 75.6, 77.3, 78.4, 79.4, 80.5, 81.5]
  - name: "Northern America"
    values: [63.8, 67.1, 69.9, 72.3, 73.7, 73.8, 73.9, 74.5, 75.4, 77.2, 79.0, 80.2, 80.7, 80.6, 80.2, 80.5]
  - name: "Oceania"
    values: [59.0, 61.7, 64.7, 66.7, 70.9, 72.0, 71.4, 71.1, 71.1, 70.1, 68.8, 68.1, 67.8, 67.6, 67.5, 67.6]
```

- The world became more urban than rural in 2007.
- 11 of these 30 countries are still mostly rural, most of them in Africa and South Asia.
- Latin America (81.5%) and Northern America (80.5%) are the most urban regions; Africa (46.4%) is the least.
- Singapore and a few small territories are counted as 100% urban.

## How we made this

We used the UN World Urbanization Prospects estimates of the share of people living in urban areas, as published by Our
World in Data (downloaded 20 December 2026). We picked the 30 countries with the largest populations in 2025. Each
country sets its own definition of "urban", so a town of the same size may count as urban in one country and rural in
another. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/urban-population-share-2025/`.
