---
title: "Chart gallery (example, not a real post)"
date: "2026-01-01"
summary: "Every chart type the site can draw. The numbers below are made up for layout testing only."
tags: ["meta"]
region: "global"
sources: []
draft: true
---

This file lives in `content/examples/`, so it is never published. Copy a block from here into a post and replace the
numbers with real data. **All numbers below are made up.**

## Ranked bar (`type: bar`)

```chart
type: bar
title: "Example: a ranked bar chart"
subtitle: "Made-up values, sorted largest first"
suffix: " kWh"
source: "Example source"
sourceUrl: "https://example.com"
data:
  - [Iceland, 51000]
  - [Norway, 23000]
  - [Canada, 14500]
  - [United States, 12000]
  - [China, 6100]
  - [Brazil, 2700]
  - [India, 1300]
  - [Nigeria, 150]
```

## Column (`type: column`)

```chart
type: column
title: "Example: columns, in the order given"
sort: none
prefix: "$"
compact: true
data:
  - { label: "2019", value: 2800000000 }
  - { label: "2020", value: 2600000000 }
  - { label: "2021", value: 3200000000 }
  - { label: "2022", value: 3500000000 }
  - { label: "2023", value: 3600000000 }
  - { label: "2024", value: 3900000000 }
```

## Dot plot (`type: dot`)

```chart
type: dot
title: "Example: a dot plot that does not start at zero"
suffix: " yrs"
decimals: 1
highlight: [India, Japan]
data:
  - [Japan, 84.5]
  - [Spain, 83.2]
  - [United Kingdom, 81.0]
  - [United States, 77.4]
  - [China, 78.0]
  - [Brazil, 75.8]
  - [India, 70.8]
```

## Line (`type: line`)

```chart
type: line
title: "Example: lines over time, India highlighted"
subtitle: "Index, 2000 = 100"
x: [2000, 2004, 2008, 2012, 2016, 2020, 2024]
series:
  - name: India
    values: [100, 130, 175, 230, 300, 330, 420]
  - name: China
    values: [100, 160, 250, 350, 430, 500, 560]
  - name: World
    values: [100, 115, 130, 140, 155, 160, 180]
  - name: United States
    values: [100, 108, 112, 118, 128, 130, 142]
```

## Negative values

```chart
type: bar
title: "Example: change, with negatives"
suffix: "%"
decimals: 1
data:
  - [A, 4.2]
  - [B, 2.1]
  - [India, 0.8]
  - [C, -1.5]
  - [D, -3.0]
```
