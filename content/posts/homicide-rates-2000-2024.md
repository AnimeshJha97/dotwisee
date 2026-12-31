---
title: "Homicide Rates by Country, 2000 to 2024"
date: "2026-12-20"
summary: "South Africa has the highest murder rate of the 30 most populous countries with recent data, 43.7 per 100,000 people a year. Japan has the lowest, at 0.2."
tags: ["people", "countries"]
region: "global"
kind: "history"
dataYear: 2024
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/intentional-homicides-per-100000-people", "https://dataunodc.un.org/dp-intentional-homicide-victims"]
related: ["conflict-deaths-1946-2025", "income-inequality-gini-by-country", "life-expectancy-1950-2023"]
faq:
  - q: "Which country has the highest murder rate?"
    a: "South Africa has the highest murder rate of the 30 most populous countries with recent data, at 43.7 per 100,000 people. Counting small nations, Saint Kitts and Nevis is among the highest at 64.2."
  - q: "Is the world's murder rate falling?"
    a: "Yes. The world homicide rate fell from 6.9 per 100,000 people in 2000 to 5.1 in 2024."
---
South Africa records 43.7 murders per 100,000 people a year, the most among the 30 most populous countries
with recent data, followed by Mexico and Colombia (24.9). At the other end, Japan
(0.2) and Indonesia (0.3) have the lowest rates.

```chart
type: bar
title: "Homicide rate, latest year"
subtitle: "Intentional homicides per 100,000 people (latest year 2020–2024), the 30 most populous countries with data"
decimals: 1
highlight: []
source: "UNODC via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/intentional-homicides-per-100000-people"
data:
  - ["South Africa", 43.7]
  - ["Mexico", 24.9]
  - ["Colombia", 24.9]
  - ["Brazil", 19.3]
  - ["Nigeria", 15.7]
  - ["Uganda", 9.0]
  - ["Russia", 7.8]
  - ["United States", 5.8]
  - ["Kenya", 4.9]
  - ["Argentina", 4.5]
  - ["Pakistan", 4.3]
  - ["Philippines", 4.3]
  - ["Afghanistan", 4.0]
  - ["Ukraine", 3.8]
  - ["Tanzania", 3.7]
  - ["Turkey", 3.2]
  - ["India", 2.8]
  - ["Myanmar", 2.6]
  - ["Canada", 2.0]
  - ["France", 1.3]
  - ["Algeria", 1.2]
  - ["United Kingdom", 1.1]
  - ["Germany", 0.9]
  - ["Poland", 0.8]
  - ["Spain", 0.7]
  - ["Italy", 0.6]
  - ["China", 0.5]
  - ["South Korea", 0.5]
  - ["Indonesia", 0.3]
  - ["Japan", 0.2]
```

```chart
type: line
title: "Homicide rate worldwide, 2000–2024"
subtitle: "Intentional homicides per 100,000 people"
decimals: 1
source: "UNODC via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/intentional-homicides-per-100000-people"
x: [2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024]
series:
  - name: "World"
    values: [6.9, 7.0, 7.0, 6.8, 6.6, 6.4, 6.2, 6.1, 6.1, 6.1, 6.1, 6.2, 6.2, 6.1, 6.1, 5.9, 6.0, 5.9, 5.6, 5.4, 5.3, 5.5, 5.3, 5.2, 5.1]
```

- The world rate fell from 6.9 per 100,000 in 2000 to 5.1 in 2024.
- The rate in South Africa is about 9 times the world average.
- The middle of these 30 countries has about 3.2 homicides per 100,000 people.
- The highest rates anywhere are in small Caribbean nations such as Saint Kitts and Nevis (64.2).

## How we made this

We used UNODC's count of victims of intentional homicide per 100,000 people, as published by Our World in Data
(downloaded 20 December 2026). Countries report with different delays, so for each country we used its latest year
from 2020 to 2024. The world figure is UNODC's estimate. Intentional homicide means a death unlawfully caused on
purpose; deaths in wars are not included. We picked the 30 countries with the largest populations that have recent data.
Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/homicide-rates-2000-2024/`.
