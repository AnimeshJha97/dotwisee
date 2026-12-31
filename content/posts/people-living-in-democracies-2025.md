---
title: "How Many People Live in Democracies? (2025)"
date: "2026-12-20"
summary: "Only 26.5% of the world's people lived in a democracy in 2025, and just 7.5% in a liberal democracy. 73.5% lived under some form of autocracy."
tags: ["countries", "people"]
region: "global"
kind: "current"
dataYear: 2025
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/people-living-in-democracies-autocracies", "https://www.v-dem.net/"]
related: ["electoral-democracy-score-2025", "world-population-by-region-1950-2100", "conflict-deaths-1946-2025"]
faq:
  - q: "What percentage of the world lives in a democracy?"
    a: "26.5% of the world's people, or 2.18 billion, lived in a democracy in 2025. 73.5% lived in an autocracy."
  - q: "When did the share of people living in democracies peak?"
    a: "It peaked in 2001, when 53.5% of the world's people lived in a democracy. The share is now about half of that."
---
In 2025, 2.18 billion people, 26.5% of the world, lived in a democracy. Only 7.5%
lived in a liberal democracy, down from 11.2% a year earlier, while 73.5% lived in
electoral or closed autocracies.

```chart
type: bar
title: "World population by political regime, 2025"
subtitle: "Billions of people"
suffix: "B"
decimals: 2
sort: "none"
source: "V-Dem (Regimes of the World) via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/people-living-in-democracies-autocracies"
data:
  - ["Liberal democracy", 0.62]
  - ["Electoral democracy", 1.56]
  - ["Electoral autocracy", 3.76]
  - ["Closed autocracy", 2.28]
```

```chart
type: line
title: "Share of the world's people under each regime, 1950–2025"
subtitle: "Percent of world population"
suffix: "%"
decimals: 1
source: "V-Dem (Regimes of the World) via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/people-living-in-democracies-autocracies"
x: [1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025]
series:
  - name: "Liberal democracy"
    values: [8.0, 11.1, 10.8, 10.2, 16.9, 16.0, 15.9, 15.9, 15.3, 16.6, 17.4, 17.2, 16.7, 14.9, 13.0, 7.5]
  - name: "Electoral democracy"
    values: [9.5, 23.7, 24.2, 24.9, 17.8, 3.4, 17.7, 17.9, 26.7, 30.8, 35.6, 33.1, 33.4, 37.0, 19.1, 19.0]
  - name: "Electoral autocracy"
    values: [11.0, 13.8, 16.5, 12.5, 10.9, 32.2, 21.0, 18.6, 19.0, 21.9, 17.6, 23.9, 25.7, 24.0, 44.5, 45.8]
  - name: "Closed autocracy"
    values: [71.4, 51.5, 48.6, 52.4, 54.4, 48.4, 45.3, 47.6, 39.0, 30.7, 29.4, 25.8, 24.2, 24.1, 23.4, 27.7]
```

- The share living in democracies peaked at 53.5% in 2001. It is now about half of that.
- Liberal democracies were home to 0.91 billion people in 2024 and 0.62 billion in 2025, after some large countries were reclassified as electoral democracies.
- Closed autocracies, with no real multi-party elections at all, hold 27.7% of the world's people.
- In 1950 only 17.6% of people lived in a democracy.

## How we made this

We used the Regimes of the World classification from the V-Dem project, which sorts every country each year into
closed autocracy, electoral autocracy, electoral democracy or liberal democracy, combined with population figures by
Our World in Data (downloaded 20 December 2026). Shares are of the population covered by the classification. Electoral
democracies hold free and fair multi-party elections; liberal democracies also protect individual rights and limit
the government through courts and parliament. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/people-living-in-democracies-2025/`.
