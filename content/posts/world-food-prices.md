---
title: "World Food Prices: The Most Expensive Years (2027 Update)"
date: "2026-12-24"
updated: "2027-01-02"
summary: "World food prices averaged 130.7 points in 2026, the third highest year since 1990 and 37.6% above 2019. Meat and vegetable oils hit their highest averages."
scene: "food"
poster: "Food's Most Expensive Years"
tags: ["money"]
region: "global"
kind: "history"
dataYear: 2026
checked: "2027-01-02"
sources: ["https://www.fao.org/worldfoodsituation/foodpricesindex/en/", "https://github.com/datasets/food-price-index"]
related: ["inflation-by-country", "meat-per-person", "wheat-per-hectare", "gold-price"]
faq:
  - q: "When were world food prices highest?"
    a: "2022 was the most expensive year for food since 1990, with the UN's food price index averaging 144.5 points. After inflation, going back to 1961, the most expensive year was 1974."
  - q: "Are food prices going up in 2026?"
    a: "Yes. World food prices averaged 2.7% higher in 2026 than in 2025. Vegetable oils rose the most, up 17.3%."
---

The world price of food averaged 130.7 points in 2026 (January to November) on the UN's food price index, where 100 is the
average of 2014 to 2016. That is 2.7% higher than in 2025 and the third highest year since 1990, behind 2022 (144.5) and
2011 (131.8).

```chart
type: bar
title: "The 15 most expensive years for food, 1990–2026"
subtitle: "FAO Food Price Index, yearly average, 2014–2016 = 100, not adjusted for inflation (2026: January to November)"
decimals: 1
highlight: []
source: "FAO Food Price Index via DataHub"
sourceUrl: "https://github.com/datasets/food-price-index"
data:
  - ["2022", 144.5]
  - ["2011", 131.8]
  - ["2026", 130.7]
  - ["2025", 127.2]
  - ["2021", 125.7]
  - ["2023", 124.5]
  - ["2012", 122.8]
  - ["2024", 122.0]
  - ["2013", 120.1]
  - ["2008", 117.7]
  - ["2014", 115.0]
  - ["2010", 106.9]
  - ["2020", 98.1]
  - ["2017", 97.9]
  - ["2018", 95.7]
```

```chart
type: line
title: "World food prices, 1990–2026"
subtitle: "FAO Food Price Index, yearly average, 2014–2016 = 100"
decimals: 1
source: "FAO Food Price Index via DataHub"
sourceUrl: "https://github.com/datasets/food-price-index"
x: [1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]
series:
  - name: "After inflation"
    values: [76.6, 76.1, 77.0, 72.2, 80.4, 83.6, 86.3, 82.4, 78.9, 68.8, 67.5, 72.3, 70.6, 73.0, 77.5, 77.2, 81.1, 99.1, 114.5, 95.2, 106.9, 118.7, 111.4, 109.5, 106.3, 95.1, 97.8, 100.7, 94.1, 95.5, 100.2, 115.0, 123.1, 109.2, 106.0, 109.6, 112.6]
  - name: "Price at the time"
    values: [63.3, 62.3, 64.2, 62.3, 67.3, 76.8, 77.8, 70.8, 64.8, 55.4, 53.7, 55.3, 53.4, 58.1, 65.9, 67.6, 72.9, 94.6, 117.7, 91.8, 106.9, 131.8, 122.8, 120.1, 115.0, 93.1, 92.0, 97.9, 95.7, 94.9, 98.1, 125.7, 144.5, 124.5, 122.0, 127.2, 130.7]
```

```chart
type: line
title: "Which foods got more expensive, 1990–2026"
subtitle: "FAO price index for each food group, yearly average, 2014–2016 = 100"
decimals: 1
source: "FAO Food Price Index via DataHub"
sourceUrl: "https://github.com/datasets/food-price-index"
x: [1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]
series:
  - name: "Vegetable oils"
    values: [45.5, 49.0, 53.0, 54.0, 71.9, 80.0, 69.9, 70.7, 83.9, 58.2, 42.9, 42.5, 55.1, 62.6, 69.6, 64.4, 70.5, 107.3, 141.1, 94.4, 122.0, 156.5, 138.3, 119.5, 110.6, 89.9, 99.4, 101.9, 87.8, 83.2, 99.4, 164.9, 187.8, 126.3, 138.1, 161.7, 189.6]
  - name: "Meat"
    values: [82.5, 81.5, 78.4, 75.0, 76.3, 85.3, 84.4, 79.3, 66.3, 62.4, 61.3, 62.9, 56.1, 59.3, 68.6, 72.6, 71.4, 77.8, 90.9, 81.6, 91.4, 105.0, 104.7, 106.2, 112.1, 96.8, 91.1, 97.5, 94.4, 99.5, 95.3, 107.5, 118.3, 114.1, 117.3, 123.3, 127.8]
  - name: "Dairy"
    values: [42.6, 45.5, 54.8, 48.6, 47.4, 62.7, 61.6, 59.4, 55.8, 48.3, 54.5, 60.9, 46.1, 54.5, 69.8, 77.2, 73.1, 122.4, 132.3, 91.4, 111.9, 129.9, 111.7, 140.9, 130.2, 87.1, 82.7, 108.0, 107.3, 102.8, 101.8, 119.6, 149.5, 123.7, 129.7, 146.7, 119.2]
  - name: "Cereals"
    values: [58.1, 57.9, 61.0, 59.0, 61.9, 70.9, 83.7, 66.5, 58.9, 53.1, 51.4, 51.9, 55.6, 59.4, 64.0, 60.8, 71.2, 100.9, 137.6, 97.2, 107.5, 142.2, 137.4, 129.1, 115.8, 95.9, 88.3, 91.0, 100.8, 96.6, 103.1, 131.1, 154.7, 130.9, 113.5, 107.9, 113.2]
  - name: "Sugar"
    values: [77.7, 55.5, 56.0, 62.0, 75.0, 82.2, 74.0, 70.4, 55.2, 38.8, 50.6, 53.5, 42.6, 43.9, 44.4, 61.2, 91.4, 62.4, 79.2, 112.2, 131.7, 160.9, 133.3, 109.5, 105.2, 83.2, 111.6, 99.1, 77.4, 78.6, 79.5, 109.3, 114.5, 145.0, 125.7, 104.3, 99.0]
```

- Vegetable oils drove the rise. Their index averaged 189.6 in 2026, up 17.3% in a year and 2.3 times its 2019 level.
- Vegetable oils and meat both had their highest yearly average since 1990. Dairy fell 18.7% and sugar fell 5.1% from 2025.
- Cereals averaged 113.2, up 4.9% in a year but well below their 2022 record of 154.7.
- The highest month was March 2022, at 160.2. November 2026 stood at 132.0, 17.6% lower.
- After inflation, 2026 ranks fifth since 1990. Going back to 1961, the most expensive year was 1974, at 138.1 against 112.6 in 2026.

## Not every food got dearer

```chart
type: bar
title: "How much more each food costs than in 2019"
subtitle: "Change in the yearly average price, 2019 to 2026, %"
unit: "%"
highlight: []
source: "FAO Food Price Index via DataHub"
sourceUrl: "https://github.com/datasets/food-price-index"
data:
  - ["Vegetable oils", 127.8]
  - ["Meat", 28.5]
  - ["Sugar", 26.0]
  - ["Cereals", 17.2]
  - ["Dairy", 15.9]
```

Cooking oil is the outlier. Vegetable oils cost 127.8% more than in 2019, while meat is up 28.5%, sugar 26.0%, cereals 17.2% and dairy 15.9%. Sugar is
a reminder that prices also fall: at 99.0 points it is 38% below its 2011 average of 160.9.

## Will food get cheaper in 2027?

Nobody knows, but the latest months do not point down. The index was at 132.0 in November 2026, 5.4% higher than a year earlier, and its highest month of 2026 was
September, at 135.3.

These are the prices that big buyers pay for exported food, not prices in shops. A supermarket price also covers transport, packaging, wages and rent, so it
moves less and later. In poorer countries, where families spend more of their income on basic food, a rise in world prices is felt more strongly. You can compare how fast
all prices are rising in [inflation by country](/posts/inflation-by-country).

## How we made this

The numbers are the Food Price Index of the Food and Agriculture Organization of the United Nations (FAO), read from DataHub's
open copy on GitHub on 24 December 2026. The index combines the export prices of five food groups (cereals, vegetable oils, dairy,
meat and sugar), weighted by each group's share of world food exports in 2014 to 2016. It follows prices on world markets in US
dollars, not what shoppers pay: shop prices also depend on transport, processing, taxes and exchange rates. A group at 120 costs
20% more than it did in 2014 to 2016, so the groups show price changes, not which food is dearer.

Each year is the simple average of its months, and 2026 covers January to November. We checked our averages against the yearly
figures FAO publishes. The after-inflation line is FAO's own adjusted index. FAO's figures before 1990 are estimates made from
trade data, so the 1974 comparison is less exact. FAO also revises recent months. All figures were calculated and rounded in
code, in `data/world-food-prices/`.

FAO licenses this data under CC BY 4.0. Citation: FAO. 2026. FAO Food Price Index. FAO does not endorse this post.
