---
title: "Life Expectancy by Country, 1950 to 2023"
date: "2026-12-20"
summary: "Life expectancy reached 73.2 years in 2023, up from 46.4 in 1950. Japan leads the 30 most populous at 84.7 years and Nigeria is lowest at 54.5."
tags: ["people", "countries"]
region: "global"
kind: "history"
dataYear: 2023
sources: ["https://ourworldindata.org/grapher/life-expectancy", "https://population.un.org/wpp/"]
related: ["healthcare-spending-per-person-2000-2023", "child-mortality-1950-2024", "human-development-index-2025", "smoking-rates-2000-2024"]
faq:
  - q: "Which country has the highest life expectancy?"
    a: "Monaco has the highest life expectancy, at 86.4 years in 2023. Among the 30 most populous countries, Japan leads with 84.7 years."
  - q: "How did Covid-19 change life expectancy?"
    a: "World life expectancy fell from 72.6 years in 2019 to 70.9 in 2021. By 2023 it had recovered to 73.2."
---
Life expectancy at birth reached 73.2 years worldwide in 2023, up from 46.4 in 1950. Among the 30
most populous countries, Japan (84.7) and South Korea (84.3) lead, and
Nigeria (54.5) is at the bottom.

```chart
type: bar
title: "Life expectancy at birth, 2023"
subtitle: "Years, the 30 most populous countries"
suffix: " yrs"
decimals: 1
highlight: []
source: "UN World Population Prospects via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/life-expectancy"
data:
  - ["Japan", 84.7]
  - ["South Korea", 84.3]
  - ["Italy", 83.7]
  - ["France", 83.3]
  - ["Germany", 81.4]
  - ["United Kingdom", 81.3]
  - ["United States", 79.3]
  - ["China", 78.0]
  - ["Iran", 77.7]
  - ["Colombia", 77.7]
  - ["Turkey", 77.2]
  - ["Thailand", 76.4]
  - ["Brazil", 75.8]
  - ["Mexico", 75.1]
  - ["Bangladesh", 74.7]
  - ["Vietnam", 74.6]
  - ["Russia", 73.2]
  - ["India", 72.0]
  - ["Egypt", 71.6]
  - ["Indonesia", 71.1]
  - ["Philippines", 69.8]
  - ["Pakistan", 67.6]
  - ["Ethiopia", 67.3]
  - ["Tanzania", 67.0]
  - ["Myanmar", 66.9]
  - ["Sudan", 66.3]
  - ["South Africa", 66.1]
  - ["Kenya", 63.6]
  - ["Democratic Republic of Congo", 61.9]
  - ["Nigeria", 54.5]
```

```chart
type: line
title: "Life expectancy at birth, 1950–2023"
subtitle: "Years"
decimals: 1
source: "UN World Population Prospects via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/life-expectancy"
x: [1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2023]
series:
  - name: "World"
    values: [46.4, 50.2, 47.8, 54.0, 56.3, 58.3, 60.5, 62.2, 64.0, 64.9, 66.4, 68.1, 70.1, 71.6, 71.9, 73.2]
  - name: "Africa"
    values: [37.2, 39.5, 41.4, 43.4, 45.0, 46.8, 49.4, 50.1, 51.7, 52.3, 53.7, 55.8, 58.8, 60.8, 62.3, 63.8]
  - name: "Asia"
    values: [42.0, 46.4, 41.8, 50.7, 54.0, 56.6, 59.5, 61.9, 64.0, 65.7, 67.6, 69.5, 71.4, 73.0, 73.6, 74.6]
  - name: "Europe"
    values: [62.0, 65.6, 68.7, 70.0, 70.3, 70.9, 71.3, 72.2, 73.1, 72.2, 73.4, 74.3, 76.2, 77.8, 77.7, 79.1]
  - name: "Latin America"
    values: [48.7, 51.8, 54.7, 57.0, 58.5, 61.3, 63.3, 65.2, 67.4, 69.1, 70.8, 72.5, 73.2, 74.8, 73.3, 75.7]
  - name: "Northern America"
    values: [68.1, 69.6, 69.9, 70.4, 70.9, 72.6, 73.8, 74.8, 75.6, 76.1, 77.0, 77.8, 78.9, 79.0, 77.5, 79.6]
  - name: "Oceania"
    values: [61.6, 63.5, 65.0, 65.8, 66.6, 68.7, 70.4, 71.5, 73.1, 74.2, 75.2, 76.2, 77.2, 77.9, 78.8, 79.1]
```

- Covid-19 cut world life expectancy from 72.6 years in 2019 to 70.9 in 2021. By 2023 it had recovered to 73.2.
- Africa gained the most since 1950, from 37.2 to 63.8 years, but still trails Europe (79.1) by 15.3 years.
- Of all countries and territories, Monaco has the highest life expectancy (86.4) and Nigeria the lowest (54.5).
- The gap between the top and bottom of these 30 countries is 30.2 years.

## How we made this

We used period life expectancy at birth from the UN World Population Prospects 2024, as published by Our World in Data
(downloaded 20 December 2026). 2023 is the latest year of UN estimates. Life expectancy at birth is the average number of
years a newborn would live if the death rates of that year stayed the same for their whole life. We picked the 30
countries with the largest populations in 2023. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/life-expectancy-1950-2023/`.
