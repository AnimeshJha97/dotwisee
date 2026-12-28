---
title: "Ranked: The Fastest-Growing Big Economies in 2026"
date: "2026-12-20"
summary: "Among the world's 30 largest economies, Taiwan grows fastest in 2026 at 10.7%, more than three times the world's 3.1%. Three of the 30 shrink."
tags: ["money", "countries"]
region: "global"
kind: "current"
dataYear: 2026
sources: ["https://www.imf.org/external/datamapper/NGDP_RPCH@WEO", "https://www.imf.org/external/datamapper/NGDPD@WEO"]
related: ["biggest-economies-2026", "income-per-person-growth-since-2000", "biggest-economies-2031", "inflation-by-country-2026"]
faq:
  - q: "Which big economy is growing the fastest in 2026?"
    a: "Taiwan is growing the fastest of the world's 30 largest economies in 2026, at 10.7%. India is second at 7%."
  - q: "Which big economies are shrinking in 2026?"
    a: "Three of the 30 largest economies shrink in 2026: the United Arab Emirates (-3.9%), Saudi Arabia (-3.3%) and Ireland (-1.0%)."
  - q: "How fast is the world economy growing?"
    a: "The IMF estimates that the world economy grows 3.1% in 2026. Only 8 of the 30 biggest economies grow faster than that."
---

Of the world's 30 largest economies, Taiwan is set to grow the fastest in 2026, with real GDP up 10.7% according to
the IMF, more than three times the world rate of 3.1%. Growth is fastest in Asia: Taiwan, India, Indonesia, Singapore
and China take five of the top six places.

```chart
type: bar
title: "Real GDP growth in 2026"
subtitle: "30 largest economies, % change from 2025, IMF estimates"
suffix: "%"
decimals: 1
source: "IMF, World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/NGDP_RPCH@WEO"
data:
  - ["Taiwan", 10.7]
  - ["India", 7]
  - ["Indonesia", 5.1]
  - ["Singapore", 5]
  - ["China", 4.5]
  - ["Israel", 4.5]
  - ["Poland", 3.4]
  - ["South Korea", 3.3]
  - ["Turkey", 2.7]
  - ["Spain", 2.5]
  - ["Sweden", 2.5]
  - ["United States", 2.3]
  - ["Brazil", 2.2]
  - ["Argentina", 2.1]
  - ["Australia", 1.9]
  - ["Switzerland", 1.9]
  - ["Mexico", 1.5]
  - ["Netherlands", 1.5]
  - ["Norway", 1.5]
  - ["Germany", 1.3]
  - ["United Kingdom", 1.3]
  - ["Canada", 1.1]
  - ["Russia", 0.9]
  - ["Italy", 0.8]
  - ["Japan", 0.7]
  - ["Belgium", 0.7]
  - ["France", 0.4]
  - ["Ireland", -1]
  - ["Saudi Arabia", -3.3]
  - ["United Arab Emirates", -3.9]
```

- Only 8 of the 30 biggest economies grow faster than the world average of 3.1% this year.
- The United States grows 2.3% and China 4.5%.
- Most rich economies are in the slow lane: the UK and Germany grow 1.3%, Japan 0.7% and France 0.4%. Eight of the 30
  grow less than 1%.
- Three economies shrink: Ireland (-1.0%), Saudi Arabia (-3.3%) and the United Arab Emirates (-3.9%). The IMF expects
  both Gulf economies to bounce back in 2027.

```chart
type: line
title: "Real GDP growth, 2015–2026"
subtitle: "% change on the previous year, IMF estimates for recent years"
suffix: "%"
decimals: 1
source: "IMF, World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/NGDP_RPCH@WEO"
x: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]
series:
  - name: India
    values: [8, 8.3, 6.8, 6.5, 3.9, -5.8, 9.7, 7.6, 7.3, 7.2, 7.8, 7]
  - name: China
    values: [7, 6.8, 6.9, 6.8, 6.1, 2.3, 8.6, 3.1, 5.4, 5, 5, 4.5]
  - name: United States
    values: [2.9, 1.8, 2.5, 3, 2.6, -2.1, 6.3, 2.4, 2.9, 3, 2.3, 2.3]
  - name: World
    values: [3.5, 3.2, 3.9, 3.6, 3, -2.7, 6.7, 3.8, 3.3, 3.5, 3.5, 3.1]
```

## How we made this

Growth figures are the IMF's real GDP growth series (`NGDP_RPCH`, annual % change at constant prices) from the World
Economic Outlook, downloaded from the IMF DataMapper API on 20 December 2026. Because 2026 is not over yet, the 2026
values are IMF estimates and may be revised.

To choose the 30 countries, we ranked every country (not regional groups) by its 2026 GDP in current US dollars
(`NGDPD`) and kept the 30 largest. "World" is the IMF's world aggregate. Values are rounded to one decimal place.
The IMF reports India's figures by fiscal year (April to March), so India's "2026" is the year starting April 2026.

The code that downloads the data and computes every number is in `data/fastest-growing-economies-2026/` in our
repository. Data: © International Monetary Fund, used with attribution under the IMF's copyright and usage terms.
