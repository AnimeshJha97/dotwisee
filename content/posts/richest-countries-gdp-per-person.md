---
title: "Ranked: The Richest Countries by Income per Person (2027)"
date: "2026-12-20"
updated: "2027-01-02"
checked: "2027-01-02"
summary: "Ireland tops the 2027 ranking of GDP per person at $133,763, 8 times the world average of $16,627. Here are the 30 richest countries."
scene: "rich"
poster: "The World's Richest Countries"
tags: ["money", "countries"]
region: "global"
kind: "current"
dataYear: 2027
sources: ["https://www.imf.org/external/datamapper/NGDPDPC@WEO", "https://www.imf.org/external/datamapper/LP@WEO"]
related: ["richest-countries-ppp", "biggest-economies", "income-per-person-growth-since-2000", "income-inequality-gini-by-country"]
faq:
  - q: "What is the richest country in the world per person?"
    a: "Ireland has the highest GDP per person in 2027, at $133,763, among countries with at least 1 million people. Switzerland ($126,606) and Singapore ($114,543) follow."
  - q: "What is the poorest country in the world per person?"
    a: "Sudan has the lowest GDP per person in 2027, at $512, among countries with at least 1 million people. Yemen ($535) and Burundi ($551) are next."
  - q: "What is the world average GDP per person?"
    a: "The world average GDP per person is $16,627 in 2027, according to IMF forecasts."
---

Ireland has the highest GDP per person in 2027 at $133,763, just ahead of Switzerland ($126,606) and
Singapore ($114,543), which overtakes Norway. The world average is $16,627, and 95 of the
152 countries we compared sit below it.

```chart
type: bar
title: "GDP per person, 2027"
subtitle: "US dollars at current prices, countries with 1 million+ people, IMF forecasts"
prefix: "$"
source: "IMF, World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/NGDPDPC@WEO"
data:
  - ["Ireland", 133763]
  - ["Switzerland", 126606]
  - ["Singapore", 114543]
  - ["Norway", 113474]
  - ["United States", 100208]
  - ["Denmark", 85536]
  - ["Netherlands", 81245]
  - ["Australia", 78039]
  - ["Qatar", 76453]
  - ["Israel", 76153]
  - ["Sweden", 70894]
  - ["Austria", 69579]
  - ["Germany", 68093]
  - ["Belgium", 66699]
  - ["United Kingdom", 64030]
  - ["Canada", 63354]
  - ["Hong Kong", 62878]
  - ["Finland", 61984]
  - ["United Arab Emirates", 59499]
  - ["New Zealand", 53636]
  - ["France", 52681]
  - ["South Korea", 49277]
  - ["Taiwan", 47414]
  - ["Italy", 47145]
  - ["Cyprus", 46566]
  - ["Puerto Rico", 43808]
  - ["Spain", 43508]
  - ["Slovenia", 43481]
  - ["Czechia", 41514]
  - ["Guyana", 40806]
```

- 21 countries pass $50,000 per person. The United States is 5th at $100,208, its first year above $100,000.
- Number 30 on the list, Guyana, has $40,806 per person.
- At the other end, Sudan has $512 per person: the gap between the top and the bottom is about
  261 times.
- Small, open economies lead. Ireland's figure is lifted by the profits of the global firms based there, which is why
  economists often prefer other measures of how well off its people are.

```chart
type: bar
title: "The 10 lowest GDP per person, 2027"
subtitle: "US dollars at current prices, countries with 1 million+ people"
prefix: "$"
sort: asc
source: "IMF, World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/NGDPDPC@WEO"
data:
  - ["Central African Republic", 919]
  - ["Somalia", 893]
  - ["Niger", 810]
  - ["Malawi", 785]
  - ["Mozambique", 692]
  - ["Madagascar", 684]
  - ["South Sudan", 683]
  - ["Burundi", 551]
  - ["Yemen", 535]
  - ["Sudan", 512]
```

## Most people live far below the average

A world average of $16,627 sounds like a middle point, but it isn't. Only 22% of people live in a country at or above it. A few rich
countries pull the figure up, and most of the world sits underneath.

```chart
type: bar
title: "How many people live in a country this rich?"
subtitle: "Share of people living in countries above each level of GDP per person, 2027, %"
suffix: "%"
decimals: 1
sort: none
highlight: []
source: "IMF, World Economic Outlook; Dotwisee calculation"
sourceUrl: "https://www.imf.org/external/datamapper/NGDPDPC@WEO"
data:
  - ["$50,000 or more", 9.8]
  - ["$20,000 or more", 17.7]
  - ["$10,000 or more", 44.9]
  - ["$5,000 or more", 55.9]
  - ["$2,000 or more", 85.9]
  - ["$1,000 or more", 96.7]
```

Fewer than one person in ten lives in a country with $50,000 or more per person. The biggest step comes between $20,000 and
$10,000, where the share goes from 17.7% to 44.9%. That jump is mostly China, at $16,402.

## The list looked very different in 2000

In 2000, Japan had the highest GDP per person of all the countries we compared. It is now 34th. Measured in dollars, its figure is even 8% lower
than in 2017, because the yen has lost so much value.

Others have climbed. Guyana went from 66th to 30th after it began pumping oil, and its GDP per person is more than six times what it was
in 2017. China rose 41 places to 58th. Moldova, Mongolia and Armenia each climbed more than 40.

Conflict, sanctions and falling currencies sit behind several of the biggest drops. Iran fell from 40th to 110th, Venezuela from 45th to 101st and
Libya from 38th to 86th.

## Three reasons to be careful with this ranking

- **Output isn't income.** The profits of a foreign company count in the country where they are booked. Ireland is the clearest case, and
  small financial centres have the same problem.
- **Oil changes everything.** Norway, Qatar and Guyana owe much of their place to oil and gas, and their rank moves with
  its price.
- **Dollars don't buy the same everywhere.** Switzerland is second here but seventh once local prices are counted. Our chart of
  [the richest countries by purchasing power](/posts/richest-countries-ppp) shows that version.

## How we made this

GDP per person is the IMF's GDP per capita in current US dollars (`NGDPDPC`) from the World Economic Outlook,
downloaded from the IMF DataMapper API on 2 January 2027. We kept countries with at least 1 million people in 2027
(IMF population, `LP`) so that tiny states do not crowd the list, which left 152 countries. The 2027 values
are IMF forecasts. GDP per person measures output, not household income, and it does not adjust for prices; see our
purchasing-power version for that. "World" is the IMF's world figure.

The code is in `data/richest-countries-gdp-per-person/` in our repository. Data: © International Monetary Fund, used with attribution under the IMF's copyright and usage terms.

Population shares use the IMF's population figures for the same 152 countries. Ranks for 2000 cover those with a figure for that year. The code is in `data/insights/economy_imf.py`.
