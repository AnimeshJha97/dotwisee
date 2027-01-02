---
title: "Income Inequality: Gini Index by Country (2027 Update)"
date: "2026-12-20"
updated: "2027-01-02"
summary: "Colombia (54.4) and South Africa (54.1) are the most unequal of the 30 most populous countries, in surveys up to 2025. The middle country scores 34.4."
scene: "inequality"
poster: "Where the Rich-Poor Gap Is Widest"
tags: ["money", "countries"]
region: "global"
kind: "history"
dataYear: 2025
checked: "2027-01-02"
sources: ["https://ourworldindata.org/grapher/economic-inequality-gini-index", "https://pip.worldbank.org/"]
related: ["extreme-poverty-by-region", "richest-countries-gdp-per-person", "income-per-person-growth-since-2000", "homicide-rates"]
faq:
  - q: "Which country has the highest income inequality?"
    a: "Colombia has the highest income inequality of the 133 countries with recent data, with a Gini index of 54.4."
  - q: "What does the Gini index mean?"
    a: "The Gini index measures inequality from 0, where everyone has the same income, to 100, where one person has it all."
---
On the Gini index, where 0 means everyone has the same income and 100 means one person has it all, Colombia
(54.4), South Africa (54.1) and Brazil (50.3) are the most unequal of the
30 most populous countries with a survey since 2018. The newest surveys are from 2025.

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

## Inequality has fallen in more countries than it has risen

The public debate often assumes that inequality is growing everywhere. Inside most countries, survey data shows the opposite. Of the 101 countries with a survey around 2000 and another since 2018, the Gini index
is lower now in 77.

```chart
type: bar
title: "The biggest falls in inequality since around 2000"
subtitle: "Points lost on the Gini index between the survey nearest 2000 and the latest one"
decimals: 1
highlight: []
source: "World Bank PIP via OWID; Dotwisee calculation"
sourceUrl: "https://ourworldindata.org/grapher/economic-inequality-gini-index"
note: "Survey methods changed in some countries, so treat large falls as approximate."
data:
  - ["Malawi", 27.2]
  - ["Bolivia", 20.7]
  - ["Nepal", 13.7]
  - ["Guinea", 13.4]
  - ["Burkina Faso", 12.5]
  - ["Dominican Republic", 12.5]
  - ["Bhutan", 12.4]
  - ["Maldives", 12.0]
  - ["El Salvador", 11.7]
  - ["Syria", 11.1]
  - ["Mexico", 10.8]
  - ["Seychelles", 10.7]
  - ["Tonga", 10.6]
  - ["Ecuador", 10.4]
  - ["Paraguay", 10.3]
```

Latin America stands out twice. It is still one of the most unequal regions, and it is also where some of the clearest improvements happened. Bolivia, the Dominican Republic, El Salvador,
Mexico, Ecuador and Paraguay all dropped by more than ten points. Brazil fell from 59.0 to 50.3 and still ranks fifth in the world.

## Where the gap has widened

The rises are smaller, and several are in countries known for being equal. Denmark went from 23.8 to 29.9, Germany from 28.7 to 33.7 and Sweden from 27.0 to 29.3. All three remain
well below the United States, which rose from 40.1 to 41.8.

## What does a Gini score feel like?

The index is hard to picture, so a few anchors help. Below about 28, as in Slovakia, Slovenia, Norway or Belgium, most households are fairly close
to the middle. Around 40, as in the United States or Mexico, the best-off households receive a much larger slice. Above 50, which today means only six countries in this
data, a small group takes a very large part of all income.

## Three things the number misses

- **Wealth.** The Gini here covers income or spending, not savings, homes or shares. Wealth is almost always spread far more unevenly than income.
- **The very rich.** They seldom answer household surveys, so the top is usually undercounted.
- **The level of income.** A poor country where nearly everyone has little can score better than a rich one where everyone has enough. A low score means equal, not
  comfortable.

## How we made this

We used the Gini index from the World Bank's Poverty and Inequality Platform, as published by Our World in Data
(downloaded 20 December 2026), shown on a 0–100 scale. Household surveys are done every few years, so for each country we
used its latest survey from 2018 to 2025. Some surveys measure income and others consumption, which makes
countries not perfectly comparable. We picked the 30 countries with the largest populations that have a recent survey.
Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/income-inequality-gini-by-country/`.

For the change over time we used the survey closest to 2000, from 1997 to 2003, and the latest since 2018. The code is in `data/insights/work_education.py`.
