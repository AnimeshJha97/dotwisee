---
title: "Ranked: Military Spending by Country (2025)"
date: "2026-12-20"
summary: "The world spent $2,771 billion on the military in 2025. The United States spent $929.2bn, 34% of the total and close to the next nine countries combined."
tags: ["countries", "money"]
region: "global"
kind: "current"
dataYear: 2025
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/military-spending-sipri", "https://www.sipri.org/databases/milex"]
related: ["military-spending-share-of-gdp-2025", "conflict-deaths-1946-2025", "biggest-economies-2026", "budget-deficits-2026"]
faq:
  - q: "Which country spends the most on its military?"
    a: "The United States spends the most on its military, $929.2 billion in 2025, or 34% of the world total. China is second with $335.0 billion and Russia third with $158.2 billion."
  - q: "How much does the world spend on the military?"
    a: "The world spent $2,771 billion on the military in 2025, 2.9% more than in 2024 after inflation."
---

Countries spent $2,771 billion on their armed forces in 2025, according to SIPRI, 2.9% more than
in 2024 after adjusting for inflation. The United States spent the most by far, $929.2 billion, followed by China
($335.0bn) and Russia ($158.2bn).

```chart
type: bar
title: "Military spending, 2025"
subtitle: "Billions of US dollars, at 2024 prices"
prefix: "$"
suffix: "bn"
decimals: 1
source: "SIPRI via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/military-spending-sipri"
data:
  - ["United States", 929.2]
  - ["China", 335.0]
  - ["Russia", 158.2]
  - ["Germany", 106.7]
  - ["India", 93.3]
  - ["United Kingdom", 88.0]
  - ["Saudi Arabia", 81.5]
  - ["Ukraine", 77.6]
  - ["France", 64.5]
  - ["Japan", 59.5]
  - ["South Korea", 48.8]
  - ["Italy", 45.4]
  - ["Israel", 43.7]
  - ["Poland", 42.5]
  - ["Spain", 37.7]
  - ["Canada", 37.5]
  - ["Australia", 35.3]
  - ["Netherlands", 27.0]
  - ["Turkey", 26.8]
  - ["Algeria", 24.1]
  - ["Brazil", 23.6]
  - ["Taiwan", 17.3]
  - ["Singapore", 16.9]
  - ["Norway", 16.1]
  - ["Indonesia", 15.3]
  - ["Sweden", 15.0]
  - ["Denmark", 14.1]
  - ["Mexico", 13.8]
  - ["Colombia", 13.7]
  - ["Belgium", 13.6]
```

- The United States accounts for 34% of world military spending, 87% of what the next nine spend together.
- The top 10 spenders make up 72% of the total.
- After inflation, the world spends 66% more on the military than in 1990.
- Ukraine, at war since 2022, is now the world's 8th-biggest spender.

```chart
type: line
title: "World military spending, 1990–2025"
subtitle: "Billions of US dollars, at 2024 prices"
prefix: "$"
suffix: "bn"
source: "SIPRI via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/military-spending-sipri"
x: [1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025]
series:
  - name: "World"
    values: [1674, 1252, 1271, 1641, 2016, 1961, 2210, 2771]
```

## How we made this

The data is the Stockholm International Peace Research Institute's (SIPRI) Military Expenditure Database, released in
April 2026 and published by Our World in Data (downloaded 20 December 2026). It is in US dollars at constant 2024 prices,
so years can be compared without inflation, but it does not adjust for different costs between countries. Spending
includes personnel, operations, weapons, research and military aid. Some figures, including China's and Russia's, are
SIPRI estimates. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/military-spending-by-country-2025/`.
