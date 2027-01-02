---
title: "Where Incomes per Person Grew Most Since 2000 (to 2026)"
date: "2026-12-20"
summary: "Since 2000, real GDP per person has grown 549% in China and 256% in India. In Italy it grew just 7%."
tags: ["money", "countries"]
region: "global"
kind: "history"
dataYear: 2026
checked: "2026-12-31"
sources: ["https://www.imf.org/external/datamapper/NGDP_RPCH@WEO", "https://www.imf.org/external/datamapper/LP@WEO"]
related: ["richest-countries-gdp-per-person-2026", "fastest-growing-economies-2026", "biggest-economies-2031", "extreme-poverty-by-region-1990-2025"]
faq:
  - q: "Which country's income per person has grown the most since 2000?"
    a: "China's has grown the most of today's 30 biggest economies, by 549% after inflation between 2000 and 2026. India follows with 256% and Taiwan with 174%."
  - q: "Which big economies have grown the least per person since 2000?"
    a: "Output per person fell 30% in the United Arab Emirates, where the population grew faster than the economy. Italy grew just 7%."
---

Among today's 30 biggest economies, output per person after inflation has grown most in China since 2000: up
549%. India (+256%) and Taiwan (+174%)
come next, while 3 of the 30 grew by less than 20% in 26 years.

```chart
type: bar
title: "Growth in real GDP per person, 2000–2026"
subtitle: "% change after inflation, 30 biggest economies"
suffix: "%"
source: "Dotwisee calculation from IMF World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/NGDP_RPCH@WEO"
data:
  - ["China", 549]
  - ["India", 256]
  - ["Taiwan", 174]
  - ["Poland", 161]
  - ["Turkey", 152]
  - ["Indonesia", 152]
  - ["Ireland", 134]
  - ["South Korea", 119]
  - ["Russia", 116]
  - ["Singapore", 112]
  - ["Israel", 49]
  - ["Brazil", 46]
  - ["United States", 43]
  - ["Australia", 35]
  - ["Sweden", 35]
  - ["Germany", 28]
  - ["Netherlands", 28]
  - ["Switzerland", 27]
  - ["Belgium", 27]
  - ["United Kingdom", 26]
  - ["Spain", 25]
  - ["Norway", 25]
  - ["Japan", 23]
  - ["Saudi Arabia", 23]
  - ["Canada", 22]
  - ["Argentina", 21]
  - ["France", 20]
  - ["Mexico", 8]
  - ["Italy", 7]
  - ["United Arab Emirates", -30]
```

- 10 of the 30 economies at least doubled their real output per person.
- In the United States it grew 43%.
- Italy (+7%) and Mexico grew least among those that grew at all.
- In the United Arab Emirates, output per person fell 30% because its population grew 265%,
  far faster than its economy.

## The biggest winners are smaller countries

The 30 largest economies are only part of the story. Across all 149 countries with full data, 55 have at least doubled their output per person since 2000, and
two smaller ones, Guyana and Turkmenistan, beat China.

```chart
type: bar
title: "The 15 biggest gains of any size, 2000–2026"
subtitle: "Growth in real GDP per person, %, countries with 1 million+ people"
suffix: "%"
highlight: []
source: "IMF, World Economic Outlook; Dotwisee calculation"
sourceUrl: "https://www.imf.org/external/datamapper/NGDP_RPCH@WEO"
data:
  - ["Guyana", 888]
  - ["Turkmenistan", 552]
  - ["China", 549]
  - ["Armenia", 390]
  - ["Georgia", 382]
  - ["Ethiopia", 354]
  - ["Vietnam", 299]
  - ["Tajikistan", 297]
  - ["Azerbaijan", 293]
  - ["Cambodia", 287]
  - ["Albania", 260]
  - ["India", 256]
  - ["Uzbekistan", 244]
  - ["Rwanda", 243]
  - ["Laos", 241]
```

Guyana leads with a rise of 888%, nearly all of it since it began producing oil a few years ago. The rest of the list has less in common with
oil than you might expect. Armenia, Georgia, Tajikistan and Uzbekistan were all rebuilding after the collapse of the Soviet economy. Vietnam and Cambodia became
factory exporters. Ethiopia and Rwanda started from very low incomes.

## Seventeen countries went backwards

In 17 countries the average person produces less than in 2000. Venezuela's output per person has fallen 53% and Sudan's 45%, the two largest losses. Haiti, Zimbabwe and Libya
are on the list too.

Rich oil states also appear, for a different reason. Kuwait is down 31% and Qatar 14%. Their populations grew very quickly as foreign workers arrived, so output is shared between many more people. It
doesn't follow that the people who lived there in 2000 became poorer.

## Growth has slowed for most, but not all

Splitting the period in half shows who kept their pace. China grew 9.4% a year per person up to 2013 and 5.6% a year since. Brazil went from 2.5% to 0.5%, and Argentina from 2.1% a year to a fall of 0.6% a year.

India went slightly the other way, from 4.9% to 5.2%. Ireland, Spain, Poland and the United States also did better in the second half.

Small yearly differences add up. At 1% a year, output per person takes about 70 years to double. At 5% it takes about 14.

## What the chart leaves out

This is growth, not level. China's rise of 549% still leaves it far behind Italy, which grew 7%, in output per person. And an average says nothing about who received
the gains. Our post on [income inequality](/posts/income-inequality-gini-by-country) looks at that side.

## How we made this

The IMF does not publish real GDP per person for every country, so we computed it. We chained the IMF's real GDP growth
rates (`NGDP_RPCH`) from 2001 to 2026 into an index, then divided by population growth over the same years (IMF
`LP`). Data were downloaded from the IMF DataMapper API on 20 December 2026; 2026 values are IMF estimates. We show the
30 largest economies by 2026 GDP in US dollars that have the full series. Figures are rounded to whole percentages.

The code is in `data/income-per-person-growth-since-2000/` in our repository. Data: © International Monetary Fund, used with attribution under the IMF's copyright and usage terms.

The wider ranking applies the same calculation to every country with at least 1 million people and full data since 2000. Yearly rates are averages for 2000 to 2013 and 2013 to 2026. The code is in `data/insights/economy_imf.py`.
