---
title: "Ranked: The World's 30 Biggest Economies in 2026"
date: "2026-12-20"
summary: "The world economy is worth $128.0 trillion in 2026. The United States ($32.64T) and China ($21.55T) make up 42.3% of it."
tags: ["money", "countries"]
region: "global"
kind: "current"
dataYear: 2026
sources: ["https://www.imf.org/external/datamapper/NGDPD@WEO"]
related: ["biggest-economies-2031", "richest-countries-gdp-per-person-2026", "fastest-growing-economies-2026", "world-economic-map-1980-2026"]
faq:
  - q: "What is the largest economy in the world in 2026?"
    a: "The United States has the largest economy in 2026, at $32.64 trillion, which is 25.5% of world GDP. China is second at $21.55 trillion."
  - q: "How many countries have a trillion-dollar economy?"
    a: "22 countries have economies worth more than $1 trillion in 2026, according to IMF estimates."
  - q: "What is the total GDP of the world in 2026?"
    a: "The IMF estimates world GDP at about $128.0 trillion in 2026. The 10 biggest economies produce 66% of it."
---

The world's economy will produce about $128.0 trillion of goods and services in 2026, IMF estimates show.
The United States is the biggest at $32.64 trillion, followed by China at $21.55 trillion; together they
make up 42.3% of the world total.

```chart
type: bar
title: "The 30 biggest economies, 2026"
subtitle: "GDP in trillions of US dollars at current prices, IMF estimates"
prefix: "$"
suffix: "T"
decimals: 2
source: "IMF, World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/NGDPD@WEO"
data:
  - ["United States", 32.64]
  - ["China", 21.55]
  - ["Germany", 5.47]
  - ["Japan", 4.34]
  - ["United Kingdom", 4.27]
  - ["India", 4.06]
  - ["France", 3.55]
  - ["Russia", 2.86]
  - ["Italy", 2.7]
  - ["Brazil", 2.65]
  - ["Canada", 2.49]
  - ["South Korea", 2.25]
  - ["Mexico", 2.18]
  - ["Australia", 2.11]
  - ["Spain", 2.09]
  - ["Turkey", 1.82]
  - ["Indonesia", 1.48]
  - ["Netherlands", 1.42]
  - ["Saudi Arabia", 1.34]
  - ["Switzerland", 1.14]
  - ["Poland", 1.13]
  - ["Taiwan", 1.02]
  - ["Belgium", 0.77]
  - ["Argentina", 0.77]
  - ["Israel", 0.75]
  - ["Sweden", 0.75]
  - ["Ireland", 0.71]
  - ["Singapore", 0.67]
  - ["United Arab Emirates", 0.66]
  - ["Norway", 0.65]
```

- The United States alone makes 25.5% of world GDP.
- After the top two there is a big gap: Germany, in third place, is worth $5.47 trillion, about a
  quarter of China.
- The 10 biggest economies produce 66% of the world's output, and the top 30 produce 86%.
- 22 countries now have economies worth more than $1 trillion. Number 30, Norway, is worth
  $0.65 trillion.

```chart
type: line
title: "Share of world GDP, 2000–2026"
subtitle: "% of world GDP in US dollars at current prices"
suffix: "%"
decimals: 1
source: "IMF, World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/NGDPD@WEO"
x: [2000, 2002, 2004, 2006, 2008, 2010, 2012, 2014, 2016, 2018, 2020, 2022, 2024, 2026]
series:
  - name: "United States"
    values: [29.9, 31.1, 27.5, 26.5, 22.8, 22.4, 21.4, 21.9, 24.4, 23.7, 24.8, 25.4, 26.3, 25.5]
  - name: "China"
    values: [3.6, 4.2, 4.5, 5.4, 7.2, 9.2, 11.4, 13.3, 14.8, 16.2, 17.4, 17.9, 16.9, 16.8]
  - name: "Germany"
    values: [5.7, 6.0, 6.4, 5.8, 5.9, 5.2, 4.7, 4.9, 4.6, 4.7, 4.6, 4.1, 4.2, 4.3]
  - name: "Japan"
    values: [14.7, 12.1, 11.1, 8.9, 8.0, 8.7, 8.3, 6.2, 6.6, 5.9, 6.0, 4.3, 3.8, 3.4]
```

## How we made this

We used the IMF's GDP in current US dollars (`NGDPD`, billions of dollars) from the World Economic Outlook,
downloaded from the IMF DataMapper API on 20 December 2026. We ranked every country (not regional groups) by its 2026
value and kept the 30 largest. Because 2026 is not over, the 2026 figures are IMF estimates. Dollar GDP moves with
exchange rates, so a country can rise or fall in the ranking when its currency does. Shares are each country's GDP
divided by the IMF's world total, rounded to one decimal place.

The code is in `data/biggest-economies-2026/` in our repository. Data: © International Monetary Fund, used with attribution under the IMF's copyright and usage terms.
