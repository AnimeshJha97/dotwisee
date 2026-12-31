---
title: "Ranked: Unemployment Rate by Country (2026)"
date: "2026-12-20"
summary: "Among 30 big economies, Spain has the highest unemployment in 2026 at 9.8% and Thailand the lowest at 1.0%. Rich-world joblessness is 4.7%."
tags: ["careers", "money"]
region: "global"
kind: "current"
dataYear: 2026
checked: "2026-12-31"
sources: ["https://www.imf.org/external/datamapper/LUR@WEO"]
related: ["unemployment-1990-vs-2026", "women-in-the-workforce-2025", "fastest-growing-economies-2026", "labor-productivity-per-hour-1950-2023"]
faq:
  - q: "Which big economy has the highest unemployment rate?"
    a: "Spain has the highest unemployment rate of 30 large economies in 2026, at 9.8%. Sweden (8.5%) and France (8.4%) follow."
  - q: "Which big economy has the lowest unemployment rate?"
    a: "Thailand has the lowest unemployment rate of the 30, at 1.0% in 2026. Singapore is next at 2.1%."
---

Of 30 large economies, Spain has the highest unemployment rate in 2026 at 9.8% of its workforce, followed by
Sweden (8.5%) and France (8.4%). Thailand (1.0%) and
Singapore (2.1%) have the lowest.

```chart
type: bar
title: "Unemployment rate, 2026"
subtitle: "% of the labour force, 30 large economies, IMF estimates"
suffix: "%"
decimals: 1
source: "IMF, World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/LUR@WEO"
data:
  - ["Spain", 9.8]
  - ["Sweden", 8.5]
  - ["France", 8.4]
  - ["Turkey", 8.2]
  - ["Argentina", 7.6]
  - ["Canada", 6.5]
  - ["Brazil", 6.2]
  - ["Belgium", 6.2]
  - ["Austria", 5.7]
  - ["Italy", 5.6]
  - ["United Kingdom", 5.3]
  - ["China", 5.1]
  - ["India", 5.0]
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
  - ["South Korea", 2.8]
  - ["Mexico", 2.8]
  - ["Japan", 2.5]
  - ["Russia", 2.2]
  - ["Singapore", 2.1]
  - ["Thailand", 1.0]
```

- 16 of the 30 have unemployment below 5%, and none is at 10% or more.
- In rich economies as a group the rate is 4.7%, down from 8.4% in 2010 after the financial crisis.
- The euro area's rate is 6.3%, about half its 2013 level of 12.2%.
- The United States is at 4.2%.

```chart
type: line
title: "Unemployment rate, 2000–2026"
subtitle: "% of the labour force"
suffix: "%"
decimals: 1
source: "IMF, World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/LUR@WEO"
x: [2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]
series:
  - name: "Advanced economies"
    values: [6.2, 6.2, 6.7, 6.9, 6.6, 6.4, 5.9, 5.5, 5.9, 8.1, 8.4, 8.0, 8.1, 8.0, 7.4, 6.7, 6.3, 5.7, 5.1, 4.8, 6.6, 5.6, 4.5, 4.4, 4.6, 4.7, 4.7]
  - name: "Euro area"
    values: [9.1, 8.6, 8.9, 9.3, 9.5, 9.3, 8.5, 7.6, 7.6, 9.6, 10.3, 10.3, 11.6, 12.2, 11.8, 11.0, 10.1, 9.1, 8.2, 7.6, 7.9, 7.7, 6.7, 6.5, 6.4, 6.3, 6.3]
  - name: "United States"
    values: [4.0, 4.7, 5.8, 6.0, 5.5, 5.1, 4.6, 4.6, 5.8, 9.3, 9.6, 8.9, 8.1, 7.4, 6.2, 5.3, 4.9, 4.4, 3.9, 3.7, 8.1, 5.4, 3.7, 3.6, 4.0, 4.3, 4.2]
  - name: "Japan"
    values: [4.7, 5.0, 5.4, 5.2, 4.7, 4.4, 4.1, 3.8, 4.0, 5.1, 5.1, 4.6, 4.3, 4.0, 3.6, 3.4, 3.1, 2.8, 2.4, 2.4, 2.8, 2.8, 2.6, 2.6, 2.5, 2.5, 2.5]
```

## How we made this

Unemployment is the IMF's unemployment rate (`LUR`, % of the labour force) from the World Economic Outlook, downloaded
from the IMF DataMapper API on 20 December 2026. The 2026 values are IMF estimates. The IMF publishes this series for
fewer countries than its other indicators, so we took the largest economies by 2026 GDP in US dollars (`NGDPD`) that
have a 2026 rate, which skips Saudi Arabia and the United Arab Emirates. Countries measure unemployment in
slightly different ways (who counts as looking for work, for example), so small gaps between countries are not
meaningful.

The code is in `data/unemployment-rate-by-country-2026/` in our repository. Data: © International Monetary Fund, used with attribution under the IMF's copyright and usage terms.
