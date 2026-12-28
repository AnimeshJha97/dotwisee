---
title: "The Countries That Warmed the Most Since the 1950s"
date: "2026-12-20"
summary: "The world warmed 1.1°C between the 1950s and 2016–2025. Saudi Arabia and South Sudan warmed most, 2.8°C, among 93 countries of 10M+ people."
tags: ["climate", "countries"]
region: "global"
kind: "history"
dataYear: 2025
sources: ["https://ourworldindata.org/grapher/annual-temperature-anomalies", "https://climate.copernicus.eu/climate-reanalysis"]
related: ["hottest-years-2026", "biggest-co2-emitters-2025", "cumulative-co2-emissions-1750-2025", "wildfire-area-burned-2026"]
faq:
  - q: "How much has the world warmed since the 1950s?"
    a: "The world's average surface temperature was 1.1°C higher in 2016–2025 than in the 1950s. Land warms faster than the oceans, so most countries warmed more than that."
  - q: "Which country has warmed the least?"
    a: "Australia warmed the least of the 93 countries with 10 million or more people, by 0.5°C since the 1950s."
---

The world's average surface temperature in the decade to 2025 was 1.1°C higher than in the 1950s. Land warms
faster than the oceans, so most countries warmed more than that: of 93 countries with 10 million or more
people, 84 warmed faster than the world average, and Saudi Arabia and South Sudan warmed the most, by
2.8°C.

```chart
type: bar
title: "Warming since the 1950s"
subtitle: "Average temperature 2016–2025 minus 1950–1959, °C, countries with 10M+ people"
suffix: "°C"
decimals: 1
source: "Copernicus ERA5 via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/annual-temperature-anomalies"
data:
  - ["Saudi Arabia", 2.8]
  - ["South Sudan", 2.8]
  - ["Algeria", 2.6]
  - ["Iran", 2.5]
  - ["Ukraine", 2.5]
  - ["Iraq", 2.5]
  - ["Tunisia", 2.5]
  - ["Kazakhstan", 2.4]
  - ["Russia", 2.3]
  - ["Morocco", 2.3]
  - ["Yemen", 2.3]
  - ["Niger", 2.3]
  - ["Afghanistan", 2.3]
  - ["Uzbekistan", 2.3]
  - ["Mali", 2.2]
  - ["North Korea", 2.2]
  - ["Poland", 2.1]
  - ["Jordan", 2.1]
  - ["Guatemala", 2.1]
  - ["Ethiopia", 2.1]
  - ["Czechia", 2.1]
  - ["Uganda", 2.0]
  - ["Romania", 2.0]
  - ["Turkey", 2.0]
  - ["United Arab Emirates", 2.0]
  - ["Syria", 2.0]
  - ["Chad", 2.0]
  - ["Sudan", 2.0]
  - ["Spain", 2.0]
  - ["Germany", 2.0]
```

- 58 of the 93 countries warmed by 1.5°C or more.
- The Middle East, North Africa and Central Asia fill much of the top of the list; Europe's fast warmers include
  Ukraine, Poland, Czechia, Romania, Spain and Germany.
- Algeria is third at 2.6°C.
- The smallest rise among these countries was Australia's, at 0.5°C.

## How we made this

We used each country's yearly temperature anomaly (°C against the 1991–2020 average) from the Copernicus ERA5
reanalysis, as published by Our World in Data and downloaded on 20 December 2026. For each country we took the average
of 2016–2025 and subtracted the average of 1950–1959; ten-year averages smooth out single unusual years. We kept
countries with at least 10 million people in 2025 (UN World Population Prospects via OWID) so the list is not filled by
small islands and city-states. The world figure includes the oceans.

Contains modified Copernicus Climate Change Service information. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in
`data/countries-warmed-most-since-1950/`.
