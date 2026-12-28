---
title: "The Richest Countries Once Prices Are Counted (PPP, 2026)"
date: "2026-12-20"
summary: "Adjusted for local prices, Singapore leads 2026 at $176,927 per person, 6.4 times the world average of $27,838. See the top 30."
tags: ["money", "countries"]
region: "global"
kind: "current"
dataYear: 2026
sources: ["https://www.imf.org/external/datamapper/PPPPC@WEO", "https://www.imf.org/external/datamapper/NGDPDPC@WEO"]
related: ["richest-countries-gdp-per-person-2026", "world-economic-map-1980-2026", "human-development-index-2025", "labor-productivity-per-hour-1950-2023"]
faq:
  - q: "Which country is the richest after adjusting for prices?"
    a: "Singapore is the richest country after adjusting for prices, at $176,927 per person in 2026. Ireland ($149,642) and Norway ($116,169) follow."
  - q: "What does PPP mean?"
    a: "PPP stands for purchasing power parity. It adjusts incomes for how much things cost in each country, so the same amount buys the same goods everywhere."
---

Once you account for how much things cost in each country, Singapore is the richest country in 2026 with $176,927
of output per person. Ireland ($149,642) and Norway ($116,169) follow, against a world
average of $27,838.

```chart
type: bar
title: "GDP per person at purchasing power parity, 2026"
subtitle: "International dollars, countries with 1 million+ people, IMF estimates"
prefix: "$"
source: "IMF, World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/PPPPC@WEO"
data:
  - ["Singapore", 176927]
  - ["Ireland", 149642]
  - ["Norway", 116169]
  - ["Switzerland", 106944]
  - ["Qatar", 103804]
  - ["Taiwan", 103743]
  - ["Guyana", 98912]
  - ["United States", 95212]
  - ["Denmark", 92876]
  - ["Netherlands", 88202]
  - ["Hong Kong", 85843]
  - ["United Arab Emirates", 83704]
  - ["Belgium", 78906]
  - ["Austria", 78828]
  - ["Germany", 78664]
  - ["Sweden", 78476]
  - ["Australia", 75039]
  - ["Saudi Arabia", 74295]
  - ["Canada", 70374]
  - ["Finland", 70254]
  - ["South Korea", 70251]
  - ["France", 68852]
  - ["United Kingdom", 68476]
  - ["Italy", 66221]
  - ["Czechia", 64071]
  - ["Bahrain", 63736]
  - ["Slovenia", 62255]
  - ["Lithuania", 61229]
  - ["Spain", 60106]
  - ["Israel", 60100]
```

- The United States is 8th on this measure at $95,212, compared with 5th when incomes are
  compared in plain dollars.
- Prices matter most in poorer and cheaper places. Among the top 30, Guyana's figure is
  2.6 times its dollar income, while Israel, an expensive
  country, gets 0.8 times.
- China, with $31,786 per person, ranks 62nd of 153 countries.
- The lowest figure is Burundi's $1,036.

## How we made this

We used the IMF's GDP per capita in current international dollars at purchasing power parity (`PPPPC`) from the World
Economic Outlook, downloaded from the IMF DataMapper API on 20 December 2026, and compared it with GDP per capita in
current US dollars (`NGDPDPC`). An international dollar buys the same amount of goods and services in every country
as a US dollar buys in the United States, which is why the US figure is the same in both measures. We kept countries
with at least 1 million people (IMF `LP`), 153 in all. The 2026 values are IMF estimates.

The code is in `data/richest-countries-ppp-2026/` in our repository. Data: © International Monetary Fund, used with attribution under the IMF's copyright and usage terms.
