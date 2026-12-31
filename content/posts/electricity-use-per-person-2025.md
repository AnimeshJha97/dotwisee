---
title: "Ranked: Electricity Use per Person in 30 Countries (2025)"
date: "2026-12-19"
updated: "2026-12-20"
checked: "2026-12-31"
summary: "Norway uses 24,490 kWh of electricity per person a year, more than six times the world average of 3,860 kWh and 148 times Nigeria's 165 kWh."
tags: ["countries", "tech"]
region: "global"
kind: "current"
dataYear: 2025
sources: ["https://github.com/owid/energy-data", "https://ember-energy.org/data/yearly-electricity-data/"]
related: ["electricity-demand-growth-2025", "people-without-electricity-2000-2024", "co2-per-person-2025", "world-electricity-mix-2000-2025"]
faq:
  - q: "Which country uses the most electricity per person?"
    a: "Norway uses the most electricity per person of the 30 countries compared, at 24,490 kWh in 2025. Qatar (18,030 kWh) and Canada (16,090 kWh) follow."
  - q: "What is the world average electricity use per person?"
    a: "The world average was 3,860 kWh of electricity per person in 2025. 17 of the 30 countries compared use more than that."
---

The average person in Norway used 24,490 kWh of electricity in 2025, the most of the 30 countries here and more than
six times the world average of 3,860 kWh. At the other end, the average Nigerian used 165 kWh.

```chart
type: bar
title: "Electricity use per person, 2025"
subtitle: "Electricity demand, kilowatt-hours per person per year"
suffix: " kWh"
source: "Ember and Energy Institute, via Our World in Data"
sourceUrl: "https://github.com/owid/energy-data"
data:
  - [Norway, 24490]
  - [Qatar, 18030]
  - [Canada, 16090]
  - ["United States", 13061]
  - [Sweden, 12866]
  - ["South Korea", 12090]
  - [Australia, 10615]
  - [Japan, 8366]
  - [Russia, 8168]
  - [China, 7460]
  - [France, 7152]
  - [Germany, 6188]
  - [Spain, 5744]
  - [Malaysia, 5556]
  - [Italy, 5268]
  - ["United Kingdom", 4621]
  - [Turkey, 4014]
  - ["South Africa", 3658]
  - [Brazil, 3581]
  - [Argentina, 3543]
  - [Thailand, 3143]
  - [Vietnam, 3087]
  - [Mexico, 2703]
  - [Egypt, 2064]
  - [India, 1423]
  - [Philippines, 1054]
  - [Pakistan, 766]
  - [Bangladesh, 672]
  - [Kenya, 271]
  - [Nigeria, 165]
```

- 17 of the 30 countries use more than the world average; 13 use less.
- The average American used 13,061 kWh, 3.4 times the world average.
- China now uses 1.93 times the world average per person (7,460 kWh); it overtook the UK in 2019.
- The UK went the other way: use per person fell 30% since 2000, to 4,621 kWh.
- At the bottom, the average Nigerian used 165 kWh, while the average Norwegian used 148 times as much.

```chart
type: line
title: "Electricity use per person, 2001–2025"
subtitle: "Kilowatt-hours per person per year"
suffix: " kWh"
source: "Ember and Energy Institute, via Our World in Data"
sourceUrl: "https://github.com/owid/energy-data"
x: [2001, 2005, 2009, 2013, 2017, 2021, 2025]
series:
  - name: India
    values: [545, 611, 721, 884, 1074, 1187, 1423]
  - name: China
    values: [1151, 1904, 2758, 3931, 4667, 5973, 7460]
  - name: United Kingdom
    values: [6665, 6711, 6073, 5788, 5320, 4916, 4621]
  - name: United States
    values: [13190, 13729, 12901, 12850, 12368, 12326, 13061]
  - name: World
    values: [2478, 2753, 2877, 3175, 3328, 3553, 3860]
```

## How we made this

We used the `electricity_demand_per_capita` column of Our World in Data's energy dataset, which is built from Ember's
yearly electricity data and the Energy Institute's Statistical Review of World Energy. Electricity demand is the
electricity generated in a country plus imports minus exports, divided by population, so it covers homes, industry
and services together, not only household use.

We picked 30 large or regionally important economies and used 2025, the latest full year with data for all of
them, checked again on 31 December 2026. Ember's monthly data does reach 2026, but it misses some small-scale generation,
which makes use per person look too low in some countries, so we wait for the full-year figures. Values are rounded to the nearest kWh. The line chart shows every fourth year from 2001 to 2025.
The code that downloads the data and computes every number is in `data/electricity-use-per-person-2025/` in our repository.
Data licence: Creative Commons BY 4.0 (Our World in Data and Ember).

This post first went out on 19 December 2026 with 2024 figures; we updated it the same day to 2025 data, swapping
Indonesia, Saudi Arabia and the UAE (no 2025 figures yet) for Malaysia, Qatar and Thailand.
