---
title: "Where the World's Refugees Come From (2025)"
date: "2026-12-20"
summary: "28.3 million people were refugees in 2025. Almost half came from just three countries: Ukraine (5.2M), Syria (4.9M) and Sudan (2.8M)."
tags: ["people", "countries"]
region: "global"
kind: "current"
dataYear: 2025
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/refugee-population-by-country-or-territory-of-origin", "https://www.unhcr.org/refugee-statistics/"]
related: ["countries-hosting-most-refugees-2025", "conflict-deaths-1946-2025", "where-migrants-live-1990-2024"]
faq:
  - q: "Which country do most refugees come from?"
    a: "Ukraine is the largest country of origin, with 5,224,131 refugees in 2025. Syria (4,865,764) and Sudan (2,820,737) follow."
  - q: "Is the number of refugees rising?"
    a: "Not since 2023. The number peaked at 31.4 million in 2023 and fell to 28.3 million in 2025, but that is still nearly three times the 10.2 million of 2010."
---
28.3 million people were living as refugees outside their home country in 2025, according to UNHCR. 46% of
them came from three countries: Ukraine (5,224,131), Syria (4,865,764) and
Sudan (2,820,737).

```chart
type: bar
title: "Refugees by country of origin, 2025"
subtitle: "Number of refugees, the 30 largest countries of origin"
compact: true
highlight: []
source: "UNHCR via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/refugee-population-by-country-or-territory-of-origin"
data:
  - ["Ukraine", 5224131]
  - ["Syria", 4865764]
  - ["Sudan", 2820737]
  - ["Afghanistan", 2671560]
  - ["South Sudan", 2386499]
  - ["Myanmar", 1524378]
  - ["Democratic Republic of Congo", 1176489]
  - ["Somalia", 892037]
  - ["Central African Republic", 674222]
  - ["Eritrea", 554891]
  - ["Mali", 519738]
  - ["Nigeria", 478150]
  - ["Venezuela", 417010]
  - ["Burkina Faso", 351209]
  - ["Burundi", 318291]
  - ["Iraq", 270671]
  - ["Rwanda", 244415]
  - ["Haiti", 180702]
  - ["Western Sahara", 174607]
  - ["Ethiopia", 164215]
  - ["Iran", 157912]
  - ["China", 153962]
  - ["Turkey", 149405]
  - ["Sri Lanka", 148369]
  - ["Cameroon", 140366]
  - ["Azerbaijan", 130983]
  - ["Russia", 99360]
  - ["Honduras", 94449]
  - ["Pakistan", 90497]
  - ["Niger", 85591]
```

```chart
type: column
title: "Refugees worldwide, 2010–2025"
subtitle: "Millions, counted by country of origin"
suffix: "M"
decimals: 1
sort: "none"
source: "UNHCR via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/refugee-population-by-country-or-territory-of-origin"
data:
  - ["2010", 10.2]
  - ["2011", 10.1]
  - ["2012", 10.2]
  - ["2013", 11.5]
  - ["2014", 14.2]
  - ["2015", 15.9]
  - ["2016", 16.9]
  - ["2017", 19.6]
  - ["2018", 20.0]
  - ["2019", 20.1]
  - ["2020", 20.4]
  - ["2021", 21.1]
  - ["2022", 29.2]
  - ["2023", 31.4]
  - ["2024", 30.7]
  - ["2025", 28.3]
```

- The number of refugees has nearly tripled since 2010 (10.2 million), peaking at 31.4 million in 2023. It fell to 28.3 million in 2025.
- Ten countries account for 81% of all refugees.
- Relative to population, South Sudan (195.8 per 1,000 people still at home) and Syria (189.9) have lost the largest share of their people.
- These figures do not include the many more people displaced inside their own country, or Palestinian refugees under UNRWA's mandate.

## How we made this

We used UNHCR's refugee statistics by country of origin, as published by Our World in Data (downloaded 20 December
2026). The count covers refugees and people in refugee-like situations under UNHCR's mandate. Totals are the sum over
all countries of origin. Per-person figures divide refugees by the population of the origin country (UN estimates),
for countries with more than one million people. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/where-refugees-come-from-2025/`.
