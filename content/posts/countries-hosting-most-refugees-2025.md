---
title: "The Countries Hosting the Most Refugees (2025)"
date: "2026-12-20"
summary: "Germany hosted the most refugees in 2025 (2.7 million), followed by Turkey and Uganda. Lebanon hosts the most for its size: 91.5 refugees per 1,000 people."
tags: ["people", "countries"]
region: "global"
kind: "current"
dataYear: 2025
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/refugee-population-by-country-or-territory-of-asylum", "https://www.unhcr.org/refugee-statistics/"]
related: ["where-refugees-come-from-2025", "where-migrants-live-1990-2024", "conflict-deaths-1946-2025"]
faq:
  - q: "Which country hosts the most refugees per person?"
    a: "Lebanon hosts the most refugees for its size, with 91.5 per 1,000 residents in 2025. Libya (74.1) and Chad (71.5) come next."
  - q: "How many refugees are there in the world?"
    a: "28.4 million refugees were living in 176 host countries in 2025, down from 30.9 million in 2024."
---
Germany hosted 2,655,191 refugees in 2025, more than any other country, followed by Turkey
(2,390,414) and Uganda (1,936,719). In total 28.4 million refugees were living
in 176 host countries.

```chart
type: bar
title: "Refugees hosted, 2025"
subtitle: "Number of refugees living in each country, the 30 largest hosts"
compact: true
highlight: []
source: "UNHCR via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/refugee-population-by-country-or-territory-of-asylum"
data:
  - ["Germany", 2655191]
  - ["Turkey", 2390414]
  - ["Uganda", 1936719]
  - ["Chad", 1502263]
  - ["Bangladesh", 1178038]
  - ["Pakistan", 1159038]
  - ["Ethiopia", 1010466]
  - ["Poland", 990469]
  - ["Sudan", 809816]
  - ["France", 788419]
  - ["Iran", 770514]
  - ["Kenya", 617125]
  - ["South Sudan", 601818]
  - ["United Kingdom", 581072]
  - ["Libya", 552523]
  - ["Lebanon", 535168]
  - ["Spain", 511079]
  - ["Democratic Republic of Congo", 503732]
  - ["United States", 457647]
  - ["Jordan", 436226]
  - ["Canada", 416028]
  - ["Cameroon", 408613]
  - ["Czechia", 395559]
  - ["Niger", 385986]
  - ["Iraq", 322345]
  - ["Mauritania", 301490]
  - ["Mali", 286715]
  - ["Austria", 286651]
  - ["Netherlands", 283935]
  - ["Brazil", 278966]
```

- Relative to population, Lebanon hosts the most: 91.5 refugees per 1,000 residents, then Libya (74.1) and Chad (71.5).
- Refugees are spread more widely than their origins: the top ten hosts hold 51% of all refugees.
- Most hosts are neighbours of a crisis: Chad and Uganda take in people from Sudan, South Sudan and DR Congo, and Poland and Germany host many Ukrainians.
- The world total fell from 30.9 million in 2024 to 28.4 million in 2025.

## How we made this

We used UNHCR's refugee statistics by country of asylum, as published by Our World in Data (downloaded 20 December 2026).
The count covers refugees and people in refugee-like situations under UNHCR's mandate; asylum seekers still waiting for
a decision and Palestinian refugees under UNRWA's mandate are not included. Per-person figures use UN population
estimates, for countries with more than one million people. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/countries-hosting-most-refugees-2025/`.
