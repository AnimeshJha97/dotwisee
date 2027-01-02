---
title: "Military Spending as a Share of GDP (2027 Update)"
date: "2026-12-20"
updated: "2027-01-02"
summary: "Ukraine put 39.6% of its economy into defence in 2025, by far the most. 62 of 141 countries spent at least 2% of GDP."
scene: "navy"
poster: "Who Puts Most Into Defence?"
tags: ["countries", "money"]
region: "global"
kind: "current"
dataYear: 2025
checked: "2027-01-02"
sources: ["https://ourworldindata.org/grapher/military-expenditure-share-gdp", "https://www.sipri.org/databases/milex"]
related: ["military-spending-by-country", "conflict-deaths", "government-debt-by-country"]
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

## Where the burden has grown

```chart
type: bar
title: "The biggest rises since 2015, outside Ukraine"
subtitle: "Change in military spending as a share of GDP, 2015 to 2025, in percentage points"
decimals: 1
highlight: []
source: "SIPRI, via Our World in Data; Dotwisee calculation"
sourceUrl: "https://ourworldindata.org/grapher/military-expenditure-share-gdp"
data:
  - ["Algeria", 3.3]
  - ["Russia", 2.6]
  - ["Israel", 2.5]
  - ["Latvia", 2.5]
  - ["Poland", 2.4]
  - ["Denmark", 2.1]
  - ["Burkina Faso", 2.0]
  - ["Armenia", 1.9]
  - ["Lithuania", 1.9]
  - ["Norway", 1.8]
  - ["Chad", 1.7]
  - ["Mali", 1.5]
```

Ukraine is in a category of its own. It went from 3.8% of GDP in 2015 to 39.6% in 2025, and with outside military aid on top. We left it out
of the chart because no other bar would be readable next to it.

After Ukraine, Algeria had the largest rise, from 5.6% to 8.8%. Then come Russia, Israel and a group of countries around the Baltic Sea: Latvia
(1.1% to 3.6%), Poland (2.1% to 4.5%), Denmark (1.1% to 3.3%) and Lithuania (1.1% to 3.1%). Their governments had cut budgets after the Cold War and
reversed course after 2014, and faster after 2022.

## The 2% line, then and now

In 2015, 41 of 144 countries spent 2% of GDP or more on their military. In 2025 it was 62 of 141. That is a big change in ten
years, but it is not unusual in the long run. In 1990, at the end of the Cold War, 72 of the 112 countries with data were at 2% or above.

Among the European Union countries we have data for, Greece was well above 2% in 2015 and Poland just over it, with Estonia right at the line. By 2025, most of
them had reached it. Ireland, which is not in NATO, is the lowest at 0.2%, and Austria, also outside NATO, spends 1.1%.

## A falling share can mean two things

Saudi Arabia went from 12.6% to 6.5%, Oman from 9.6% to 5.7%, and Iraq from 5.4% to 2.4%. Part of that is lower spending. Part of it is
the other half of the fraction: when the economy grows, or the oil price goes up, the same army becomes a smaller share of GDP. The opposite happens in a
recession, when the share can rise with no new money spent.

That is why we show two measures. The share of GDP says how much of its income a country gives up. The
[total in dollars](/posts/military-spending-by-country) says how much money is on the table. By share, the United States (3.1%) sits below Poland, while
in dollars it spends more than twenty times as much.

## Things to keep in mind

GDP itself is hard to measure in a country at war, so Ukraine's figure is a rough one. The NATO definition also differs from the one used here:
it counts some items that SIPRI leaves out and the reverse, so percentages quoted by NATO can be a few tenths higher or lower. Finally, a few countries, among them North
Korea, do not report enough for an estimate and are missing altogether.

For what wars have cost in lives, see [deaths in armed conflict](/posts/conflict-deaths), and for how much governments owe, see
[government debt](/posts/government-debt-by-country).

## How we made this

The data is SIPRI's Military Expenditure Database (April 2026 release), as published by Our World in Data and downloaded
on 20 December 2026. It divides each country's military spending by its GDP. We kept countries with at least 1 million
people in 2025 (UN population via OWID), 141 in all. Some figures are SIPRI estimates. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in
`data/military-spending-share-of-gdp/`.

The changes over time, counts and extra rankings are our own calculations from the same data, for countries with at least one million people in 2025. They are worked out by `data/insights/climate_power.py` and saved in `data/military-spending-share-of-gdp/insights.json`.
