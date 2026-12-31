---
title: "Ranked: The Richest Countries by Income per Person (2026)"
date: "2026-12-20"
summary: "Ireland tops 2026's ranking of GDP per person at $127,837, 8 times the world average of $15,889. Here are the 30 richest countries."
tags: ["money", "countries"]
region: "global"
kind: "current"
dataYear: 2026
checked: "2026-12-31"
sources: ["https://www.imf.org/external/datamapper/NGDPDPC@WEO", "https://www.imf.org/external/datamapper/LP@WEO"]
related: ["richest-countries-ppp-2026", "biggest-economies-2026", "income-per-person-growth-since-2000", "income-inequality-gini-by-country"]
faq:
  - q: "What is the richest country in the world per person?"
    a: "Ireland has the highest GDP per person in 2026, at $127,837, among countries with at least 1 million people. Switzerland ($124,478) and Norway ($115,188) follow."
  - q: "What is the poorest country in the world per person?"
    a: "Burundi has the lowest GDP per person in 2026, at $510, among countries with at least 1 million people. Yemen ($567) and Malawi ($740) are next."
  - q: "What is the world average GDP per person?"
    a: "The world average GDP per person is $15,889 in 2026, according to IMF estimates."
---

Ireland has the highest GDP per person in 2026 at $127,837, just ahead of Switzerland ($124,478) and
Norway ($115,188). The world average is $15,889, and 96 of the
153 countries we compared sit below it.

```chart
type: bar
title: "GDP per person, 2026"
subtitle: "US dollars at current prices, countries with 1 million+ people, IMF estimates"
prefix: "$"
source: "IMF, World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/NGDPDPC@WEO"
data:
  - ["Ireland", 127837]
  - ["Switzerland", 124478]
  - ["Norway", 115188]
  - ["Singapore", 109117]
  - ["United States", 95212]
  - ["Denmark", 82714]
  - ["Netherlands", 78535]
  - ["Australia", 75172]
  - ["Israel", 72441]
  - ["Sweden", 69244]
  - ["Austria", 67020]
  - ["Germany", 65699]
  - ["Belgium", 64774]
  - ["Qatar", 63634]
  - ["United Kingdom", 61108]
  - ["Hong Kong", 60322]
  - ["Finland", 60156]
  - ["Canada", 60105]
  - ["United Arab Emirates", 57109]
  - ["France", 51448]
  - ["New Zealand", 51043]
  - ["Italy", 45886]
  - ["Taiwan", 43951]
  - ["South Korea", 43512]
  - ["Puerto Rico", 41851]
  - ["Spain", 41756]
  - ["Slovenia", 41631]
  - ["Czechia", 39614]
  - ["Guyana", 38572]
  - ["Estonia", 37310]
```

- 21 countries pass $50,000 per person. The United States is 5th at $95,212.
- Number 30 on the list, Estonia, has $37,310 per person.
- At the other end, Burundi has $510 per person: the gap between the top and the bottom is about
  250 times.
- Small, open economies lead. Ireland's figure is lifted by the profits of the global firms based there, which is why
  economists often prefer other measures of how well off its people are.

```chart
type: bar
title: "The 10 lowest GDP per person, 2026"
subtitle: "US dollars at current prices, countries with 1 million+ people"
prefix: "$"
sort: asc
source: "IMF, World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/NGDPDPC@WEO"
data:
  - ["Central African Republic", 891]
  - ["Somalia", 850]
  - ["Niger", 774]
  - ["Malawi", 740]
  - ["Mozambique", 673]
  - ["Madagascar", 649]
  - ["South Sudan", 642]
  - ["Sudan", 597]
  - ["Yemen", 567]
  - ["Burundi", 510]
```

## Most people live far below the average

A world average of $15,889 sounds like a middle point, but it isn't. Only 22% of people live in a country at or above it. A few rich
countries pull the figure up, and most of the world sits underneath.

```chart
type: bar
title: "How many people live in a country this rich?"
subtitle: "Share of people living in countries above each level of GDP per person, 2026, %"
suffix: "%"
decimals: 1
sort: none
highlight: []
source: "IMF, World Economic Outlook; Dotwisee calculation"
sourceUrl: "https://www.imf.org/external/datamapper/NGDPDPC@WEO"
data:
  - ["$50,000 or more", 9.5]
  - ["$20,000 or more", 16.7]
  - ["$10,000 or more", 43.7]
  - ["$5,000 or more", 53.9]
  - ["$2,000 or more", 83.6]
  - ["$1,000 or more", 96.7]
```

Fewer than one person in ten lives in a country with $50,000 or more per person. The biggest step comes between $20,000 and
$10,000, where the share goes from 16.7% to 43.7%. That jump is mostly China, at $15,371.

## The list looked very different in 2000

In 2000, Japan had the highest GDP per person of all the countries we compared. It is now 33rd. Measured in dollars, its figure is even 12% lower
than in 2016, because the yen has lost so much value.

Others have climbed. Guyana went from 65th to 29th after it began pumping oil, and its GDP per person is more than six times what it was
in 2016. China rose 40 places to 58th. Moldova, Mongolia and Armenia each climbed more than 40.

Conflict, sanctions and falling currencies sit behind several of the biggest drops. Iran fell from 39th to 109th, Venezuela from 44th to 100th and
Libya from 37th to 83rd.

## Three reasons to be careful with this ranking

- **Output isn't income.** The profits of a foreign company count in the country where they are booked. Ireland is the clearest case, and
  small financial centres have the same problem.
- **Oil changes everything.** Norway, Qatar and Guyana owe much of their place to oil and gas, and their rank moves with
  its price.
- **Dollars don't buy the same everywhere.** Switzerland is second here but fourth once local prices are counted. Our chart of
  [the richest countries by purchasing power](/posts/richest-countries-ppp-2026) shows that version.

## How we made this

GDP per person is the IMF's GDP per capita in current US dollars (`NGDPDPC`) from the World Economic Outlook,
downloaded from the IMF DataMapper API on 20 December 2026. We kept countries with at least 1 million people in 2026
(IMF population, `LP`) so that tiny states do not crowd the list, which left 153 countries. The 2026 values
are IMF estimates. GDP per person measures output, not household income, and it does not adjust for prices; see our
purchasing-power version for that. "World" is the IMF's world figure.

The code is in `data/richest-countries-gdp-per-person-2026/` in our repository. Data: © International Monetary Fund, used with attribution under the IMF's copyright and usage terms.

Population shares use the IMF's population figures for the same 153 countries. Ranks for 2000 cover the 149 of them with a figure for that year. The code is in `data/insights/economy_imf.py`.
