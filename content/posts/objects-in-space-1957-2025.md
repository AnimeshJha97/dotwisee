---
title: "Everything Humans Have Put in Space, 1957 to 2025"
date: "2026-12-20"
summary: "Humans have launched 24,865 objects into space since Sputnik in 1957. 64% of them went up since 2020, and the United States launched 63% of the total."
tags: ["tech", "countries"]
region: "global"
kind: "history"
dataYear: 2025
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/cumulative-number-of-objects-launched-into-outer-space", "https://www.unoosa.org/oosa/osoindex/search-ng.jspx"]
related: ["objects-launched-into-space-2025", "ai-models-by-country-2026", "military-spending-by-country-2025"]
faq:
  - q: "How many objects have been launched into space?"
    a: "24,865 objects were launched into space between 1957 and 2025. 64% of them went up from 2020 onwards."
  - q: "Which country has launched the most objects into space?"
    a: "The United States has launched the most objects into space, 15,677 since 1957. Russia follows with 3,914 and China with 1,759."
---
Since Sputnik 1 in 1957, 24,865 objects have been launched into space. 15,829 of them,
64%, went up in just the last six years, from 2020 to 2025.

```chart
type: bar
title: "Objects launched into space, 1957–2025"
subtitle: "Total objects launched, by the country that registered them"
highlight: []
source: "UN Office for Outer Space Affairs via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/cumulative-number-of-objects-launched-into-outer-space"
data:
  - ["United States", 15677]
  - ["Russia", 3914]
  - ["China", 1759]
  - ["United Kingdom", 807]
  - ["Japan", 384]
  - ["France", 200]
  - ["India", 163]
  - ["Germany", 158]
  - ["Italy", 128]
  - ["Canada", 118]
  - ["Luxembourg", 109]
  - ["South Korea", 90]
  - ["Spain", 86]
  - ["Australia", 68]
  - ["Israel", 55]
  - ["Uruguay", 53]
  - ["Turkey", 52]
  - ["Finland", 48]
  - ["Belgium", 44]
  - ["Taiwan", 38]
  - ["United Arab Emirates", 36]
  - ["Singapore", 31]
  - ["New Zealand", 27]
  - ["Norway", 27]
  - ["Poland", 26]
  - ["Indonesia", 25]
  - ["Iran", 24]
  - ["Mexico", 20]
  - ["Saudi Arabia", 19]
  - ["Denmark", 16]
```

```chart
type: line
title: "Total objects launched into space, 1957–2025"
subtitle: "Cumulative number, all countries"
source: "UN Office for Outer Space Affairs via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/cumulative-number-of-objects-launched-into-outer-space"
x: [1957, 1958, 1959, 1960, 1961, 1962, 1963, 1964, 1965, 1966, 1967, 1968, 1969, 1970, 1971, 1972, 1973, 1974, 1975, 1976, 1977, 1978, 1979, 1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987, 1988, 1989, 1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
series:
  - name: "World"
    values: [2, 10, 24, 44, 82, 159, 230, 337, 498, 643, 802, 942, 1080, 1210, 1366, 1500, 1638, 1766, 1924, 2082, 2219, 2384, 2508, 2638, 2796, 2941, 3095, 3258, 3423, 3557, 3692, 3837, 3976, 4146, 4283, 4413, 4521, 4644, 4749, 4849, 5001, 5158, 5287, 5408, 5494, 5590, 5678, 5752, 5824, 5919, 6030, 6139, 6264, 6385, 6514, 6648, 6858, 7099, 7321, 7542, 7998, 8450, 9036, 10310, 12124, 14603, 17506, 20355, 24865]
```

- It took until 2020 for the total to pass 10,000. By 2000 there were 5,408, and by 2010 6,385.
- In 2025 alone, 4,510 objects were launched.
- The United States has launched 15,677 objects, Russia 3,914 and China 1,759.
- 47 countries have registered at least one object.

## How we made this

We used the UN Office for Outer Space Affairs (UNOOSA) Online Index of Objects Launched into Outer Space, as published
by Our World in Data (downloaded 20 December 2026). Objects include satellites, probes, landers, crewed spacecraft and
space station parts, counted by the country that registered them. Many are no longer in orbit: they have burned up or
left Earth's orbit. Launch rockets and debris are not counted. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/objects-in-space-1957-2025/`.
