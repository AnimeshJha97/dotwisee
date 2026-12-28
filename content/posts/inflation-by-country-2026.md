---
title: "Where Prices Are Rising Fastest: Inflation by Country (2026)"
date: "2026-12-20"
summary: "World inflation is 4.7% in 2026, down from 8.7% in 2022. Among big economies, Argentina (32.5%) and Turkey (31.2%) top the list."
tags: ["money", "countries"]
region: "global"
kind: "current"
dataYear: 2026
sources: ["https://www.imf.org/external/datamapper/PCPIPCH@WEO"]
related: ["world-food-prices-1990-2026", "gold-price-1976-2026", "fastest-growing-economies-2026", "government-debt-by-country-2026"]
faq:
  - q: "Which country has the highest inflation in 2026?"
    a: "Venezuela has the highest inflation in 2026, at 467.9%, followed by Iran at 78.6%. Among the 30 biggest economies, Argentina is highest at 32.5%."
  - q: "What is the world inflation rate in 2026?"
    a: "World inflation is 4.7% in 2026, according to the IMF, down from 8.7% in 2022."
  - q: "Which big economy has the lowest inflation?"
    a: "Switzerland has the lowest inflation of the 30 biggest economies in 2026, at 0.7%."
---

Consumer prices around the world are rising 4.7% in 2026, the IMF estimates, about half the 8.7% of
2022. Among the 30 biggest economies, Argentina (32.5%) and Turkey (31.2%) still have the
fastest inflation, while Switzerland has the slowest at 0.7%.

```chart
type: bar
title: "Inflation in the 30 biggest economies, 2026"
subtitle: "Average consumer prices, % change from 2025, IMF estimates"
suffix: "%"
decimals: 1
source: "IMF, World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/PCPIPCH@WEO"
data:
  - ["Argentina", 32.5]
  - ["Turkey", 31.2]
  - ["Russia", 6.1]
  - ["India", 5.0]
  - ["United Arab Emirates", 4.5]
  - ["Brazil", 4.4]
  - ["Australia", 3.9]
  - ["Mexico", 3.8]
  - ["Belgium", 3.8]
  - ["Spain", 3.7]
  - ["United States", 3.6]
  - ["Ireland", 3.4]
  - ["United Kingdom", 3.3]
  - ["Italy", 3.3]
  - ["Indonesia", 3.3]
  - ["Poland", 3.2]
  - ["Norway", 3.2]
  - ["Netherlands", 2.9]
  - ["Canada", 2.8]
  - ["Germany", 2.7]
  - ["South Korea", 2.7]
  - ["France", 2.4]
  - ["Singapore", 2.3]
  - ["Japan", 2.0]
  - ["Taiwan", 2.0]
  - ["Saudi Arabia", 1.9]
  - ["Israel", 1.8]
  - ["Sweden", 1.1]
  - ["China", 1.0]
  - ["Switzerland", 0.7]
```

- Prices in rich economies are rising 3.1% on average, against 5.7% in emerging and developing economies.
- 8 of the 30 biggest economies have inflation between 2% and 3%, close to the 2% many central banks aim
  for.
- Across 153 countries with at least 1 million people, 21 have inflation of 10% or more, and
  3 have falling prices.
- The highest rate anywhere is Venezuela's 467.9%.

```chart
type: bar
title: "The 10 highest inflation rates, 2026"
subtitle: "% change in average consumer prices, countries with 1 million+ people"
suffix: "%"
decimals: 1
source: "IMF, World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/PCPIPCH@WEO"
data:
  - ["Venezuela", 467.9]
  - ["Iran", 78.6]
  - ["Sudan", 41.3]
  - ["Argentina", 32.5]
  - ["Turkey", 31.2]
  - ["South Sudan", 27.6]
  - ["Malawi", 21.9]
  - ["Haiti", 21.5]
  - ["Myanmar", 20.0]
  - ["Nigeria", 15.6]
```

```chart
type: line
title: "Inflation, 2000–2026"
subtitle: "Average consumer prices, % change on the previous year"
suffix: "%"
decimals: 1
source: "IMF, World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/PCPIPCH@WEO"
x: [2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]
series:
  - name: "Advanced economies"
    values: [2.3, 2.2, 1.6, 1.9, 2.0, 2.3, 2.4, 2.2, 3.5, 0.2, 1.6, 2.7, 2.0, 1.4, 1.3, 0.3, 0.7, 1.7, 2.0, 1.4, 0.7, 3.1, 7.3, 4.6, 2.6, 2.5, 3.1]
  - name: "Emerging and developing economies"
    values: [9.1, 8.4, 6.9, 6.7, 6.1, 6.1, 5.8, 6.5, 9.3, 5.2, 5.7, 7.1, 5.9, 5.5, 4.7, 4.8, 4.4, 4.5, 4.9, 5.2, 5.3, 5.9, 9.6, 8.2, 8.0, 5.2, 5.7]
  - name: "World"
    values: [5.0, 4.7, 3.7, 3.9, 3.8, 4.0, 3.9, 4.2, 6.2, 2.7, 3.6, 4.9, 4.0, 3.6, 3.2, 2.7, 2.7, 3.3, 3.6, 3.6, 3.3, 4.7, 8.7, 6.7, 5.8, 4.1, 4.7]
```

## How we made this

Inflation is the IMF's annual change in average consumer prices (`PCPIPCH`) from the World Economic Outlook,
downloaded from the IMF DataMapper API on 20 December 2026. The 2026 values are IMF estimates. The first chart shows the
30 largest economies by 2026 GDP in US dollars (`NGDPD`) that have an inflation figure; the second ranks all countries
with at least 1 million people (IMF `LP`). Group figures (world, advanced, emerging) are the IMF's own aggregates.

The code is in `data/inflation-by-country-2026/` in our repository. Data: © International Monetary Fund, used with attribution under the IMF's copyright and usage terms.
