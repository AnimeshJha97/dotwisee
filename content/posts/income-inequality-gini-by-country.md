---
title: "Income Inequality by Country: The Gini Index"
date: "2026-12-20"
summary: "Colombia (54.4) and South Africa (54.1) are the most unequal of the 30 most populous countries, on a 0–100 Gini scale. The middle country scores 34.4."
tags: ["money", "countries"]
region: "global"
kind: "history"
dataYear: 2025
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/economic-inequality-gini-index", "https://pip.worldbank.org/"]
related: ["extreme-poverty-by-region-1990-2025", "richest-countries-gdp-per-person-2026", "income-per-person-growth-since-2000", "homicide-rates-2000-2024"]
faq:
  - q: "Which country has the highest income inequality?"
    a: "Colombia has the highest income inequality of the 133 countries with recent data, with a Gini index of 54.4."
  - q: "What does the Gini index mean?"
    a: "The Gini index measures inequality from 0, where everyone has the same income, to 100, where one person has it all."
---
On the Gini index, where 0 means everyone has the same income and 100 means one person has it all, Colombia
(54.4), South Africa (54.1) and Brazil (50.3) are the most unequal of the
30 most populous countries with a survey since 2018.

```chart
type: bar
title: "Income inequality (Gini index), latest survey"
subtitle: "0 = everyone has the same income, 100 = one person has everything; surveys 2018–2025, the 30 most populous countries with data"
decimals: 1
highlight: []
source: "World Bank Poverty and Inequality Platform via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/economic-inequality-gini-index"
data:
  - ["Colombia", 54.4]
  - ["South Africa", 54.1]
  - ["Brazil", 50.3]
  - ["Democratic Republic of Congo", 44.7]
  - ["Turkey", 43.7]
  - ["Mexico", 42.6]
  - ["United States", 41.8]
  - ["Tanzania", 40.5]
  - ["Kenya", 38.5]
  - ["Uganda", 38.2]
  - ["Russia", 36.1]
  - ["Vietnam", 36.1]
  - ["China", 36.0]
  - ["Iran", 35.9]
  - ["Philippines", 35.2]
  - ["Indonesia", 34.4]
  - ["Italy", 34.3]
  - ["Nigeria", 33.9]
  - ["Germany", 33.7]
  - ["Pakistan", 33.5]
  - ["Spain", 33.4]
  - ["Thailand", 33.3]
  - ["South Korea", 32.9]
  - ["United Kingdom", 32.4]
  - ["Japan", 32.3]
  - ["France", 31.8]
  - ["Ethiopia", 31.1]
  - ["Bangladesh", 30.9]
  - ["Egypt", 28.5]
  - ["India", 23.0]
```

- Latin America and southern Africa stand out as the most unequal regions.
- Rich European countries and Japan sit between 31.8 and 34.3.
- Some countries, including India (23.0), measure what households spend rather than what they earn. Spending is more equal than income, so their scores look lower.
- Of all 133 countries with recent data, Colombia has the highest score.

## How we made this

We used the Gini index from the World Bank's Poverty and Inequality Platform, as published by Our World in Data
(downloaded 20 December 2026), shown on a 0–100 scale. Household surveys are done every few years, so for each country we
used its latest survey from 2018 to 2025. Some surveys measure income and others consumption, which makes
countries not perfectly comparable. We picked the 30 countries with the largest populations that have a recent survey.
Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/income-inequality-gini-by-country/`.
