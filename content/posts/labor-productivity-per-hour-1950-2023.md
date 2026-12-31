---
title: "The Most Productive Workers: Output per Hour Worked, 1950 to 2023"
date: "2026-12-20"
summary: "An hour of work produced $83.5 of output in the United States in 2023, the most of the 30 most populous countries. In DR Congo it produced $1.8."
tags: ["careers", "money"]
region: "global"
kind: "history"
dataYear: 2023
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/labor-productivity-per-hour-pennworldtable", "https://www.rug.nl/ggdc/productivity/pwt/"]
related: ["hours-worked-per-year-1950-2023", "richest-countries-ppp-2026", "university-degree-share-1970-2020", "unemployment-rate-by-country-2026"]
faq:
  - q: "Which country has the most productive workers?"
    a: "Ireland has the highest output per hour worked, at $158.2 in 2023, though multinational profits inflate its figure. Norway is second at $130.1."
  - q: "How much does an hour of work produce?"
    a: "An hour of work produces about $17.7 in the middle of the 30 most populous countries. It ranges from $1.8 in the Democratic Republic of Congo to $83.5 in the United States."
---
An hour of work in the United States produced $83.5 of goods and services in 2023, adjusted for prices, the
most among the 30 most populous countries. Germany ($82.5) and France ($77.7) are close
behind, while in Democratic Republic of Congo an hour of work produced $1.8.

```chart
type: bar
title: "Output per hour worked, 2023"
subtitle: "GDP per hour, international dollars at 2021 prices, the 30 most populous countries"
prefix: "$"
decimals: 1
highlight: []
source: "Penn World Table via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/labor-productivity-per-hour-pennworldtable"
data:
  - ["United States", 83.5]
  - ["Germany", 82.5]
  - ["France", 77.7]
  - ["United Kingdom", 68.0]
  - ["Italy", 67.2]
  - ["Turkey", 56.5]
  - ["South Korea", 53.6]
  - ["Japan", 49.0]
  - ["Russia", 36.6]
  - ["Egypt", 28.8]
  - ["Mexico", 26.8]
  - ["Iran", 22.0]
  - ["Brazil", 20.0]
  - ["South Africa", 19.4]
  - ["Thailand", 19.0]
  - ["China", 17.7]
  - ["Colombia", 16.2]
  - ["Indonesia", 14.3]
  - ["Philippines", 11.7]
  - ["Vietnam", 11.0]
  - ["Myanmar", 8.7]
  - ["Pakistan", 8.4]
  - ["India", 8.1]
  - ["Kenya", 7.8]
  - ["Bangladesh", 7.7]
  - ["Nigeria", 6.2]
  - ["Sudan", 4.7]
  - ["Ethiopia", 4.5]
  - ["Tanzania", 4.3]
  - ["Democratic Republic of Congo", 1.8]
```

```chart
type: line
title: "Output per hour worked, 1950–2023"
subtitle: "GDP per hour, international dollars at 2021 prices"
prefix: "$"
decimals: 1
source: "Penn World Table via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/labor-productivity-per-hour-pennworldtable"
x: [1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2023]
series:
  - name: "United States"
    values: [21.6, 24.8, 27.9, 32.7, 36.0, 40.0, 42.2, 45.4, 48.2, 52.0, 59.1, 66.8, 72.9, 75.0, 81.1, 83.5]
  - name: "Germany"
    values: [5.4, 8.2, 11.2, 14.3, 18.5, 23.8, 28.5, 28.9, 39.5, 50.7, 58.1, 67.5, 71.0, 74.1, 82.0, 82.5]
  - name: "Japan"
    values: [3.5, 4.5, 5.6, 8.0, 12.5, 16.6, 21.6, 21.4, 31.7, 40.2, 45.0, 49.4, 51.4, 51.1, 48.2, 49.0]
  - name: "South Korea"
    values: [null, 1.8, 1.8, 2.0, 2.8, 5.2, 5.9, 8.0, 13.9, 21.4, 25.2, 33.5, 39.9, 41.8, 52.0, 53.6]
  - name: "Brazil"
    values: [2.7, 3.1, 3.6, 4.6, 5.7, 7.2, 7.5, 7.6, 7.8, 12.2, 12.5, 12.3, 18.4, 18.4, 21.8, 20.0]
  - name: "Mexico"
    values: [11.6, 14.6, 18.2, 22.4, 26.5, 27.9, 31.9, 28.3, 24.1, 24.8, 26.1, 27.4, 29.0, 30.9, 29.4, 26.8]
```

- German output per hour rose from $5.4 in 1950 to $82.5, and Japan's from $3.5 to $49.0.
- Of all countries, Ireland ($158.2) and Norway ($130.1) rank highest; Ireland's figure is inflated by the profits of multinational companies booked there.
- The middle of these 30 countries produces about $17.7 an hour.
- The most productive country of the 30 produces 46.4 times as much per hour as the least productive.

## How we made this

We used labour productivity (GDP divided by total hours worked) from the Penn World Table, as published by Our World in
Data (downloaded 20 December 2026). Values are in international dollars at 2021 prices, which adjust for inflation and
for differences in prices between countries. 2023 is the latest year in the Penn World Table. We picked the 30 countries
with the largest populations in 2023. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/labor-productivity-per-hour-1950-2023/`.
