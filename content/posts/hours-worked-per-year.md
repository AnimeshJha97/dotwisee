---
title: "Hours Worked per Year by Country (2027 Update)"
date: "2026-12-20"
updated: "2027-01-02"
summary: "Workers in Sudan put in 2,658 hours a year in 2023, the most of the 30 most populous countries. Germans worked 1,335, down from 2,427 in 1950."
scene: "hours"
poster: "Who Works the Longest Hours?"
tags: ["careers", "people"]
region: "global"
kind: "history"
dataYear: 2023
checked: "2027-01-02"
sources: ["https://ourworldindata.org/grapher/annual-working-hours-per-worker", "https://ourworldindata.org/grapher/labor-productivity-per-hour-pennworldtable", "https://www.rug.nl/ggdc/productivity/pwt/"]
related: ["labor-productivity-per-hour", "unemployment-rate-by-country", "happiest-countries", "women-in-the-workforce"]
faq:
  - q: "Which country works the longest hours?"
    a: "Sudan works the longest hours of the 30 most populous countries, at 2,658 hours per worker in 2023. Pakistan and Colombia follow at 2,471."
  - q: "Which country works the fewest hours?"
    a: "Germany works the fewest hours of all countries with data, at 1,335 per worker in 2023. Denmark is next at 1,380."
---
The average worker in Sudan put in 2,658 hours in 2023, the most among the 30 most populous
countries, followed by Pakistan and Colombia (2,471). At the other end, workers in
Germany averaged 1,335 hours, about half as many.

```chart
type: bar
title: "Hours worked per worker, 2023"
subtitle: "Average hours per year, the 30 most populous countries"
suffix: " hrs"
highlight: []
source: "Penn World Table via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/annual-working-hours-per-worker"
data:
  - ["Sudan", 2658]
  - ["Pakistan", 2471]
  - ["Colombia", 2471]
  - ["India", 2383]
  - ["Bangladesh", 2383]
  - ["Egypt", 2369]
  - ["China", 2328]
  - ["Iran", 2246]
  - ["Myanmar", 2197]
  - ["South Africa", 2181]
  - ["Thailand", 2177]
  - ["Vietnam", 2160]
  - ["Tanzania", 2129]
  - ["Philippines", 2096]
  - ["Russia", 2087]
  - ["Nigeria", 2062]
  - ["Kenya", 2035]
  - ["Brazil", 1994]
  - ["Indonesia", 1958]
  - ["South Korea", 1910]
  - ["Democratic Republic of Congo", 1841]
  - ["United States", 1789]
  - ["Turkey", 1747]
  - ["Italy", 1701]
  - ["Japan", 1654]
  - ["Mexico", 1629]
  - ["Ethiopia", 1599]
  - ["United Kingdom", 1523]
  - ["France", 1487]
  - ["Germany", 1335]
```

```chart
type: line
title: "Hours worked per worker, 1950–2023"
subtitle: "Average hours per year"
source: "Penn World Table via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/annual-working-hours-per-worker"
x: [1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2023]
series:
  - name: "United States"
    values: [2022, 2038, 1968, 1992, 1931, 1851, 1840, 1841, 1836, 1860, 1888, 1829, 1773, 1809, 1778, 1789]
  - name: "Germany"
    values: [2427, 2301, 2181, 2084, 1972, 1812, 1756, 1676, 1583, 1529, 1465, 1432, 1425, 1402, 1314, 1335]
  - name: "Japan"
    values: [2076, 2080, 2222, 2183, 2185, 2076, 2121, 2097, 2049, 1899, 1847, 1819, 1773, 1752, 1646, 1654]
  - name: "South Korea"
    values: [null, 2557, 2749, 2901, 2919, 2890, 2861, 2879, 2674, 2645, 2509, 2348, 2153, 2077, 1904, 1910]
  - name: "Brazil"
    values: [2364, 2416, 2470, 2476, 2483, 2389, 2298, 2262, 2175, 2149, 2136, 2078, 2051, 2005, 1836, 1994]
  - name: "Mexico"
    values: [1817, 1815, 1814, 1778, 1743, 1736, 1730, 1734, 1803, 1649, 1713, 1661, 1633, 1637, 1587, 1629]
```

- Working hours have fallen in rich countries since 1950: Germany from 2,427 to 1,335, Japan from 2,076 to 1,654, and the United States from 2,022 to 1,789.
- The middle of these 30 countries works about 2,062 hours a year, roughly 40 hours a week for 50 weeks.
- Of all countries with data, Germany (1,335) and Denmark (1,380) work the fewest hours.
- Countries that work fewer hours usually produce more per hour (see our chart of output per hour worked).

## Do longer hours make a country richer?

Mostly the reverse. We split the 129 countries with data into three equal groups by how much an hour of work
produces, then took the middle country's working year in each group.

```chart
type: bar
title: "The more an hour produces, the shorter the working year"
subtitle: "Median hours per worker in 2023, countries grouped by output per hour"
suffix: " hrs"
sort: none
highlight: []
source: "Dotwisee analysis of Penn World Table data"
sourceUrl: "https://ourworldindata.org/grapher/labor-productivity-per-hour-pennworldtable"
data:
  - ["Lowest output per hour", 2128]
  - ["Middle group", 2045]
  - ["Highest output per hour", 1654]
```

In the lowest group, an hour of work typically produces about $7 of goods and services. In the highest it produces about $61. Workers in the
first group put in 474 more hours a year, which is close to 12 extra 40-hour weeks.

Sudan and Germany show how wide the gap can be. A worker in Sudan puts in about twice the hours of a worker in Germany, but
produces roughly $12,400 a year against $110,200.

The pattern has clear exceptions. Mexico's working year (1,629 hours) is close to Japan's (1,654), but an hour of work
there produces about half as much. And the United States and Germany produce nearly the same per hour ($83.5 and $82.5), yet
Americans work 454 more hours. That gap in time, more than any gap in efficiency, is why output per worker is higher in the United States.

## Where is the working year shrinking?

Almost everywhere. Of 67 countries with figures for both 2000 and 2023, 60 now work fewer hours. South Korea
has had the largest drop by far.

```chart
type: bar
title: "The biggest falls in working hours since 2000"
subtitle: "Fewer hours per worker per year, 2000 to 2023"
suffix: " hrs"
highlight: []
source: "Penn World Table via Our World in Data; Dotwisee calculation"
sourceUrl: "https://ourworldindata.org/grapher/annual-working-hours-per-worker"
data:
  - ["South Korea", 599]
  - ["Thailand", 407]
  - ["Myanmar", 368]
  - ["Chile", 313]
  - ["Vietnam", 310]
  - ["Singapore", 290]
  - ["Estonia", 278]
  - ["Malta", 266]
  - ["Hungary", 265]
  - ["Iceland", 262]
```

South Koreans worked 2,509 hours in 2000 and 1,910 in 2023. The difference, 599 hours, is about 15 weeks of 40 hours. Even so, they still
work more than people in the United States or Japan.

The seven countries where hours didn't fall are Cambodia, Colombia, Bangladesh, Croatia, Peru, Bulgaria and Belgium. Cambodia's rise was the
largest, at 175 hours.

## What the number hides

- **Part-time work pulls the average down.** The figure is hours divided by everyone who has a job. A country where many
  people work part-time looks as if everyone works short days, even when full-time staff don't.
- **It leaves out unpaid work.** Cooking, cleaning and caring for children or parents aren't counted anywhere in this data.
- **Spread over a full year, the weeks look short.** Germany's 1,335 hours come to about 26 a week across all 52 weeks, including
  holidays and sick days. Colombia's 2,471 come to about 48.
- **Some figures are firmer than others.** Hours are harder to measure where many people work informally or on
  family farms, so treat small gaps between lower-income countries with caution.

## How we made this

We used average annual hours worked per worker from the Penn World Table, extended with earlier historical estimates, as
published by Our World in Data (downloaded 20 December 2026). The figure divides all hours worked in the economy by the
number of workers, so part-time work and holidays pull it down. 2023 is the latest year in the data. We picked the 30
countries with the largest populations in 2023. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/hours-worked-per-year/`.

The comparison with output per hour is our own calculation. Output per hour is GDP per hour worked in
international dollars at 2021 prices, also from the Penn World Table via Our World in Data (downloaded 31 December 2026).
Each of the three groups has 43 countries. Output per worker is hours multiplied by output per hour. The code is in
`data/hours-worked-per-year/insights.py`.
