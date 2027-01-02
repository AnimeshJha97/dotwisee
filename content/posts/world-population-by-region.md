---
title: "World Population by Region, 1950 to 2100 (2027 Update)"
date: "2026-12-20"
updated: "2027-01-02"
checked: "2027-01-02"
summary: "The world has 8.37 billion people in 2027, up from 2.49 billion in 1950. The UN expects a peak of 10.29 billion in 2084, with Africa at 37.5% by 2100."
scene: "crowd"
poster: "Where the World Lives"
tags: ["people", "countries"]
region: "global"
kind: "history"
dataYear: 2027
sources: ["https://ourworldindata.org/grapher/population-regions-with-projections", "https://population.un.org/wpp/", "https://ourworldindata.org/grapher/population-with-un-projections", "https://ourworldindata.org/grapher/median-age"]
related: ["fastest-growing-populations", "shrinking-populations", "births-per-woman-history", "urban-population-share"]
faq:
  - q: "What is the world population in 2027?"
    a: "The world population is 8.37 billion in 2027, up from 2.49 billion in 1950. Asia is home to 58.4% of it."
  - q: "When will the world population peak?"
    a: "The UN projects that the world population will peak at 10.29 billion in 2084, then shrink slowly."
---
The world has 8.37 billion people in 2027, according to the UN's projection, 3.4 times the 2.49 billion of 1950.
The UN projects the total will peak at 10.29 billion in 2084, and by 2100 more than a third of
humanity (37.5%) will live in Africa.

```chart
type: bar
title: "World population by region, 2027"
subtitle: "Billions of people (UN projection for 2027)"
suffix: "B"
decimals: 2
source: "UN World Population Prospects via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/population-regions-with-projections"
data:
  - ["Asia", 4.89]
  - ["Africa", 1.62]
  - ["Europe", 0.74]
  - ["Latin America", 0.68]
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

- Asia holds 58.4% of the world's people today. Its population is projected to peak at 5.29 billion in 2054.
- Africa's share rises from 9.1% in 1950 to 19.4% in 2027 and 37.5% in 2100, when it would have 3.81 billion people.
- Europe's population peaked in 2020. Its share of the world falls from 22.0% in 1950 to 5.8% by 2100.
- After 2084 the world population is projected to shrink slowly, to 10.18 billion in 2100.

## The billions are getting further apart

```chart
type: bar
title: "When the world reached each billion"
subtitle: "Years needed to add the latest billion people"
suffix: " years"
sort: none
highlight: []
source: "UN World Population Prospects 2024, via Our World in Data; Dotwisee calculation"
sourceUrl: "https://ourworldindata.org/grapher/population-with-un-projections"
note: "The 9th and 10th billion are UN medium projections."
data:
  - ["4th billion (1975)", 15]
  - ["5th billion (1987)", 12]
  - ["6th billion (1998)", 11]
  - ["7th billion (2010)", 12]
  - ["8th billion (2022)", 12]
  - ["9th billion (2037)", 15]
  - ["10th billion (2061)", 24]
```

The world reached 3 billion people in 1960. It then took 15 years to add the next billion, and since then each has taken 11 or 12.
On the UN's path that is about to change. The ninth billion takes 15 years and arrives in 2037. The tenth takes 24 and
arrives in 2061. An eleventh never comes.

The slowdown is already visible. The world added about 93 million people in 1990 and is adding about 68 million in 2027. By 2050 the
UN expects 42 million a year, and close to zero by the 2080s.

## Which countries drive it

```chart
type: bar
title: "Where the growth to 2100 comes from"
subtitle: "Projected change in population from 2027 to 2100, in millions"
suffix: "M"
highlight: []
source: "UN World Population Prospects 2024, via Our World in Data; Dotwisee calculation"
sourceUrl: "https://ourworldindata.org/grapher/population-with-un-projections"
note: "UN medium projection."
data:
  - ["Democratic Republic of Congo", 311]
  - ["Pakistan", 247]
  - ["Nigeria", 229]
  - ["Ethiopia", 225]
  - ["Tanzania", 188]
  - ["Angola", 109]
  - ["Afghanistan", 84]
  - ["Sudan", 82]
  - ["Egypt", 80]
  - ["United States", 71]
```

Among the 160 countries and territories with a million people or more, the UN projects that 90 will have at least half a million
more people in 2100 than now, and 57 at least half a million fewer. The rest stay about the same. The Democratic Republic of Congo gains the most, 311 million. Pakistan gains 247 million, Nigeria 229 million,
Ethiopia 225 million and Tanzania 188 million.

One loss is larger than any of those gains. China is projected to go from 1,410 million people to 633 million, a fall of 776
million. Brazil would lose 51 million and Japan 45 million. India stays first, with about 1,505 million in 2100, close to its
number today, after rising and then falling back.

## A much older world

In 1950 half of the world's people were younger than 22.2. Today the middle age is 31.3, and in 2100 the UN expects 42.1. Europe
is at 43.3 already. Africa, at 19.6 today, would reach 35.1 by 2100, older than Asia is now.

One surprise is Latin America. Its middle age was 18.3 in 1950, almost the same as Africa's. By 2100 it is projected to be 49.1, the
highest of any region, because [birth rates there fell so quickly](/posts/births-per-woman-history).

## Treat 2100 as a scenario

Nobody can know the birth rate of 2075. The UN publishes a range as well as the middle path shown here, and the
range for 2100 is wide. Numbers up to about 2050 are firmer, because most of the adults of 2050 have already been born. If birth rates fall faster
than the UN assumes, as they have in much of East Asia and Latin America, the peak would come earlier and lower. The
current state of play is in [births per woman in 2027](/posts/births-per-woman).

## How we made this

We used the UN World Population Prospects 2024: estimates up to 2023 and the medium projection after that, as published
by Our World in Data (downloaded 2 January 2027). Regions are the UN's continental groupings; "Latin America" includes
the Caribbean. Projections depend on assumptions about births, deaths and migration and become less certain further
ahead. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/world-population-by-region/`.

The changes over time, counts and extra rankings are our own calculations from the same data, for countries with at least one million people in 2024. They are worked out by `data/insights/people_health.py` and saved in `data/world-population-by-region/insights.json`.
