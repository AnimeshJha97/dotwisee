---
title: "Military Spending as a Share of GDP, by Country (2025)"
date: "2026-12-20"
summary: "Ukraine put 39.6% of its economy into defence in 2025, by far the most. 62 of 141 countries spent at least 2% of GDP."
tags: ["countries", "money"]
region: "global"
kind: "current"
dataYear: 2025
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/military-expenditure-share-gdp", "https://www.sipri.org/databases/milex"]
related: ["military-spending-by-country-2025", "conflict-deaths-1946-2025", "government-debt-by-country-2026"]
faq:
  - q: "Which country spends the largest share of GDP on its military?"
    a: "Ukraine spends the largest share of GDP on its military, 39.6% in 2025. Algeria (8.8%), Israel (7.8%) and Russia (7.5%) follow."
  - q: "How many countries spend at least 2% of GDP on defence?"
    a: "62 of the 141 countries with data spent 2% of GDP or more on their military in 2025. The typical country spent 1.7%."
---

Measured against the size of their economies, Ukraine spent the most on its military in 2025 by a wide margin:
39.6% of GDP. Next come Algeria (8.8%), Israel (7.8%) and Russia
(7.5%).

```chart
type: bar
title: "Military spending as a share of GDP, 2025"
subtitle: "% of GDP, top 30 countries with 1M+ people"
suffix: "%"
decimals: 1
source: "SIPRI via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/military-expenditure-share-gdp"
data:
  - ["Ukraine", 39.6]
  - ["Algeria", 8.8]
  - ["Israel", 7.8]
  - ["Russia", 7.5]
  - ["Saudi Arabia", 6.5]
  - ["Azerbaijan", 6.5]
  - ["Armenia", 6.1]
  - ["Oman", 5.7]
  - ["Kuwait", 4.7]
  - ["Jordan", 4.6]
  - ["Poland", 4.5]
  - ["Mali", 3.9]
  - ["Latvia", 3.6]
  - ["Morocco", 3.5]
  - ["South Sudan", 3.4]
  - ["Estonia", 3.4]
  - ["Burkina Faso", 3.3]
  - ["Norway", 3.3]
  - ["Denmark", 3.3]
  - ["Burundi", 3.2]
  - ["Colombia", 3.2]
  - ["Chad", 3.2]
  - ["United States", 3.1]
  - ["Botswana", 3.1]
  - ["Bahrain", 3.1]
  - ["Lithuania", 3.1]
  - ["Singapore", 3.0]
  - ["Greece", 3.0]
  - ["Kyrgyzstan", 2.9]
  - ["Pakistan", 2.9]
```

- 62 of the 141 countries spent 2% of GDP or more, NATO's long-standing target, and
  8 spent 5% or more.
- The typical (median) country spent 1.7% of GDP.
- The United States spent 3.1%, China 1.7% and Germany 2.3%.
- Poland, at 4.5%, spends the largest share of any EU country.

## How we made this

The data is SIPRI's Military Expenditure Database (April 2026 release), as published by Our World in Data and downloaded
on 20 December 2026. It divides each country's military spending by its GDP. We kept countries with at least 1 million
people in 2025 (UN population via OWID), 141 in all. Some figures are SIPRI estimates. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in
`data/military-spending-share-of-gdp-2025/`.
