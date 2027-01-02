---
title: "Gold Price History: 50 Years of Highs (2027 Update)"
date: "2026-12-22"
updated: "2027-01-02"
summary: "An ounce of gold averaged $4,445 in 2026, the highest in 50 years of data and up from $125 in 1976. The monthly peak was $5,020 in February."
scene: "gold"
poster: "Gold's Most Expensive Years"
tags: ["money"]
region: "global"
kind: "history"
dataYear: 2026
checked: "2027-01-02"
sources: ["https://www.worldbank.org/en/research/commodity-markets", "https://github.com/datasets/gold-prices", "https://github.com/datasets/cpi-us"]
related: ["silver-price", "inflation-by-country", "world-food-prices"]
faq:
  - q: "What was the highest gold price ever?"
    a: "On monthly averages, gold peaked at $5,020 an ounce in February 2026. The 2026 yearly average of $4,445 is also the highest in 50 years of data."
  - q: "Has gold beaten inflation over 50 years?"
    a: "Yes. Gold rose 6.1 times after inflation between 1976 and 2026. It also had long falls: its inflation-adjusted price dropped 83% between January 1980 and April 2001."
---

An ounce of gold cost $4,445 on average in 2026 (January to November), 35.6 times the $125 of
1976. The price peaked at a monthly average of $5,020 in February 2026, then fell back to $3,821 by November.

```chart
type: bar
title: "Gold's 15 most expensive years, 1976–2026"
subtitle: "Average price in US dollars per troy ounce, not adjusted for inflation (2026: January to November)"
prefix: "$"
highlight: []
source: "World Bank Commodity Markets via DataHub"
sourceUrl: "https://github.com/datasets/gold-prices"
data:
  - ["2026", 4445]
  - ["2025", 3442]
  - ["2024", 2388]
  - ["2023", 1943]
  - ["2022", 1801]
  - ["2021", 1800]
  - ["2020", 1770]
  - ["2012", 1670]
  - ["2011", 1569]
  - ["2013", 1412]
  - ["2019", 1393]
  - ["2018", 1269]
  - ["2014", 1266]
  - ["2017", 1258]
  - ["2016", 1249]
```

```chart
type: line
title: "Gold price over 50 years, 1976–2026"
subtitle: "US dollars per troy ounce, yearly average. The after-inflation line is in November 2026 dollars"
prefix: "$"
source: "World Bank Commodity Markets and US BLS, via DataHub"
sourceUrl: "https://github.com/datasets/gold-prices"
x: [1976, 1977, 1978, 1979, 1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987, 1988, 1989, 1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]
series:
  - name: "After inflation"
    values: [737, 819, 995, 1420, 2479, 1699, 1308, 1426, 1166, 993, 1127, 1320, 1242, 1034, 986, 894, 823, 837, 870, 847, 830, 693, 606, 562, 544, 514, 579, 664, 728, 765, 1008, 1129, 1361, 1524, 1887, 2344, 2444, 2036, 1796, 1646, 1749, 1724, 1699, 1830, 2298, 2232, 2068, 2143, 2558, 3592, 4485]
  - name: "Price at the time"
    values: [125, 148, 193, 307, 608, 460, 376, 423, 361, 318, 368, 446, 437, 381, 384, 362, 344, 360, 384, 384, 388, 331, 294, 279, 279, 271, 310, 364, 409, 445, 604, 697, 872, 973, 1225, 1569, 1670, 1412, 1266, 1161, 1249, 1258, 1269, 1393, 1770, 1800, 1801, 1943, 2388, 3442, 4445]
```

- After counting inflation, the rise since 1976 is much smaller: 6.1 times, not 35.6 times.
- The January 1980 spike of $675 equals $2,916 in November 2026 dollars. Gold did not beat that monthly level until February 2025, 45 years later.
- Gold can also lose value for a long time. From January 1980 to April 2001 its inflation-adjusted price fell 83%.
- 2025 was gold's best year since 1980, with the average price up 44.1%. The 2026 average is another 29.2% higher.
- By November 2026 the monthly price was 24% below its February peak.

## When you bought matters more than what you bought

Gold is often described as something that always keeps its value. The record is more mixed. The next chart shows how much buying power someone would have gained by 2026,
depending on the year they bought.

```chart
type: bar
title: "What gold bought in each year has gained by 2026"
subtitle: "Rise in the average price after US inflation, %"
suffix: "%"
sort: none
highlight: []
source: "World Bank and US BLS via DataHub; Dotwisee calculation"
sourceUrl: "https://github.com/datasets/gold-prices"
data:
  - ["1980", 81]
  - ["1985", 352]
  - ["1990", 355]
  - ["1995", 430]
  - ["2000", 724]
  - ["2005", 486]
  - ["2010", 138]
  - ["2015", 172]
  - ["2020", 95]
  - ["2025", 25]
```

A buyer in 2000, near the bottom, has more than eight times the buying power they started with. A buyer in 1980 waited 46 years for a gain of 81%, which is only 1.3% a
year.

## How often did holding gold lose money?

We tested every possible holding period since 1976, using yearly averages after inflation.

- **Five years:** it lost buying power in 22 of 46 cases.
- **Ten years:** it lost in 19 of 41.
- **Twenty years:** it still lost in 11 of 31. The worst case was a fall of 78%.

So waiting longer made losses less common but didn't remove them. Most of the bad periods began between 1979 and the mid-1990s, after the price spike of 1980. Many of the good ones began when few people wanted gold, around the turn of the century.

## What moves the price

Gold pays no interest and no dividend, so its price depends on how much people want to hold it compared with other things. Three forces come up again and again:

- **Interest rates after inflation.** When savings earn little, owning something that pays nothing costs less.
- **Fear.** Wars, bank failures and doubts about currencies push buyers towards it.
- **Central banks.** They hold large reserves and can move the market when many of them buy or sell at once.

These explain past moves better than they predict new ones. The fall of 24% from the February 2026 peak to November came in the middle of a record year.

## Read this chart in your own currency

Everything here is in US dollars. If your currency has weakened against the dollar, gold has risen more for you than these figures show. If it has
strengthened, gold has risen less. Real buyers also pay a dealer's margin and sometimes storage or tax, which the figures leave out.

## How we made this

Gold prices are the World Bank's monthly averages in US dollars per troy ounce (Commodity Markets "Pink Sheet"), read from
DataHub's open copy on GitHub on 22 December 2026. Each year is the simple average of its months; 2026 covers January to
November. Prices on a single day can be higher or lower than
these monthly averages.

To adjust for inflation we used the US consumer price index (CPI-U, all items) from the US Bureau of Labor Statistics, also
via DataHub, and converted every year into November 2026 dollars. No index was published for October 2025, so the
2025 average uses the other 11 months. Prices in other currencies will have moved differently. All figures were calculated and
rounded in code, in `data/gold-price/`.

World Bank data is available under the CC BY 4.0 licence, and US government statistics are in the public domain. DataHub shares
its copies under the Public Domain Dedication and License. This post describes past prices and is not investment advice.

Holding periods compare yearly averages after inflation, from every starting year with enough years after it. The code is in `data/insights/work_education.py`.
