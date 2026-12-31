---
title: "Childhood Vaccination Rates, by Country (2025)"
date: "2026-12-20"
summary: "85% of one-year-olds got all three doses of the DTP vaccine in 2025, close to the pre-pandemic 86%. Nigeria is lowest of the 30 most populous at 62%."
tags: ["people", "countries"]
region: "global"
kind: "current"
dataYear: 2025
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/global-vaccination-coverage", "https://www.who.int/teams/immunization-vaccines-and-biologicals/immunization-analysis-and-insights/global-monitoring/immunization-coverage/who-unicef-estimates-of-national-immunization-coverage"]
related: ["measles-cases-1980-2024", "child-mortality-1950-2024", "healthcare-spending-per-person-2000-2023"]
faq:
  - q: "Which country has the lowest childhood vaccination rate?"
    a: "Yemen has the lowest DTP3 vaccination rate, at 39% of one-year-olds in 2025, followed by Papua New Guinea (43%) and the Central African Republic (46%)."
  - q: "What share of children are vaccinated against measles?"
    a: "84% of children worldwide got their first measles dose in 2025. Stopping outbreaks takes 95%."
---
85% of one-year-olds worldwide received all three doses of the diphtheria, tetanus and whooping cough
(DTP3) vaccine in 2025. That is back near the 86% of 2019, after a dip to 81% in 2021.
Among the 30 most populous countries, coverage ranges from 98% in Egypt to 62% in
Nigeria.

```chart
type: bar
title: "Children vaccinated against diphtheria, tetanus and whooping cough, 2025"
subtitle: "Percent of one-year-olds with all three DTP doses, the 30 most populous countries"
suffix: "%"
highlight: []
source: "WHO and UNICEF via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/global-vaccination-coverage"
data:
  - ["Egypt", 98]
  - ["Iran", 98]
  - ["China", 97]
  - ["Russia", 97]
  - ["Vietnam", 97]
  - ["South Korea", 97]
  - ["France", 96]
  - ["India", 95]
  - ["Italy", 95]
  - ["United States", 94]
  - ["Turkey", 94]
  - ["Bangladesh", 92]
  - ["Thailand", 92]
  - ["United Kingdom", 92]
  - ["Colombia", 92]
  - ["Japan", 91]
  - ["Mexico", 89]
  - ["Germany", 89]
  - ["Kenya", 88]
  - ["Pakistan", 86]
  - ["Brazil", 86]
  - ["Tanzania", 83]
  - ["Indonesia", 82]
  - ["Ethiopia", 81]
  - ["Philippines", 71]
  - ["Myanmar", 71]
  - ["Sudan", 71]
  - ["Democratic Republic of Congo", 65]
  - ["South Africa", 65]
  - ["Nigeria", 62]
```

```chart
type: line
title: "Vaccination coverage worldwide, 2000–2025"
subtitle: "Percent of one-year-olds"
suffix: "%"
source: "WHO and UNICEF via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/global-vaccination-coverage"
x: [2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
series:
  - name: "DTP3 (3 doses)"
    values: [72, 72, 72, 74, 76, 77, 78, 78, 81, 83, 83, 84, 84, 84, 84, 85, 86, 86, 86, 86, 83, 81, 85, 84, 84, 85]
  - name: "Measles (1st dose)"
    values: [71, 72, 72, 73, 75, 77, 79, 79, 81, 83, 84, 84, 84, 84, 84, 84, 85, 85, 86, 86, 83, 81, 83, 83, 84, 84]
```

- 16 of these 30 countries reach 90% or more, the level WHO aims for.
- Worldwide, 84% of children got their first measles dose, short of the 95% needed to stop outbreaks.
- The lowest coverage anywhere is in Yemen (39%), Papua New Guinea (43%) and Central African Republic (46%).
- In 2000, world DTP3 coverage was 72%.

## How we made this

We used the WHO and UNICEF Estimates of National Immunization Coverage (WUENIC), as published by Our World in Data
(downloaded 20 December 2026). DTP3 is the share of children aged about one who got three doses of the diphtheria,
tetanus and pertussis vaccine, and is the standard measure of how well a country's routine vaccination works. We
picked the 30 countries with the largest populations in 2025. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/childhood-vaccination-rates-2025/`.
