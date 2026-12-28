---
title: "Wind and Solar vs Coal: The World's Electricity, 2000 to 2025"
date: "2026-12-20"
summary: "Wind and solar made 17.3% of the world's electricity in 2025, up from 4.5% in 2015. Coal's share fell to 33.0%, from a peak of 40.8%."
tags: ["climate", "tech"]
region: "global"
kind: "history"
dataYear: 2025
sources: ["https://github.com/owid/energy-data", "https://ember-energy.org/data/yearly-electricity-data/", "https://www.energyinst.org/statistical-review"]
related: ["solar-share-of-electricity-2025", "coal-power-share-2025", "nuclear-power-share-2025", "electricity-demand-growth-2025"]
faq:
  - q: "What is the world's largest source of electricity?"
    a: "Coal is the world's largest source of electricity, at 33.0% in 2025. Gas is second at 21.8% and hydropower third at 14.0%."
  - q: "How much of the world's electricity is low-carbon?"
    a: "Low-carbon sources, meaning renewables and nuclear, made 42.6% of the world's electricity in 2025. Fossil fuels made 57.4%."
---

In 2025 wind and solar together made 17.3% of the world's electricity, up from 4.5% ten years earlier
and almost nothing in 2000. Coal is still the biggest source at 33.0%, but its share has fallen from a peak of
40.8% in 2007.

```chart
type: bar
title: "Where the world's electricity came from, 2025"
subtitle: "% of electricity generated, by source"
suffix: "%"
decimals: 1
source: "Ember via Our World in Data"
sourceUrl: "https://github.com/owid/energy-data"
data:
  - ["Coal", 33.0]
  - ["Gas", 21.8]
  - ["Hydro", 14.0]
  - ["Nuclear", 8.8]
  - ["Solar", 8.7]
  - ["Wind", 8.5]
  - ["Oil", 2.6]
  - ["Bioenergy and other", 2.5]
```

- Solar generation grew 30% in 2025 alone, and solar (2,779 TWh) now makes slightly
  more electricity than wind (2,713 TWh).
- Coal-fired generation fell 0.6% in 2025.
- Low-carbon sources (renewables and nuclear) made 42.6% of the world's electricity; fossil fuels
  57.4%, down from 64.7% in 2000.
- The world made 31,772 TWh of electricity in 2025, about twice the 15,279 TWh of 2000.

```chart
type: line
title: "The world's electricity mix, 2000–2025"
subtitle: "% of electricity generated"
suffix: "%"
decimals: 1
source: "Ember via Our World in Data"
sourceUrl: "https://github.com/owid/energy-data"
x: [2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
series:
  - name: "Coal"
    values: [38.0, 38.0, 38.3, 39.5, 39.0, 39.5, 40.2, 40.8, 40.2, 39.9, 39.8, 40.6, 39.8, 40.7, 40.4, 38.7, 37.8, 38.0, 37.9, 36.6, 35.3, 35.9, 35.4, 35.0, 34.1, 33.0]
  - name: "Gas"
    values: [18.0, 18.8, 19.3, 19.6, 20.1, 20.3, 20.7, 21.4, 21.7, 22.0, 22.6, 22.1, 22.9, 21.8, 22.0, 23.1, 23.7, 23.5, 23.5, 23.9, 23.9, 23.2, 22.9, 22.6, 22.3, 21.8]
  - name: "Hydro"
    values: [17.2, 16.5, 16.3, 15.7, 16.1, 16.1, 16.0, 15.5, 16.1, 16.3, 16.1, 15.9, 16.3, 16.4, 16.3, 16.2, 16.3, 15.9, 15.8, 15.8, 16.3, 15.2, 15.0, 14.3, 14.3, 14.0]
  - name: "Nuclear"
    values: [16.6, 16.9, 16.5, 15.6, 15.6, 15.0, 14.7, 13.7, 13.4, 13.3, 12.8, 11.9, 10.8, 10.6, 10.5, 10.6, 10.4, 10.2, 10.0, 10.3, 9.9, 9.8, 9.1, 9.1, 9.0, 8.8]
  - name: "Wind and solar"
    values: [0.2, 0.3, 0.3, 0.4, 0.5, 0.6, 0.7, 0.9, 1.2, 1.5, 1.8, 2.3, 2.8, 3.3, 3.8, 4.5, 5.2, 6.2, 7.0, 7.9, 9.1, 10.3, 11.9, 13.4, 15.0, 17.3]
```

## How we made this

We used OWID's energy dataset (downloaded 20 December 2026), which combines Ember's yearly electricity data with the
Energy Institute's Statistical Review. Shares are each source's generation divided by all electricity generated
worldwide. "Bioenergy and other" covers bioenergy, geothermal and other renewables. Ember's 2025 numbers are partly
estimates. Ember publishes its data under CC BY 4.0. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/world-electricity-mix-2000-2025/`.
