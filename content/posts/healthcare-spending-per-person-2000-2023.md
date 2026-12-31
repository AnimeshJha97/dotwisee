---
title: "Healthcare Spending per Person, by Country, 2000 to 2023"
date: "2026-12-20"
summary: "The world spent $1,891 per person on healthcare in 2023, adjusted for prices. The United States spent $13,473, 481 times Sudan's $28."
tags: ["money", "people"]
region: "global"
kind: "history"
dataYear: 2023
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/annual-healthcare-expenditure-per-capita", "https://apps.who.int/nha/database"]
related: ["life-expectancy-1950-2023", "child-mortality-1950-2024", "childhood-vaccination-rates-2025", "human-development-index-2025"]
faq:
  - q: "Which country spends the most on healthcare per person?"
    a: "The United States spends the most on healthcare per person, at $13,473 in 2023, adjusted for prices. Switzerland ($10,602) and Monaco ($9,797) follow."
  - q: "How much does the world spend on healthcare per person?"
    a: "The world spent an average of $1,891 per person on healthcare in 2023, up from $593 in 2000."
---
Countries spent an average of $1,891 per person on healthcare in 2023, adjusted for differences in prices,
up from $593 in 2000. Among the 30 most populous countries, the United States spent the most at
$13,473 per person, followed by Germany ($8,306) and France ($6,719).

```chart
type: bar
title: "Healthcare spending per person, 2023"
subtitle: "International dollars (adjusted for price differences), the 30 most populous countries"
prefix: "$"
highlight: []
source: "WHO Global Health Expenditure Database via World Bank and Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/annual-healthcare-expenditure-per-capita"
data:
  - ["United States", 13473]
  - ["Germany", 8306]
  - ["France", 6719]
  - ["United Kingdom", 6365]
  - ["Japan", 5365]
  - ["Italy", 4866]
  - ["South Korea", 4798]
  - ["Russia", 3204]
  - ["Brazil", 2070]
  - ["Turkey", 1769]
  - ["Colombia", 1709]
  - ["China", 1487]
  - ["Mexico", 1368]
  - ["South Africa", 1354]
  - ["Thailand", 1067]
  - ["Iran", 1064]
  - ["Egypt", 905]
  - ["Vietnam", 690]
  - ["Philippines", 560]
  - ["Indonesia", 417]
  - ["India", 346]
  - ["Myanmar", 283]
  - ["Kenya", 274]
  - ["Nigeria", 260]
  - ["Bangladesh", 199]
  - ["Pakistan", 152]
  - ["Tanzania", 119]
  - ["Ethiopia", 86]
  - ["Democratic Republic of Congo", 58]
  - ["Sudan", 28]
```

```chart
type: line
title: "Healthcare spending per person worldwide, 2000–2023"
subtitle: "International dollars, not adjusted for inflation"
prefix: "$"
source: "WHO Global Health Expenditure Database via World Bank and Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/annual-healthcare-expenditure-per-capita"
x: [2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023]
series:
  - name: "World"
    values: [593, 633, 671, 711, 749, 792, 848, 896, 945, 1002, 1025, 1069, 1112, 1157, 1199, 1241, 1282, 1320, 1372, 1444, 1566, 1683, 1803, 1891]
```

- Only 9 of these 30 countries spend more than the world average, which the richest countries pull up.
- Sudan ($28) and Democratic Republic of Congo ($58) spend the least of all countries with data, along with Somalia.
- After the United States, the biggest spenders anywhere are Switzerland ($10,602) and Monaco ($9,797).
- Spending includes government, insurance and money people pay out of their own pocket.

## How we made this

We used current health expenditure per person from the WHO Global Health Expenditure Database, as published by the
World Bank and Our World in Data (downloaded 20 December 2026). Values are in current international dollars, which adjust
for differences in prices between countries but not for inflation over time. 2023 is the latest year with data for most
countries. We picked the 30 countries with the largest populations in 2023. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/healthcare-spending-per-person-2000-2023/`.
