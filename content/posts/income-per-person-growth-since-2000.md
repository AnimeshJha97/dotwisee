---
title: "Where Incomes per Person Grew Most Since 2000 (to 2026)"
date: "2026-12-20"
summary: "Since 2000, real GDP per person has grown 549% in China and 256% in India. In Italy it grew just 7%."
tags: ["money", "countries"]
region: "global"
kind: "history"
dataYear: 2026
sources: ["https://www.imf.org/external/datamapper/NGDP_RPCH@WEO", "https://www.imf.org/external/datamapper/LP@WEO"]
related: ["richest-countries-gdp-per-person-2026", "fastest-growing-economies-2026", "biggest-economies-2031", "extreme-poverty-by-region-1990-2025"]
faq:
  - q: "Which country's income per person has grown the most since 2000?"
    a: "China's has grown the most of today's 30 biggest economies, by 549% after inflation between 2000 and 2026. India follows with 256% and Taiwan with 174%."
  - q: "Which big economies have grown the least per person since 2000?"
    a: "Output per person fell 30% in the United Arab Emirates, where the population grew faster than the economy. Italy grew just 7%."
---

Among today's 30 biggest economies, output per person after inflation has grown most in China since 2000: up
549%. India (+256%) and Taiwan (+174%)
come next, while 3 of the 30 grew by less than 20% in 26 years.

```chart
type: bar
title: "Growth in real GDP per person, 2000–2026"
subtitle: "% change after inflation, 30 biggest economies"
suffix: "%"
source: "Dotwisee calculation from IMF World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/NGDP_RPCH@WEO"
data:
  - ["China", 549]
  - ["India", 256]
  - ["Taiwan", 174]
  - ["Poland", 161]
  - ["Turkey", 152]
  - ["Indonesia", 152]
  - ["Ireland", 134]
  - ["South Korea", 119]
  - ["Russia", 116]
  - ["Singapore", 112]
  - ["Israel", 49]
  - ["Brazil", 46]
  - ["United States", 43]
  - ["Australia", 35]
  - ["Sweden", 35]
  - ["Germany", 28]
  - ["Netherlands", 28]
  - ["Switzerland", 27]
  - ["Belgium", 27]
  - ["United Kingdom", 26]
  - ["Spain", 25]
  - ["Norway", 25]
  - ["Japan", 23]
  - ["Saudi Arabia", 23]
  - ["Canada", 22]
  - ["Argentina", 21]
  - ["France", 20]
  - ["Mexico", 8]
  - ["Italy", 7]
  - ["United Arab Emirates", -30]
```

- 10 of the 30 economies at least doubled their real output per person.
- In the United States it grew 43%.
- Italy (+7%) and Mexico grew least among those that grew at all.
- In the United Arab Emirates, output per person fell 30% because its population grew 265%,
  far faster than its economy.

## How we made this

The IMF does not publish real GDP per person for every country, so we computed it. We chained the IMF's real GDP growth
rates (`NGDP_RPCH`) from 2001 to 2026 into an index, then divided by population growth over the same years (IMF
`LP`). Data were downloaded from the IMF DataMapper API on 20 December 2026; 2026 values are IMF estimates. We show the
30 largest economies by 2026 GDP in US dollars that have the full series. Figures are rounded to whole percentages.

The code is in `data/income-per-person-growth-since-2000/` in our repository. Data: © International Monetary Fund, used with attribution under the IMF's copyright and usage terms.
