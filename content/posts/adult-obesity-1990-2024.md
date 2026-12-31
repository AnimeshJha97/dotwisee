---
title: "Obesity Among Adults, by Country, 1990 to 2024"
date: "2026-12-20"
summary: "16.4% of the world's adults had obesity in 2024, up from 6.1% in 1990. Egypt (42.8%) and the United States (41.8%) top the 30 most populous countries."
tags: ["people", "countries"]
region: "global"
kind: "history"
dataYear: 2024
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/share-of-adults-defined-as-obese", "https://www.who.int/data/gho/data/themes/topics/topic-details/GHO/body-mass-index"]
related: ["meat-per-person-1961-2024", "life-expectancy-1950-2023", "healthcare-spending-per-person-2000-2023", "smoking-rates-2000-2024"]
faq:
  - q: "Which country has the highest obesity rate in the world?"
    a: "American Samoa has the highest adult obesity rate, at 75.8% in 2024, followed by the Cook Islands (72.4%) and Tonga (72.3%). Among the 30 most populous countries, Egypt is highest at 42.8%."
  - q: "Which countries have the lowest obesity rates?"
    a: "Vietnam and Ethiopia have the lowest adult obesity rates of the 30 most populous countries, at 2.5% each. Japan (5.2%) and South Korea (7.5%) are also far below the world average of 16.4%."
  - q: "Is obesity increasing worldwide?"
    a: "Yes. The share of adults with obesity rose from 6.1% in 1990 to 16.4% in 2024, and it went up in every year in between."
---
16.4% of adults worldwide had obesity in 2024, 2.7 times the 6.1% of 1990. Among the
30 most populous countries, the share is highest in Egypt (42.8%), United States (41.8%)
and Mexico (37.4%), and lowest in Vietnam and Ethiopia (2.5%).

```chart
type: bar
title: "Adults with obesity, 2024"
subtitle: "Percent of adults (18+) with a BMI of 30 or more, the 30 most populous countries"
suffix: "%"
decimals: 1
highlight: []
source: "NCD Risk Factor Collaboration / WHO via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/share-of-adults-defined-as-obese"
data:
  - ["Egypt", 42.8]
  - ["United States", 41.8]
  - ["Mexico", 37.4]
  - ["South Africa", 31.3]
  - ["Brazil", 30.9]
  - ["Turkey", 30.5]
  - ["United Kingdom", 29.2]
  - ["Iran", 25.7]
  - ["Colombia", 25.3]
  - ["Germany", 24.5]
  - ["Pakistan", 23.5]
  - ["Russia", 21.2]
  - ["Italy", 17.9]
  - ["Sudan", 16.1]
  - ["Thailand", 15.5]
  - ["France", 12.5]
  - ["Nigeria", 12.1]
  - ["Indonesia", 12.0]
  - ["Tanzania", 10.5]
  - ["Kenya", 10.4]
  - ["Philippines", 9.7]
  - ["China", 9.1]
  - ["Myanmar", 8.3]
  - ["India", 8.0]
  - ["South Korea", 7.5]
  - ["Democratic Republic of Congo", 5.9]
  - ["Bangladesh", 5.7]
  - ["Japan", 5.2]
  - ["Ethiopia", 2.5]
  - ["Vietnam", 2.5]
```

```chart
type: line
title: "Adults with obesity worldwide, 1990–2024"
subtitle: "Percent of adults (18+) with a BMI of 30 or more"
suffix: "%"
decimals: 1
source: "NCD Risk Factor Collaboration / WHO via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/share-of-adults-defined-as-obese"
x: [1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024]
series:
  - name: "World"
    values: [6.1, 6.3, 6.5, 6.7, 6.9, 7.1, 7.3, 7.6, 7.8, 8.1, 8.3, 8.6, 8.9, 9.2, 9.5, 9.8, 10.1, 10.4, 10.7, 11.0, 11.3, 11.6, 12.0, 12.3, 12.6, 13.0, 13.4, 13.7, 14.1, 14.4, 14.8, 15.2, 15.6, 16.0, 16.4]
```

- 13 of these 30 countries are above the world average.
- The highest rates anywhere are in Pacific island nations: American Samoa (75.8%), Cook Islands (72.4%) and Tonga (72.3%).
- Rates in East and Southeast Asia stay low: Vietnam 2.5%, Japan 5.2%, South Korea 7.5%.
- The world rate has risen in every year of the series.

## How we made this

We used WHO estimates of the share of adults aged 18 and over with a body-mass index (BMI) of 30 or more, modelled by the
NCD Risk Factor Collaboration from measured height and weight surveys, as published by Our World in Data (downloaded 20
December 2026). These are crude (not age-standardised) estimates for men and women together. We picked the 30
countries with the largest populations in 2024. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/adult-obesity-1990-2024/`.
