---
title: "Measles Is Back: Cases Worldwide, 1980 to 2024"
date: "2026-12-20"
summary: "Countries reported 675,533 measles cases in 2024, 5.5 times the 123,152 of 2021. DR Congo alone reported 311,500."
tags: ["people", "countries"]
region: "global"
kind: "history"
dataYear: 2024
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/reported-cases-of-measles", "https://immunizationdata.who.int/"]
related: ["childhood-vaccination-rates-2025", "child-mortality-1950-2024", "healthcare-spending-per-person-2000-2023"]
faq:
  - q: "Which country has the most measles cases?"
    a: "The Democratic Republic of Congo reported the most measles cases in 2024, 311,500. Iraq was second with 32,494."
  - q: "Are measles cases rising?"
    a: "Yes, compared with recent years. Reported cases rose from 123,152 in 2021 to 675,533 in 2024, though that is still 82% below 1980."
---
Countries reported 675,533 measles cases to the WHO in 2024, up from a low of 123,152 in 2021.
That is still 82% below the 3,852,242 cases of 1980, before vaccination spread
around the world.

```chart
type: bar
title: "Reported measles cases, 2024"
subtitle: "The 30 countries with the most reported cases"
highlight: []
source: "WHO via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/reported-cases-of-measles"
data:
  - ["Democratic Republic of Congo", 311500]
  - ["Iraq", 32494]
  - ["Ethiopia", 31044]
  - ["Kazakhstan", 28147]
  - ["Romania", 25505]
  - ["Pakistan", 24709]
  - ["Russia", 22455]
  - ["Uzbekistan", 20940]
  - ["Azerbaijan", 18584]
  - ["India", 18530]
  - ["Nigeria", 14999]
  - ["Kyrgyzstan", 14380]
  - ["Afghanistan", 9769]
  - ["Thailand", 8202]
  - ["Bosnia and Herzegovina", 7957]
  - ["Vietnam", 7854]
  - ["Chad", 6978]
  - ["Indonesia", 6328]
  - ["Yemen", 5992]
  - ["Burkina Faso", 4397]
  - ["Philippines", 3844]
  - ["Malaysia", 3791]
  - ["United Kingdom", 3426]
  - ["South Sudan", 3114]
  - ["Burundi", 2741]
  - ["Niger", 2362]
  - ["Uganda", 2180]
  - ["Ghana", 1944]
  - ["Cote d'Ivoire", 1872]
  - ["Somalia", 1529]
```

```chart
type: line
title: "Reported measles cases worldwide, 1980–2024"
subtitle: "Cases reported to the WHO each year"
compact: true
source: "WHO via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/reported-cases-of-measles"
x: [1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987, 1988, 1989, 1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024]
series:
  - name: "World"
    values: [3852242, 4078455, 3623758, 3586101, 3026973, 2819553, 2078696, 1682847, 1663940, 1822390, 1325074, 1370243, 1481192, 1143945, 926808, 720391, 870218, 825673, 694466, 752407, 853479, 849173, 586471, 679856, 513406, 585701, 377576, 285031, 278751, 278637, 343806, 359332, 212376, 275307, 282078, 214808, 132490, 173457, 359295, 873373, 159240, 123152, 206775, 669083, 675533]
```

- The Democratic Republic of Congo reported 311,500 cases, 9.6 times the next country, Iraq (32,494).
- 12 countries reported more than 10,000 cases, including Romania, Russia and Kazakhstan in Europe and Central Asia.
- The ten countries at the top account for 79% of all reported cases.
- Cases dropped to 123,152 in 2021, when lockdowns cut contact, then rose again as missed vaccinations caught up with children.

## How we made this

We used the number of measles cases each country reported to the World Health Organization, as published by Our World
in Data (downloaded 20 December 2026). 2024 is the latest year with reports from most countries. These are reported
cases: the true number is higher, because many cases are never tested or recorded, and reporting quality differs
between countries. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/measles-cases-1980-2024/`.
