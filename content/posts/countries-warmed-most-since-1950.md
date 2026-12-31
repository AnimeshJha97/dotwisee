---
title: "The Countries That Warmed the Most Since the 1950s"
date: "2026-12-20"
updated: "2026-12-31"
checked: "2026-12-31"
summary: "The world warmed 1.1°C between the 1950s and 2017–2026. Saudi Arabia and South Sudan warmed most, 2.8°C, among 93 countries of 10M+ people."
tags: ["climate", "countries"]
region: "global"
kind: "history"
dataYear: 2026
sources: ["https://ourworldindata.org/grapher/annual-temperature-anomalies", "https://ourworldindata.org/grapher/country-level-monthly-temperature-anomalies", "https://climate.copernicus.eu/climate-reanalysis"]
related: ["hottest-years-2026", "biggest-co2-emitters-2025", "cumulative-co2-emissions-1750-2025", "wildfire-area-burned-2026"]
faq:
  - q: "How much has the world warmed since the 1950s?"
    a: "The world's average surface temperature was 1.1°C higher in 2017–2026 than in the 1950s. Land warms faster than the oceans, so most countries warmed more than that."
  - q: "Which country has warmed the least?"
    a: "Australia warmed the least of the 93 countries with 10 million or more people, by 0.5°C since the 1950s."
---

The world's average surface temperature in the decade to 2026 was 1.1°C higher than in the 1950s. Land warms
faster than the oceans, so most countries warmed more than that: of 93 countries with 10 million or more
people, 83 warmed faster than the world average, and Saudi Arabia and South Sudan warmed the most, by
2.8°C.

```chart
type: bar
title: "Warming since the 1950s"
subtitle: "Average temperature 2017–2026 minus 1950–1959, °C, countries with 10M+ people. 2026 is January to November"
suffix: "°C"
decimals: 1
source: "Copernicus ERA5 via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/annual-temperature-anomalies"
data:
  - ["Saudi Arabia", 2.8]
  - ["South Sudan", 2.8]
  - ["Algeria", 2.6]
  - ["Iran", 2.6]
  - ["Tunisia", 2.6]
  - ["Kazakhstan", 2.6]
  - ["Iraq", 2.5]
  - ["Ukraine", 2.5]
  - ["Morocco", 2.4]
  - ["Russia", 2.4]
  - ["Uzbekistan", 2.4]
  - ["Yemen", 2.3]
  - ["Niger", 2.3]
  - ["Afghanistan", 2.3]
  - ["Mali", 2.2]
  - ["North Korea", 2.2]
  - ["Ethiopia", 2.1]
  - ["Guatemala", 2.1]
  - ["Jordan", 2.1]
  - ["Poland", 2.1]
  - ["Czechia", 2.1]
  - ["Spain", 2.1]
  - ["Uganda", 2.1]
  - ["United Arab Emirates", 2.1]
  - ["Chad", 2.0]
  - ["Romania", 2.0]
  - ["Sudan", 2.0]
  - ["Tajikistan", 2.0]
  - ["Germany", 2.0]
  - ["Belgium", 2.0]
```

- 60 of the 93 countries warmed by 1.5°C or more.
- The Middle East, North Africa and Central Asia fill much of the top of the list; Europe's fast warmers include
  Ukraine, Poland, Czechia, Spain, Romania, Germany and Belgium.
- Algeria, Iran, Tunisia and Kazakhstan each warmed by 2.6°C.
- The smallest rise among these countries was Australia's, at 0.5°C.

## How we made this

We used each country's temperature anomaly (°C against the 1991–2020 average) from the Copernicus ERA5 reanalysis, as
published by Our World in Data and checked on 31 December 2026. For each country we took the average of 2017–2026 and
subtracted the average of 1950–1959; ten-year averages smooth out single unusual years. December 2026 is not published
yet, so 2026 is the average of its January to November anomalies. We kept countries with at least 10 million people in
2026 (UN World Population Prospects via OWID) so the list is not filled by small islands and city-states. The world
figure includes the oceans.

Contains modified Copernicus Climate Change Service information. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in
`data/countries-warmed-most-since-1950/`.
