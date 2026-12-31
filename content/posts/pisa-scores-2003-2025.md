---
title: "Where Students Score Best in Maths and Reading (PISA 2025)"
date: "2026-12-20"
summary: "Singapore's 15-year-olds scored 563 in maths in PISA 2025, the best of 86 countries and economies. The OECD average fell to 463, from 487 in 2018."
tags: ["people", "countries"]
region: "global"
kind: "history"
dataYear: 2025
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/pisa-test-score-mean-performance-on-the-mathematics-scale", "https://ourworldindata.org/grapher/pisa-test-score-mean-performance-on-the-reading-scale", "https://www.oecd.org/en/about/programmes/pisa.html"]
related: ["years-in-school-1870-2020", "university-degree-share-1970-2020", "human-development-index-2025"]
faq:
  - q: "Which country has the best PISA scores?"
    a: "Singapore has the best PISA 2025 scores in both maths (563) and reading (535)."
  - q: "Are PISA scores falling?"
    a: "Yes, on average. The OECD average in maths fell 24 points since 2018, to 463. In reading it fell from 485 to 461."
---
Singapore topped the PISA 2025 maths test with a score of 563, ahead of Macao (549)
and Taiwan (546). All six of the top places went to East Asian countries and economies, and the
OECD average dropped to 463, down 24 points since 2018.

```chart
type: bar
title: "PISA maths scores, 2025"
subtitle: "Average score of 15-year-olds, the top 30 of 86 countries and economies"
highlight: []
source: "OECD PISA via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/pisa-test-score-mean-performance-on-the-mathematics-scale"
data:
  - ["Singapore", 563]
  - ["Macao", 549]
  - ["Taiwan", 546]
  - ["Japan", 525]
  - ["South Korea", 522]
  - ["Hong Kong", 522]
  - ["Estonia", 508]
  - ["Switzerland", 499]
  - ["United Kingdom", 488]
  - ["Canada", 485]
  - ["Poland", 484]
  - ["Netherlands", 483]
  - ["Ireland", 480]
  - ["Belgium", 480]
  - ["New Zealand", 480]
  - ["Australia", 478]
  - ["Austria", 477]
  - ["Czechia", 477]
  - ["Denmark", 471]
  - ["Lithuania", 470]
  - ["Slovakia", 469]
  - ["Finland", 469]
  - ["Italy", 468]
  - ["Sweden", 464]
  - ["Germany", 464]
  - ["United States", 463]
  - ["Turkey", 462]
  - ["Latvia", 460]
  - ["Portugal", 460]
  - ["Slovenia", 460]
```

```chart
type: bar
title: "PISA reading scores, 2025"
subtitle: "Average score of 15-year-olds, the top 15"
highlight: []
source: "OECD PISA via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/pisa-test-score-mean-performance-on-the-reading-scale"
data:
  - ["Singapore", 535]
  - ["Taiwan", 508]
  - ["Japan", 503]
  - ["Macao", 501]
  - ["South Korea", 501]
  - ["Ireland", 500]
  - ["Estonia", 499]
  - ["New Zealand", 497]
  - ["United Kingdom", 494]
  - ["Australia", 491]
  - ["Canada", 490]
  - ["United States", 490]
  - ["Poland", 482]
  - ["Hong Kong", 480]
  - ["Finland", 474]
```

```chart
type: line
title: "OECD average PISA scores"
subtitle: "Average score of 15-year-olds in OECD countries"
source: "OECD PISA via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/pisa-test-score-mean-performance-on-the-mathematics-scale"
x: [2000, 2003, 2006, 2009, 2012, 2015, 2018, 2022, 2025]
series:
  - name: "Maths, OECD average"
    values: [null, 499, 490, 492, 488, 485, 487, 472, 463]
  - name: "Reading, OECD average"
    values: [493, 494, 485, 490, 492, 489, 485, 476, 461]
```

- In reading, Singapore (535) also leads, followed by Taiwan (508) and Japan (503).
- The OECD average reading score fell from 485 in 2018 to 461 in 2025.
- About 20 PISA points is roughly a year of schooling, so the drop since 2018 is about a year of lost learning in maths.
- 86 countries and economies took part; mainland China did not report results.

## How we made this

We used the average maths and reading scores from the OECD's Programme for International Student Assessment (PISA),
as published by Our World in Data (downloaded 20 December 2026). PISA tests 15-year-olds every three or four years; 2025
is the latest round. Some places, such as Hong Kong, Macao and Taiwan, take part as separate economies. The "OECD
average" is the average of OECD member countries in each round. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/pisa-scores-2003-2025/`.
