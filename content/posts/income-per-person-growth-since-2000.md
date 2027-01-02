---
title: "Where Incomes per Person Grew Most, 2000 to 2027"
date: "2026-12-20"
updated: "2027-01-02"
checked: "2027-01-02"
summary: "Since 2000, real GDP per person has grown 577% in China and 278% in India. In Italy it grew just 8%. All 30 big economies ranked, with 2027 figures."
scene: "income-climb"
poster: "Where Incomes Grew the Most"
tags: ["money", "countries"]
region: "global"
kind: "history"
dataYear: 2027
sources: ["https://www.imf.org/external/datamapper/NGDP_RPCH@WEO", "https://www.imf.org/external/datamapper/LP@WEO"]
related: ["richest-countries-gdp-per-person", "fastest-growing-economies", "biggest-economies-2031", "extreme-poverty-by-region"]
faq:
  - q: "Which country's income per person has grown the most since 2000?"
    a: "China's has grown the most of today's 30 biggest economies, by 577% after inflation between 2000 and 2027. India follows with 278% and Taiwan with 187%."
  - q: "Which big economies have grown the least per person since 2000?"
    a: "Output per person fell 26% in the United Arab Emirates, where the population grew faster than the economy. Italy grew just 8%."
---

Among today's 30 biggest economies, output per person after inflation has grown most in China since 2000: up
577%. India (+278%) and Taiwan (+187%)
come next, while 3 of the 30 grew by less than 20% in 27 years. The figures run to 2027 and use the IMF's latest forecasts.

```chart
type: bar
title: "Growth in real GDP per person, 2000–2027"
subtitle: "% change after inflation, 30 biggest economies"
suffix: "%"
source: "Dotwisee calculation from IMF World Economic Outlook"
sourceUrl: "https://www.imf.org/external/datamapper/NGDP_RPCH@WEO"
data:
  - ["China", 577]
  - ["India", 278]
  - ["Taiwan", 187]
  - ["Poland", 169]
  - ["Indonesia", 163]
  - ["Turkey", 160]
  - ["Ireland", 140]
  - ["South Korea", 125]
  - ["Russia", 119]
  - ["Singapore", 117]
  - ["Israel", 53]
  - ["Brazil", 48]
  - ["United States", 46]
  - ["Sweden", 37]
  - ["Australia", 35]
  - ["Germany", 30]
  - ["Saudi Arabia", 30]
  - ["Netherlands", 29]
  - ["Switzerland", 28]
  - ["Belgium", 28]
  - ["United Kingdom", 27]
  - ["Spain", 27]
  - ["Norway", 26]
  - ["Japan", 25]
  - ["Canada", 24]
  - ["Argentina", 24]
  - ["France", 20]
  - ["Mexico", 9]
  - ["Italy", 8]
  - ["United Arab Emirates", -26]
```

- 10 of the 30 economies at least doubled their real output per person.
- In the United States it grew 46%.
- Italy (+8%) and Mexico (+9%) grew least among those that grew at all.
- In the United Arab Emirates, output per person fell 26% because its population grew 271%,
  far faster than its economy.

## The biggest winners are smaller countries

The 30 largest economies are only part of the story. Across all 150 countries with full data, 58 have at least doubled their output per person since 2000, and
one smaller one, Guyana, beats China.

```chart
type: bar
title: "The 15 biggest gains of any size, 2000–2027"
subtitle: "Growth in real GDP per person, %, countries with 1 million+ people"
suffix: "%"
highlight: []
source: "IMF, World Economic Outlook; Dotwisee calculation"
sourceUrl: "https://www.imf.org/external/datamapper/NGDP_RPCH@WEO"
data:
  - ["Guyana", 1031]
  - ["China", 577]
  - ["Turkmenistan", 561]
  - ["Armenia", 418]
  - ["Georgia", 410]
  - ["Ethiopia", 382]
  - ["Vietnam", 326]
  - ["Tajikistan", 318]
  - ["Cambodia", 298]
  - ["Azerbaijan", 297]
  - ["India", 278]
  - ["Albania", 276]
  - ["Rwanda", 260]
  - ["Uzbekistan", 259]
  - ["Laos", 252]
```

Guyana leads with a rise of 1,031%, nearly all of it since it began producing oil a few years ago. The rest of the list has less in common with
oil than you might expect. Armenia, Georgia, Tajikistan and Uzbekistan were all rebuilding after the collapse of the Soviet economy. Vietnam and Cambodia became
factory exporters. Ethiopia and Rwanda started from very low incomes.

## Fourteen countries went backwards

In 14 countries the average person produces less than in 2000. Venezuela's output per person has fallen 50% and Sudan's 38%, the two largest losses. Haiti, Zimbabwe and Libya
are on the list too.

Rich oil states also appear, for a different reason. Kuwait is down 20% and the United Arab Emirates 26%. Their populations grew very quickly as foreign workers arrived, so output is shared between many more people. It
doesn't follow that the people who lived there in 2000 became poorer.

## Growth has slowed for most, but not all

Splitting the period in half shows who kept their pace. China grew 9.4% a year per person up to 2013 and 5.5% a year since. Brazil went from 2.5% to 0.5%, and Argentina from 2.1% a year to a fall of 0.4% a year.

India went slightly the other way, from 4.9% to 5.2%. Ireland, Spain, Poland and the United States also did better in the second half.

Small yearly differences add up. At 1% a year, output per person takes about 70 years to double. At 5% it takes about 14.

## What the chart leaves out

This is growth, not level. China's rise of 577% still leaves it far behind Italy, which grew 8%, in output per person. And an average says nothing about who received
the gains. Our post on [income inequality](/posts/income-inequality-gini-by-country) looks at that side.

## How we made this

The IMF does not publish real GDP per person for every country, so we computed it. We chained the IMF's real GDP growth
rates (`NGDP_RPCH`) from 2001 to 2027 into an index, then divided by population growth over the same years (IMF
`LP`). Data were downloaded from the IMF DataMapper API on 2 January 2027; 2027 values are IMF forecasts. We show the
30 largest economies by 2027 GDP in US dollars that have the full series. Figures are rounded to whole percentages.

The code is in `data/income-per-person-growth-since-2000/` in our repository. Data: © International Monetary Fund, used with attribution under the IMF's copyright and usage terms.

The wider ranking applies the same calculation to every country with at least 1 million people and full data since 2000. Yearly rates are averages for 2000 to 2013 and 2013 to 2027. The code is in `data/insights/economy_imf.py`.
