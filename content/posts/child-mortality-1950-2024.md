---
title: "How Far Child Deaths Have Fallen, 1950 to 2024"
date: "2026-12-20"
summary: "In 1950 almost one child in four (24.7%) died before turning five. By 2024 it was 3.7%. Nigeria still loses 11.6% of its children, Japan 0.2%."
tags: ["people", "countries"]
region: "global"
kind: "history"
dataYear: 2024
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/child-mortality", "https://childmortality.org/"]
related: ["childhood-vaccination-rates-2025", "life-expectancy-1950-2023", "births-per-woman-1950-2026", "healthcare-spending-per-person-2000-2023"]
faq:
  - q: "Which country has the highest child mortality rate?"
    a: "Nigeria has the highest child mortality of the 30 most populous countries, with 11.6% of children dying before age five in 2024. Niger (11.1%) and Somalia (10.1%) are also above 10%."
  - q: "How much has child mortality fallen since 1950?"
    a: "Child mortality worldwide fell by 85%, from 24.7% of children in 1950 to 3.7% in 2024."
---
In 1950, 24.7% of children worldwide died before their fifth birthday. By 2024 that had fallen to
3.7%, a drop of 85%. But the gap between countries is still huge:
among the 30 most populous, 11.6% of children in Nigeria die before five, against 0.2% in
Japan.

```chart
type: bar
title: "Child mortality, 2024"
subtitle: "Percent of children who die before age five, the 30 most populous countries"
suffix: "%"
decimals: 1
highlight: []
source: "UN Inter-agency Group for Child Mortality Estimation via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/child-mortality"
data:
  - ["Nigeria", 11.6]
  - ["Democratic Republic of Congo", 9.0]
  - ["Sudan", 6.2]
  - ["Pakistan", 5.6]
  - ["Ethiopia", 4.5]
  - ["Kenya", 3.9]
  - ["Tanzania", 3.7]
  - ["Myanmar", 3.7]
  - ["South Africa", 3.5]
  - ["Bangladesh", 3.1]
  - ["India", 2.7]
  - ["Philippines", 2.7]
  - ["Egypt", 2.2]
  - ["Indonesia", 1.8]
  - ["Vietnam", 1.7]
  - ["Brazil", 1.4]
  - ["Mexico", 1.3]
  - ["Colombia", 1.2]
  - ["Iran", 1.1]
  - ["Turkey", 1.0]
  - ["Thailand", 0.9]
  - ["United States", 0.7]
  - ["China", 0.6]
  - ["Russia", 0.5]
  - ["United Kingdom", 0.5]
  - ["Germany", 0.4]
  - ["France", 0.4]
  - ["Italy", 0.3]
  - ["South Korea", 0.3]
  - ["Japan", 0.2]
```

```chart
type: line
title: "Child mortality worldwide, 1950–2024"
subtitle: "Percent of children who die before age five"
suffix: "%"
decimals: 1
source: "UN Inter-agency Group for Child Mortality Estimation via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/child-mortality"
x: [1950, 1951, 1952, 1953, 1954, 1955, 1956, 1957, 1958, 1959, 1960, 1961, 1962, 1963, 1964, 1965, 1966, 1967, 1968, 1969, 1970, 1971, 1972, 1973, 1974, 1975, 1976, 1977, 1978, 1979, 1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987, 1988, 1989, 1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024]
series:
  - name: "World"
    values: [24.7, 24.3, 23.9, 23.3, 22.8, 22.3, 21.3, 20.5, 19.7, 19.9, 20.2, 18.8, 17.0, 16.2, 15.7, 15.1, 15.1, 15.3, 15.0, 14.6, 14.2, 13.9, 13.7, 13.5, 13.3, 13.1, 12.8, 12.6, 12.3, 11.9, 11.9, 11.6, 11.2, 11.1, 10.9, 10.6, 10.3, 9.9, 10.0, 9.5, 9.4, 9.3, 9.2, 9.1, 8.9, 8.8, 8.6, 8.4, 8.3, 7.9, 7.7, 7.4, 7.1, 6.8, 6.6, 6.2, 6.0, 5.7, 5.5, 5.3, 5.1, 5.0, 4.7, 4.5, 4.4, 4.3, 4.2, 4.1, 4.0, 4.0, 3.9, 4.0, 4.0, 3.8, 3.7]
```

- 6 of these 30 countries are above the world average of 3.7%, most of them in Africa and South Asia.
- Of all countries, Niger (11.1%) and Somalia (10.1%) are also above 10%.
- In Japan (0.2%) and South Korea (0.3%), only a few children in every 1,000 die before turning five.
- Nigeria's rate today is about where the world average was in 1981.

## How we made this

We used the under-five mortality rate from the UN Inter-agency Group for Child Mortality Estimation (UN IGME), combined
with long-run estimates by Gapminder for earlier years, as published by Our World in Data (downloaded 20 December 2026).
The rate is the share of newborns who die before reaching age five. We picked the 30 countries with the largest
populations in 2024. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/child-mortality-1950-2024/`.
