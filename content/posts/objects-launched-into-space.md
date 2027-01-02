---
title: "Countries That Launched the Most into Space (2027 Update)"
date: "2026-12-20"
updated: "2027-01-02"
summary: "4,510 objects were launched into space in 2025, a record. The United States launched 3,708 of them (82%), mostly satellites, 9.9 times China's 374."
scene: "rocket"
poster: "Who Launches the Most?"
tags: ["tech", "countries"]
region: "global"
kind: "current"
dataYear: 2025
checked: "2027-01-02"
sources: ["https://ourworldindata.org/grapher/yearly-number-of-objects-launched-into-outer-space", "https://www.unoosa.org/oosa/osoindex/search-ng.jspx"]
related: ["objects-in-space", "ai-models-by-country", "military-spending-by-country"]
faq:
  - q: "How many satellites and other objects were launched in 2025?"
    a: "4,510 objects were launched into space in 2025, up from 2,849 in 2024."
  - q: "Which country launched the most objects into space in 2025?"
    a: "The United States launched the most, 3,708 objects or 82% of the world total. China launched 374 and Russia 89."
---
4,510 objects were launched into space in 2025, up from 2,849 in 2024 and 222
in 2015. The United States accounted for 3,708 of them, 82% of the world total,
followed by China (374) and Russia (89).

```chart
type: bar
title: "Objects launched into space, 2025"
subtitle: "Satellites, probes, crewed spacecraft and space station parts, by the country that registered them"
highlight: []
source: "UN Office for Outer Space Affairs via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/yearly-number-of-objects-launched-into-outer-space"
data:
  - ["United States", 3708]
  - ["China", 374]
  - ["Russia", 89]
  - ["Italy", 30]
  - ["Japan", 30]
  - ["France", 25]
  - ["South Korea", 22]
  - ["Germany", 20]
  - ["Turkey", 20]
  - ["Finland", 17]
  - ["Spain", 17]
  - ["Luxembourg", 14]
  - ["United Arab Emirates", 13]
  - ["Australia", 12]
  - ["Taiwan", 10]
  - ["United Kingdom", 10]
  - ["Israel", 9]
  - ["Poland", 8]
  - ["India", 7]
  - ["Canada", 6]
  - ["Greece", 5]
  - ["Rwanda", 5]
  - ["Iran", 4]
  - ["Uruguay", 4]
  - ["Czechia", 3]
  - ["Norway", 3]
  - ["Pakistan", 3]
  - ["Singapore", 3]
  - ["Belarus", 2]
  - ["Bulgaria", 2]
```

- 47 countries registered at least one launched object in 2025; 12 of them launched exactly one.
- All countries other than the United States together launched 802 objects.
- Yearly launches have grown about 20 times since 2015, driven by large constellations of small internet satellites.
- Smaller countries such as Finland, Luxembourg and Rwanda appear because companies or agencies there register their own satellites.

## One country, and mostly one kind of satellite

```chart
type: line
title: "Objects launched each year"
subtitle: "Number of objects, world and United States"
source: "UNOOSA, via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/yearly-number-of-objects-launched-into-outer-space"
x: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
series:
  - name: "World"
    values: [222, 221, 456, 452, 586, 1274, 1814, 2479, 2903, 2849, 4510]
  - name: "United States"
    values: [105, 105, 286, 191, 362, 984, 1232, 1936, 2233, 2261, 3708]
```

In 2015 the United States launched 105 objects, 47% of the world total. In 2025 it launched 3,708, or 82%. Most of that growth comes from
internet satellites, which are small, built in series and launched by the dozen on one rocket.

The jump from 2024 to 2025 was the largest ever in one year: 1,661 more objects than the year before. It followed a pause, since 2024 had been slightly below
2023 (2,849 against 2,903).

## The rest of the world is growing too

```chart
type: column
title: "Launches outside the United States"
subtitle: "Objects launched by all other countries together"
sort: none
highlight: []
source: "UNOOSA, via Our World in Data; Dotwisee calculation"
sourceUrl: "https://ourworldindata.org/grapher/yearly-number-of-objects-launched-into-outer-space"
note: "Selected years."
data:
  - ["2010", 85]
  - ["2015", 117]
  - ["2020", 290]
  - ["2024", 588]
  - ["2025", 802]
```

The American numbers are so large that they hide everyone else. Without them, the world went from 117 objects in 2015 to 290 in 2020 and 802 in
2025. That is almost seven times as many in ten years.

China went from 38 to 374, and it is building internet networks of its own. Russia went from 27 to 89. Italy and Japan each reached 30, France 25 and South
Korea 22. In 2010 only 19 countries registered an object. In 2025 there were 47.

## Why so many small countries appear

A satellite used to be a government project costing hundreds of millions. Today a university or a start-up can build one the size of a shoebox and buy a place on
someone else's rocket. That is how countries with no rockets of their own end up in this list. Registration follows the owner or operator, not the launch
site.

## The costs of a crowded sky

More satellites bring real benefits: internet in remote places, better weather forecasts, faster help after disasters. They also bring
problems that did not matter when there were a few hundred. Operators must steer around each other more often. Astronomers find bright streaks
across their images. And each satellite that burns up at the end of its life leaves a little metal in the upper atmosphere, an effect scientists are only
starting to study.

This data can't settle any of those questions, but it does show how recent they are. More than half of all the objects ever launched have gone up since 2021. For the full
history, see [everything launched since Sputnik](/posts/objects-in-space).

Registration can lag behind launch, so the 2025 total may still rise a little as countries send in their paperwork.

## How we made this

We used the UN Office for Outer Space Affairs (UNOOSA) Online Index of Objects Launched into Outer Space, as published
by Our World in Data (downloaded 20 December 2026). Objects are counted by the country that registered them, and
include satellites, probes, landers, crewed spacecraft and space station modules; launch vehicles and debris are not
counted. Objects registered by international bodies such as the European Space Agency are left out of the country
ranking but included in the world total. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/objects-launched-into-space/`.

The changes over time, counts and extra rankings are our own calculations from the same data. They are worked out by `data/insights/climate_power.py` and saved in `data/objects-launched-into-space/insights.json`.
