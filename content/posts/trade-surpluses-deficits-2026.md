---
title: "Trade Surpluses and Deficits by Country (2026)"
date: "2026-12-20"
summary: "China runs the world's biggest current account surplus in 2026, $863 billion. The United States has the biggest deficit, $1,263 billion."
tags: ["money", "countries"]
region: "global"
kind: "current"
dataYear: 2026
sources: ["https://www.imf.org/external/datamapper/BCA_NGDPD@WEO", "https://www.imf.org/external/datamapper/BCA@WEO"]
related: ["biggest-economies-2026", "budget-deficits-2026", "government-debt-by-country-2026"]
faq:
  - q: "Which country has the largest trade deficit?"
    a: "The United States has the largest current account deficit in 2026, at $1,263 billion or 3.9% of GDP. The current account counts trade plus income flows between countries."
  - q: "Which country has the largest trade surplus?"
    a: "China has the largest current account surplus in dollars, $863 billion in 2026. Relative to the size of its economy, Taiwan's is the biggest of the 30 largest economies, at 22.0% of GDP."
---

Relative to the size of its economy, Taiwan runs the biggest current account surplus of the 30 largest economies in
2026, at 22.0% of GDP, followed by Norway and South Korea. The United States has the largest deficit at
3.9% of GDP.

```chart
type: bar
title: "Current account balance, 2026"
subtitle: "% of GDP, 30 biggest economies. Above zero = surplus, IMF estimates"
suffix: "%"
decimals: 1
source: "IMF, World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/BCA_NGDPD@WEO"
data:
  - ["Taiwan", 22.0]
  - ["Norway", 20.7]
  - ["South Korea", 18.8]
  - ["Singapore", 16.7]
  - ["Netherlands", 8.3]
  - ["Ireland", 7.4]
  - ["Sweden", 7.3]
  - ["Switzerland", 6.2]
  - ["United Arab Emirates", 4.8]
  - ["Japan", 4.6]
  - ["Germany", 4.5]
  - ["China", 4.0]
  - ["Russia", 3.8]
  - ["Spain", 2.6]
  - ["Israel", 1.1]
  - ["Italy", 0.7]
  - ["Argentina", 0.6]
  - ["Canada", -0.1]
  - ["Mexico", -0.3]
  - ["France", -0.7]
  - ["India", -1.5]
  - ["Indonesia", -1.6]
  - ["Poland", -1.9]
  - ["Brazil", -2.4]
  - ["Belgium", -2.8]
  - ["Turkey", -2.9]
  - ["Australia", -3.1]
  - ["United Kingdom", -3.3]
  - ["Saudi Arabia", -3.5]
  - ["United States", -3.9]
```

- 17 of the 30 economies sell more to the rest of the world than they buy, and 13 buy more.
- In dollars the biggest surplus is China's $863 billion, then
  South Korea's $422 billion.
- The United States' deficit of $1,263 billion is the largest in the world in dollar terms.
- Saudi Arabia (-3.5%) has the second-largest deficit relative to its economy.

```chart
type: bar
title: "Current account balance in dollars, 2026"
subtitle: "Billions of US dollars, 30 biggest economies"
prefix: "$"
source: "IMF, World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/BCA@WEO"
data:
  - ["China", 863]
  - ["South Korea", 422]
  - ["Germany", 245]
  - ["Taiwan", 225]
  - ["Japan", 199]
  - ["Norway", 135]
  - ["Netherlands", 118]
  - ["Singapore", 112]
  - ["Russia", 108]
  - ["Switzerland", 71]
  - ["Sweden", 54]
  - ["Spain", 53]
  - ["Ireland", 53]
  - ["United Arab Emirates", 32]
  - ["Italy", 18]
  - ["Israel", 8]
  - ["Argentina", 4]
  - ["Canada", -2]
  - ["Mexico", -7]
  - ["Belgium", -21]
  - ["Poland", -22]
  - ["Indonesia", -23]
  - ["France", -26]
  - ["Saudi Arabia", -47]
  - ["Turkey", -52]
  - ["India", -62]
  - ["Brazil", -63]
  - ["Australia", -66]
  - ["United Kingdom", -142]
  - ["United States", -1263]
```

## How we made this

The current account is a country's trade in goods and services plus income and transfers to and from abroad. We used
the IMF's current account balance as a share of GDP (`BCA_NGDPD`) and in billions of US dollars (`BCA`) from the
World Economic Outlook, downloaded from the IMF DataMapper API on 20 December 2026. The 2026 values are IMF estimates.
We show the 30 largest economies by 2026 GDP in US dollars (`NGDPD`). Across the whole world surpluses and deficits
should cancel out, but measurement gaps mean they do not quite.

The code is in `data/trade-surpluses-deficits-2026/` in our repository. Data: © International Monetary Fund, used with attribution under the IMF's copyright and usage terms.
