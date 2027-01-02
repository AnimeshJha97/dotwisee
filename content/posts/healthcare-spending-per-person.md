---
title: "Healthcare Spending per Person by Country (2027 Update)"
date: "2026-12-20"
updated: "2027-01-02"
summary: "The world spent $1,891 per person on healthcare in 2023, adjusted for prices. The United States spent $13,473, 481 times Sudan's $28."
scene: "hospital"
poster: "Who Spends Most on Health?"
tags: ["money", "people"]
region: "global"
kind: "history"
dataYear: 2023
checked: "2027-01-02"
sources: ["https://ourworldindata.org/grapher/annual-healthcare-expenditure-per-capita", "https://apps.who.int/nha/database", "https://ourworldindata.org/grapher/life-expectancy", "https://ourworldindata.org/grapher/total-healthcare-expenditure-gdp", "https://ourworldindata.org/grapher/share-of-out-of-pocket-expenditure-on-healthcare"]
related: ["life-expectancy", "child-mortality", "childhood-vaccination-rates", "human-development-index"]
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

## Does spending more buy a longer life?

```chart
type: bar
title: "Life expectancy in fifteen countries"
subtitle: "Years a newborn would be expected to live, 2023"
decimals: 1
highlight: []
source: "UN World Population Prospects, via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/life-expectancy"
data:
  - ["Japan", 84.7]
  - ["South Korea", 84.3]
  - ["Switzerland", 84.0]
  - ["Australia", 83.9]
  - ["Spain", 83.7]
  - ["Italy", 83.7]
  - ["Singapore", 83.7]
  - ["Norway", 83.3]
  - ["France", 83.3]
  - ["United Arab Emirates", 82.9]
  - ["Germany", 81.4]
  - ["United Kingdom", 81.3]
  - ["Costa Rica", 80.8]
  - ["United States", 79.3]
  - ["China", 78.0]
```

Up to a point, yes. Beyond it, the link gets weak. The United States spent $13,473 per person and had a life expectancy of 79.3
years. Japan spent $5,365 and reached 84.7 years, the longest among the 40 biggest spenders. South Korea spent $4,798 for 84.3
years, and Spain and Italy both reached 83.7 on less than $5,000.

At lower levels the results are just as mixed. Costa Rica spent $1,928 per person, about the world average, and people there
live 80.8 years on average, longer than in the United States. Sri Lanka spent only $507 and reached 77.5.

This does not mean the money is wasted. Life expectancy also depends on diet, smoking, road deaths, violence, income and
many other things that hospitals cannot fix. What the comparison does show is that spending alone tells you little about how
healthy a rich country is.

## Who takes the biggest slice of the economy

```chart
type: bar
title: "Health spending as a share of the economy"
subtitle: "Percentage of GDP, 2023"
suffix: "%"
decimals: 1
highlight: []
source: "WHO, via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/total-healthcare-expenditure-gdp"
data:
  - ["United States", 16.7]
  - ["Afghanistan", 15.0]
  - ["Liberia", 13.0]
  - ["Lesotho", 12.6]
  - ["Germany", 11.7]
  - ["Switzerland", 11.7]
  - ["South Sudan", 11.6]
  - ["France", 11.5]
  - ["Austria", 11.2]
  - ["Canada", 11.2]
  - ["Sweden", 11.2]
  - ["United Kingdom", 11.0]
  - ["Belgium", 10.8]
  - ["Central African Republic", 10.7]
  - ["Japan", 10.7]
```

Dollars per person favour rich countries, so it helps to look at the share of the economy as well. The United States is still
first at 16.7%. But Afghanistan (15.0%), Liberia (13.0%), Lesotho (12.6%) and South Sudan (11.6%) are also near the top. Their
economies are small, and foreign aid pays for much of the health care, so a large share still adds up to very few dollars per
person.

## Who pays: the state or the patient

Total spending also hides who gets the bill. Worldwide, patients paid 17.3% of health spending directly out of their own pockets
in 2023. In Armenia it was 80.5%, in Bangladesh 79.3% and in Nigeria 71.9%. In France it was 9.3%, in South Africa 6.7% and in
Rwanda 4.1%. Where the share is high, one serious illness can use up a family's savings, even if the country's total looks
reasonable.

## One thing to watch in the trend

The figures are adjusted for price differences between countries, but not for inflation. So part of the rise from $593 to
$1,891 is simply that prices went up over 23 years. Comparing countries within one year is safe. Reading the long-run growth as
"more care" is not, at least not one for one. For what the longest-lived countries have in common, see
[life expectancy since 1950](/posts/life-expectancy) and [child mortality](/posts/child-mortality).

## How we made this

We used current health expenditure per person from the WHO Global Health Expenditure Database, as published by the
World Bank and Our World in Data (downloaded 20 December 2026). Values are in current international dollars, which adjust
for differences in prices between countries but not for inflation over time. 2023 is the latest year with data for most
countries. We picked the 30 countries with the largest populations in 2023. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/healthcare-spending-per-person/`.

The changes over time, counts and extra rankings are our own calculations from the same data, for countries with at least one million people in 2024. They are worked out by `data/insights/people_health.py` and saved in `data/healthcare-spending-per-person/insights.json`. Life expectancy is from the UN, and the share of GDP and out-of-pocket payments are from the same WHO database.
