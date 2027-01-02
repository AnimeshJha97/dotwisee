---
title: "The Richest Countries Once Prices Are Counted (PPP, 2027)"
date: "2026-12-20"
updated: "2027-01-02"
checked: "2027-01-02"
summary: "Adjusted for local prices, Singapore leads 2027 at $186,558 per person, 6.3 times the world average of $29,432. See the top 30."
scene: "market"
poster: "Richest After Counting Prices"
tags: ["money", "countries"]
region: "global"
kind: "current"
dataYear: 2027
sources: ["https://www.imf.org/external/datamapper/PPPPC@WEO", "https://www.imf.org/external/datamapper/NGDPDPC@WEO"]
related: ["richest-countries-gdp-per-person", "world-economic-map", "human-development-index", "labor-productivity-per-hour"]
faq:
  - q: "Which country is the richest after adjusting for prices?"
    a: "Singapore is the richest country after adjusting for prices, at $186,558 per person in 2027. Ireland ($158,563) and Qatar ($126,519) follow."
  - q: "What does PPP mean?"
    a: "PPP stands for purchasing power parity. It adjusts incomes for how much things cost in each country, so the same amount buys the same goods everywhere."
---

Once you account for how much things cost in each country, Singapore is the richest country in 2027 with $186,558
of output per person. Ireland ($158,563) and Qatar ($126,519) follow, against a world
average of $29,432.

```chart
type: bar
title: "GDP per person at purchasing power parity, 2027"
subtitle: "International dollars, countries with 1 million+ people, IMF forecasts"
prefix: "$"
source: "IMF, World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/PPPPC@WEO"
data:
  - ["Singapore", 186558]
  - ["Ireland", 158563]
  - ["Qatar", 126519]
  - ["Norway", 120576]
  - ["Guyana", 116817]
  - ["Taiwan", 112095]
  - ["Switzerland", 110855]
  - ["United States", 100208]
  - ["Denmark", 96991]
  - ["Netherlands", 91747]
  - ["United Arab Emirates", 91517]
  - ["Hong Kong", 90540]
  - ["Germany", 82158]
  - ["Sweden", 82125]
  - ["Belgium", 82031]
  - ["Austria", 81799]
  - ["Saudi Arabia", 81089]
  - ["Australia", 77696]
  - ["South Korea", 74628]
  - ["Canada", 73830]
  - ["Bahrain", 73456]
  - ["Finland", 73252]
  - ["Cyprus", 72000]
  - ["France", 71342]
  - ["United Kingdom", 71233]
  - ["Italy", 68816]
  - ["Czechia", 67463]
  - ["Slovenia", 65544]
  - ["Lithuania", 64433]
  - ["Poland", 63638]
```

- The United States is 8th on this measure at $100,208, compared with 5th when incomes are
  compared in plain dollars.
- Prices matter most in cheaper places. Among the top 30, Guyana's figure is
  2.9 times its dollar income, while Switzerland, an expensive
  country, gets 0.9 times.
- China, with $34,178 per person, ranks 63rd of 154 countries.
- The lowest figure is Burundi's $1,086.

## Where does a dollar go furthest?

The gap between the two measures is useful in itself. Divide a country's PPP figure by its dollar figure and you get a rough
guide to how cheap it is. A result of 4 means that a dollar changed into local money buys about four times as much as it would in the
United States.

```chart
type: bar
title: "Where a dollar stretches furthest, 2027"
subtitle: "How many times more a dollar buys than in the United States"
suffix: "x"
decimals: 1
highlight: []
source: "IMF, World Economic Outlook; Dotwisee calculation"
sourceUrl: "https://www.imf.org/external/datamapper/PPPPC@WEO"
data:
  - ["Iran", 5.97]
  - ["Sudan", 5.82]
  - ["Egypt", 5.78]
  - ["Nigeria", 5.61]
  - ["Laos", 5.21]
  - ["India", 4.69]
  - ["Nepal", 4.49]
  - ["Sierra Leone", 4.32]
  - ["Ethiopia", 4.28]
  - ["Vietnam", 3.89]
  - ["Gambia", 3.78]
  - ["Sri Lanka", 3.77]
  - ["Rwanda", 3.69]
  - ["Indonesia", 3.69]
  - ["Myanmar", 3.58]
```

Iran comes first at 6.0 times, followed by Sudan and Egypt (both 5.8) and Nigeria (5.6). Low wages keep local services cheap in poorer countries, but that
isn't the whole story. The currencies of all four have lost a lot of value, which makes everything priced in local money look cheap from outside. It
doesn't feel cheap to people who are paid in that money.

At the other end, only a handful of places are as expensive as the United States or more so. Switzerland (0.88), Haiti (0.84) and Israel (0.83) cost
the most, and Australia is level.

## Who moves up when prices are counted?

Egypt gains 28 places, from 102nd to 74th, and India gains 18, from 116th to 98th. Among richer countries the big winners are Guyana, from 30th to 5th, and Taiwan, which goes from 23rd to
6th: its people produce more than Americans once lower prices are counted. Israel makes the opposite move, from 10th to 31st.

Counting prices also narrows the distance between rich and poor. In plain dollars, output per person in the top country is about 261 times
the bottom one. At local prices it is about 172 times. The world is a little less unequal than exchange rates suggest, though the gap is
still enormous.

## Which version should you use?

Use this one to compare how well people can live on what is produced at home. Use the
[plain dollar ranking](/posts/richest-countries-gdp-per-person) for anything bought across borders. A phone, a barrel of oil or a
flight abroad costs about the same everywhere, so a cheap country gives you no advantage there.

PPP figures are also less certain. They depend on price surveys that are carried out only every few years, and the numbers in between are
estimates. A difference of a few percent between two countries doesn't mean much.

## How we made this

We used the IMF's GDP per capita in current international dollars at purchasing power parity (`PPPPC`) from the World
Economic Outlook, downloaded from the IMF DataMapper API on 2 January 2027, and compared it with GDP per capita in
current US dollars (`NGDPDPC`). An international dollar buys the same amount of goods and services in every country
as a US dollar buys in the United States, which is why the US figure is the same in both measures. We kept countries
with at least 1 million people (IMF `LP`), 154 in all. The 2027 values are IMF forecasts.

The code is in `data/richest-countries-ppp/` in our repository. Data: © International Monetary Fund, used with attribution under the IMF's copyright and usage terms.

The price comparison divides `PPPPC` by `NGDPDPC` for each country. The code is in `data/insights/economy_imf.py`.
