---
title: "Where the World Burned: Area Hit by Wildfires in 2026, by Country"
date: "2026-12-20"
summary: "Wildfires burned 225.4 million hectares worldwide in 2026 up to 10 December. Australia lost the most land to fire (24.77M ha), then DR Congo and Angola."
tags: ["climate", "countries"]
region: "global"
kind: "current"
dataYear: 2026
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/annual-area-burnt-by-wildfires", "https://gwis.jrc.ec.europa.eu/"]
related: ["hottest-years-2026", "countries-warmed-most-since-1950", "wheat-per-hectare-1961-2024"]
faq:
  - q: "Which country had the most land burned by wildfires in 2026?"
    a: "Australia had the most land burned in 2026, 24.77 million hectares up to 10 December. The Democratic Republic of Congo (22.65 million) and Angola (18.81 million) follow."
  - q: "Was 2026 a bad year for wildfires?"
    a: "Not by area. Wildfires burned 225.4 million hectares up to 10 December 2026, the smallest total since records began in 2012. The worst year was 2015."
---
Satellites counted 225.4 million hectares burned by wildfires worldwide in 2026, up to 10 December. That is
the smallest total since records began in 2012, well below the 386.5 million hectare yearly average
of 2012–2025. Australia had the most land burned (24.77 million hectares), followed by
Democratic Republic of Congo (22.65M) and Angola (18.81M).

```chart
type: bar
title: "Area burned by wildfires, 2026 so far"
subtitle: "Million hectares, 1 January to 10 December 2026, the 30 countries with the most burned"
suffix: "M ha"
decimals: 1
highlight: []
source: "Global Wildfire Information System via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/annual-area-burnt-by-wildfires"
data:
  - ["Australia", 24.77]
  - ["Democratic Republic of Congo", 22.65]
  - ["Angola", 18.81]
  - ["Brazil", 14.57]
  - ["South Sudan", 12.85]
  - ["Zambia", 10.92]
  - ["Mozambique", 9.44]
  - ["Indonesia", 9.04]
  - ["Russia", 7.8]
  - ["Central African Republic", 7.71]
  - ["India", 4.38]
  - ["Myanmar", 4.34]
  - ["Nigeria", 4.27]
  - ["Tanzania", 3.94]
  - ["United States", 3.66]
  - ["Guinea", 3.44]
  - ["Venezuela", 3.41]
  - ["China", 3.2]
  - ["Canada", 2.71]
  - ["Chad", 2.7]
  - ["Sudan", 2.69]
  - ["Thailand", 2.68]
  - ["Laos", 2.65]
  - ["Madagascar", 2.64]
  - ["Papua New Guinea", 2.54]
  - ["Ethiopia", 2.53]
  - ["Mali", 2.37]
  - ["Ghana", 2.22]
  - ["Bolivia", 1.98]
  - ["Cameroon", 1.8]
```

```chart
type: column
title: "Area burned by wildfires worldwide each year"
subtitle: "Million hectares (2026 is up to 10 December)"
suffix: "M ha"
sort: "none"
source: "Global Wildfire Information System via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/annual-area-burnt-by-wildfires"
data:
  - ["2012", 437.7]
  - ["2013", 388.0]
  - ["2014", 406.3]
  - ["2015", 443.5]
  - ["2016", 416.1]
  - ["2017", 411.8]
  - ["2018", 329.7]
  - ["2019", 407.5]
  - ["2020", 408.7]
  - ["2021", 384.2]
  - ["2022", 364.1]
  - ["2023", 397.0]
  - ["2024", 350.7]
  - ["2025", 265.4]
  - ["2026", 225.4]
```

- Africa accounts for 124.8 million hectares, 55% of the world's burned area.
- The three countries at the top make up 29% of the world total, and the top 30 make up 88%.
- The worst year on record was 2015. 2026 will stay the lowest even after the last weeks of December are added, unless they bring an exceptional fire season.
- Most of this is savanna and grassland fire in the tropics, not the forest fires that make headlines in North America and Europe.

## How we made this

We used the Global Wildfire Information System (GWIS) estimates of area burned, detected from MODIS and VIIRS
satellite images, as published by Our World in Data (data last updated 10 December 2026, downloaded 20 December 2026).
The 2026 figure covers 1 January to 10 December, so it will grow a little before the year ends. We ranked all
248 countries and territories and show the top 30. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/wildfire-area-burned-2026/`.
