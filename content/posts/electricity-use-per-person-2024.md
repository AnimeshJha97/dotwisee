---
title: "Ranked: Electricity Use per Person in 30 Countries (2024)"
date: "2026-12-19"
summary: "Norway uses 24,866 kWh per person a year. India uses 1,402 kWh, 37% of the world average, ranking 24th of 30."
tags: ["countries", "india", "tech"]
region: "global"
sources: ["https://github.com/owid/energy-data", "https://ember-energy.org/data/yearly-electricity-data/"]
---

The average person in Norway used 24,866 kWh of electricity in 2024, the most of the 30 countries here. India used
1,402 kWh per person, about 37% of the world average of 3,790 kWh, and ranks 24th.

```chart
type: bar
title: "Electricity use per person, 2024"
subtitle: "Electricity demand, kilowatt-hours per person per year"
suffix: " kWh"
source: "Ember and Energy Institute, via Our World in Data"
sourceUrl: "https://github.com/owid/energy-data"
data:
  - [Norway, 24866]
  - ["United Arab Emirates", 16053]
  - [Canada, 15710]
  - ["Saudi Arabia", 13385]
  - [Sweden, 13077]
  - ["United States", 12752]
  - ["South Korea", 12092]
  - [Australia, 10543]
  - [Russia, 8237]
  - [Japan, 8213]
  - [China, 7095]
  - [France, 7090]
  - [Germany, 6177]
  - [Spain, 5650]
  - [Italy, 5368]
  - ["United Kingdom", 4590]
  - [Turkey, 3890]
  - ["South Africa", 3847]
  - [Brazil, 3572]
  - [Argentina, 3538]
  - [Vietnam, 3042]
  - [Mexico, 2712]
  - [Egypt, 2025]
  - [India, 1402]
  - [Indonesia, 1314]
  - [Philippines, 1072]
  - [Pakistan, 698]
  - [Bangladesh, 644]
  - [Kenya, 261]
  - [Nigeria, 152]
```

- The average American used 12,752 kWh, about 9.1 times as much as the average Indian.
- India's use per person has grown 159% since 2000, from 541 to 1,402 kWh, but is still well below
  the world average.
- China now uses 1.87 times the world average per person (7,095 kWh) and overtook the UK in 2019.
- The UK went the other way: use per person fell 31% since 2000, to 4,590 kWh.
- At the bottom, the average Nigerian used 152 kWh, while the average Norwegian used 164 times as much.

```chart
type: line
title: "Electricity use per person, 2000–2024"
subtitle: "Kilowatt-hours per person per year"
suffix: " kWh"
source: "Ember and Energy Institute, via Our World in Data"
sourceUrl: "https://github.com/owid/energy-data"
x: [2000, 2004, 2008, 2012, 2016, 2020, 2024]
series:
  - name: India
    values: [541, 616, 691, 855, 1037, 1115, 1402]
  - name: China
    values: [1061, 1687, 2611, 3634, 4359, 5443, 7095]
  - name: United Kingdom
    values: [6625, 6671, 6448, 5874, 5417, 4878, 4590]
  - name: United States
    values: [13627, 13536, 13576, 12891, 12619, 12051, 12752]
  - name: World
    values: [2476, 2678, 2937, 3127, 3267, 3388, 3790]
```

## How we made this

We used the `electricity_demand_per_capita` column of Our World in Data's energy dataset, which is built from Ember's
yearly electricity data and the Energy Institute's Statistical Review of World Energy. Electricity demand is the
electricity generated in a country plus imports minus exports, divided by population, so it covers homes, industry
and services together, not only household use.

We picked 30 large or regionally important economies and used 2024, the latest year with data for all of them.
Values are rounded to the nearest kWh. The line chart shows every fourth year from 2000 to 2024. The code that
downloads the data and computes every number is in `data/electricity-use-per-person-2024/` in our repository.
Data licence: Creative Commons BY 4.0 (Our World in Data and Ember).
