---
title: "Unemployment Then and Now: 1990 vs 2026"
date: "2026-12-20"
summary: "17 of the 30 biggest economies have lower unemployment in 2026 than in 1990. Ireland's rate fell from 17.2% to 5.0%; Sweden's rose from 2.2% to 8.5%."
tags: ["careers", "money"]
region: "global"
kind: "history"
dataYear: 2026
checked: "2026-12-31"
sources: ["https://www.imf.org/external/datamapper/LUR@WEO", "https://www.imf.org/en/Publications/WEO"]
related: ["unemployment-rate-by-country-2026", "women-in-the-workforce-2025", "hours-worked-per-year-1950-2023"]
faq:
  - q: "Is unemployment lower than it was in 1990?"
    a: "In most big economies, yes. Unemployment is lower in 2026 than in 1990 in 17 of the 30 biggest economies with data, and higher in 11."
  - q: "Where has unemployment fallen the most since 1990?"
    a: "Ireland's unemployment rate fell the most, from 17.2% in 1990 to 5.0% in 2026. Vietnam's fell from 12.3% to 2.1%."
---
Unemployment is lower in 2026 than in 1990 in 17 of the 30 biggest economies with data for both years,
and higher in 11. The biggest fall was in Ireland, from 17.2% to 5.0%, and the
biggest rise in Sweden, from 2.2% to 8.5%.

```chart
type: bar
title: "Change in unemployment rate, 1990 to 2026"
subtitle: "Percentage points, the 30 biggest economies with data for both years"
suffix: " pts"
decimals: 1
highlight: []
source: "IMF World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/LUR@WEO"
data:
  - ["Sweden", 6.3]
  - ["Austria", 3.0]
  - ["Switzerland", 2.5]
  - ["Colombia", 2.4]
  - ["Indonesia", 2.1]
  - ["Taiwan", 1.7]
  - ["Japan", 0.4]
  - ["South Korea", 0.3]
  - ["Singapore", 0.3]
  - ["Turkey", 0.2]
  - ["Mexico", 0.1]
  - ["France", 0.0]
  - ["Argentina", 0.0]
  - ["Belgium", -0.4]
  - ["Norway", -0.6]
  - ["Netherlands", -1.1]
  - ["Thailand", -1.2]
  - ["United States", -1.4]
  - ["Canada", -1.7]
  - ["United Kingdom", -1.8]
  - ["Malaysia", -2.1]
  - ["Germany", -2.2]
  - ["Australia", -2.5]
  - ["Philippines", -3.0]
  - ["Poland", -3.1]
  - ["Italy", -3.3]
  - ["Spain", -6.4]
  - ["Israel", -6.5]
  - ["Vietnam", -10.2]
  - ["Ireland", -12.2]
```

```chart
type: bar
title: "Unemployment rate, 2026"
subtitle: "Percent of the labour force (IMF estimate), same 30 economies"
suffix: "%"
decimals: 1
highlight: []
source: "IMF World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/LUR@WEO"
data:
  - ["Spain", 9.8]
  - ["Colombia", 9.0]
  - ["Sweden", 8.5]
  - ["France", 8.4]
  - ["Turkey", 8.2]
  - ["Argentina", 7.6]
  - ["Canada", 6.5]
  - ["Belgium", 6.2]
  - ["Austria", 5.7]
  - ["Italy", 5.6]
  - ["Philippines", 5.4]
  - ["United Kingdom", 5.3]
  - ["Ireland", 5.0]
  - ["Indonesia", 4.7]
  - ["Norway", 4.6]
  - ["Australia", 4.4]
  - ["United States", 4.2]
  - ["Germany", 4.0]
  - ["Netherlands", 4.0]
  - ["Taiwan", 3.4]
  - ["Poland", 3.2]
  - ["Israel", 3.1]
  - ["Switzerland", 3.0]
  - ["Malaysia", 3.0]
  - ["South Korea", 2.8]
  - ["Mexico", 2.8]
  - ["Japan", 2.5]
  - ["Singapore", 2.1]
  - ["Vietnam", 2.1]
  - ["Thailand", 1.0]
```

- In 1990 Ireland had the highest unemployment of these 30 economies (17.2%). In 2026 it is Spain (9.8%).
- Spain's rate has fallen from 16.2% to 9.8%, but it is still among the highest.
- Vietnam (12.3% to 2.1%) and Israel (9.6% to 3.1%) also saw big falls.
- Thailand has the lowest rate in 2026, at 1.0%.

## How we made this

We used the unemployment rate (LUR) from the IMF's World Economic Outlook database (downloaded 20 December 2026). 2026
values are IMF estimates for the current year. We took the 30 biggest economies by GDP in 2026 that have an
unemployment figure for both 1990 and 2026. Countries measure unemployment in slightly different ways, so compare the
change within a country more than the levels between countries. IMF data may be reused with credit under the IMF's
terms. The code is in `data/unemployment-1990-vs-2026/`.
