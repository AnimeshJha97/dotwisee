---
title: "Silver Price History: 50 Years of Highs (2027 Update)"
date: "2026-12-23"
updated: "2027-01-02"
summary: "Silver averaged a record $69.6 an ounce in 2026, up 74.9% in a year. Yet after inflation, 1980 was still higher, at $84.8 in today's money."
scene: "silver"
poster: "Silver's Most Expensive Years"
tags: ["money"]
region: "global"
kind: "history"
dataYear: 2026
checked: "2027-01-02"
sources: ["https://www.worldbank.org/en/research/commodity-markets", "https://github.com/datasets/silver-prices", "https://github.com/datasets/gold-prices", "https://github.com/datasets/cpi-us"]
related: ["gold-price", "inflation-by-country", "world-food-prices"]
faq:
  - q: "What was the highest silver price ever?"
    a: "On monthly averages since 1976, silver peaked at $92.1 an ounce in January 2026. After inflation, January 1980 was higher, at $168 in November 2026 dollars."
  - q: "How many ounces of silver equal one ounce of gold?"
    a: "One ounce of gold bought 63.9 ounces of silver on average in 2026, close to the 50-year average of 63.1."
---

An ounce of silver cost $69.6 on average in 2026 (January to November), the highest of the past 50 years and 15.9 times the
$4.4 of 1976. The monthly average peaked at $92.1 in January 2026, then fell by almost half to $47.4 by November.

```chart
type: bar
title: "Silver's 15 most expensive years, 1976–2026"
subtitle: "Average price in US dollars per troy ounce, not adjusted for inflation (2026: January to November)"
prefix: "$"
decimals: 1
highlight: []
source: "World Bank Commodity Markets via DataHub"
sourceUrl: "https://github.com/datasets/silver-prices"
data:
  - ["2026", 69.6]
  - ["2025", 39.8]
  - ["2011", 35.2]
  - ["2012", 31.1]
  - ["2024", 28.3]
  - ["2021", 25.2]
  - ["2013", 23.9]
  - ["2023", 23.4]
  - ["2022", 21.8]
  - ["1980", 20.8]
  - ["2020", 20.5]
  - ["2010", 20.2]
  - ["2014", 19.1]
  - ["2016", 17.2]
  - ["2017", 17.1]
```

```chart
type: line
title: "Silver price over 50 years, 1976–2026"
subtitle: "US dollars per troy ounce, yearly average. The after-inflation line is in November 2026 dollars"
prefix: "$"
decimals: 1
source: "World Bank Commodity Markets and US BLS, via DataHub"
sourceUrl: "https://github.com/datasets/silver-prices"
x: [1976, 1977, 1978, 1979, 1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987, 1988, 1989, 1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]
series:
  - name: "After inflation"
    values: [25.8, 25.7, 27.9, 51.4, 84.8, 38.9, 27.7, 38.5, 26.4, 19.2, 16.7, 20.7, 18.5, 15.0, 12.5, 10.0, 9.5, 10.0, 12.0, 11.5, 11.1, 10.3, 11.5, 10.5, 9.7, 8.3, 8.6, 8.9, 11.8, 12.6, 19.3, 21.7, 23.4, 22.9, 31.1, 52.6, 45.6, 34.4, 27.1, 22.3, 24.0, 23.4, 21.0, 21.3, 26.7, 31.2, 25.0, 25.8, 30.3, 41.5, 70.2]
  - name: "Price at the time"
    values: [4.4, 4.6, 5.4, 11.1, 20.8, 10.5, 7.9, 11.4, 8.2, 6.1, 5.4, 7.0, 6.5, 5.5, 4.8, 4.0, 4.0, 4.3, 5.3, 5.2, 5.2, 4.9, 5.6, 5.2, 5.0, 4.4, 4.6, 4.9, 6.7, 7.3, 11.6, 13.4, 15.0, 14.7, 20.2, 35.2, 31.1, 23.9, 19.1, 15.7, 17.2, 17.1, 15.7, 16.2, 20.5, 25.2, 21.8, 23.4, 28.3, 39.8, 69.6]
```

```chart
type: line
title: "How many ounces of silver one ounce of gold buys, 1976–2026"
subtitle: "Gold price divided by silver price, yearly average. A lower number means silver is dearer compared with gold"
decimals: 1
source: "World Bank Commodity Markets via DataHub"
sourceUrl: "https://github.com/datasets/silver-prices"
x: [1976, 1977, 1978, 1979, 1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987, 1988, 1989, 1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]
series:
  - name: "Silver ounces"
    values: [28.5, 31.9, 35.7, 27.6, 29.2, 43.7, 47.3, 37.0, 44.2, 51.8, 67.6, 63.7, 67.1, 69.1, 79.2, 89.6, 86.8, 83.5, 72.7, 73.8, 74.5, 67.5, 52.9, 53.3, 56.3, 61.7, 67.5, 74.6, 61.5, 60.9, 52.3, 52.1, 58.1, 66.4, 60.8, 44.5, 53.6, 59.2, 66.4, 73.9, 72.8, 73.7, 80.8, 85.9, 86.2, 71.5, 82.7, 83.0, 84.4, 86.5, 63.9]
```

- After counting inflation, 2026 comes second. The 1980 average of $20.8 is worth $84.8 in November 2026 dollars.
- The January 1980 peak of $38.9 equals $168 in November 2026 dollars. No month since has come close: January 2026 reached $95.2 on the same measure.
- Even without counting inflation, silver took 31 years to beat its January 1980 price, in April 2011. It then took until September 2025 to beat the April 2011 level.
- The average price rose 74.9% in 2026, level with 2011 (74.8%). Only 1979 (105.1%) and 1980 (87.2%) saw bigger jumps. The biggest fall was in 1981, when it dropped 49.4%.
- One ounce of gold bought 63.9 ounces of silver on average in 2026, close to the 50-year average of 63.1. In April 2020 it bought 111.5.

## Big jumps are often followed by big falls

```chart
type: bar
title: "Silver's best and worst years"
subtitle: "Change in the yearly average price, %"
unit: "%"
highlight: []
source: "World Bank Commodity Markets via DataHub"
sourceUrl: "https://github.com/datasets/silver-prices"
data:
  - ["1979", 105.1]
  - ["1980", 87.2]
  - ["2026", 74.9]
  - ["2011", 74.8]
  - ["2006", 58.3]
  - ["2013", -23.4]
  - ["1982", -24.5]
  - ["1985", -24.7]
  - ["1984", -28.6]
  - ["1981", -49.4]
```

After the jumps of 1979 and 1980, the price lost 49.4% in 1981, 24.5% in 1982 and 28.6% in 1984. After the jump of 2011 it fell in 2012 and
lost another 23.4% in 2013. That does not tell us what 2027 will bring, but it is how both of silver's earlier big climbs ended. By November 2026 the
price was already 48.5% below its January peak.

## Was silver a good way to keep money?

It depends on when you bought. Someone who bought at the 1976 average and held on would have 2.7 times the buying power today. Someone who bought at the 1980
average would still be 17% down after 46 years, once inflation is counted. Silver pays no interest, so the price is the whole return.

Silver also moves more than gold, partly because industry uses a lot of it, for example in solar panels and electronics. In November 2026 one ounce of gold
bought 80.6 ounces of silver, so silver was cheap next to gold again. Our [gold price history](/posts/gold-price) has the other half of the story.

## How we made this

Silver and gold prices are the World Bank's monthly averages in US dollars per troy ounce (Commodity Markets "Pink Sheet"),
read from DataHub's open copies on GitHub on 23 December 2026. The silver file gives prices to the nearest 10 cents. Each year
is the simple average of its months; 2026 covers January to November. Prices on a single day can be higher or lower than these
monthly averages. The World Bank changed its silver benchmark in July 1976, so the first months of 1976 come from a different
price source.

To adjust for inflation we used the US consumer price index (CPI-U, all items) from the US Bureau of Labor Statistics, also
via DataHub, and converted every year into November 2026 dollars. No index was published for October 2025, so the 2025 price
index average uses the other 11 months, and October 2025 is left out of the monthly after-inflation comparison. The gold
comparison divides each year's average gold price by its average silver price. Prices in other currencies will have moved
differently. All figures were calculated and rounded in code, in `data/silver-price/`.

World Bank data is available under the CC BY 4.0 licence, and US government statistics are in the public domain. This post
describes past prices and is not investment advice.
