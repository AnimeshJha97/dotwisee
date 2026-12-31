---
title: "World Cup 2026 in Numbers: Goals per Match vs Every Past Tournament"
date: "2026-12-20"
summary: "The 2026 World Cup produced 308 goals in 104 matches, 2.96 a game: the highest rate since 1970. 1954 still holds the record at 5.38."
tags: ["people", "countries"]
region: "global"
kind: "history"
dataYear: 2026
checked: "2026-12-31"
sources: ["https://github.com/openfootball/worldcup.json"]
related: ["world-cup-winners-1930-2026", "most-world-cup-goals-by-country"]
faq:
  - q: "Which World Cup had the most goals per match?"
    a: "The 1954 World Cup had the most goals per match, 5.38. The lowest was 1990, with 2.21."
  - q: "How many goals were scored at the 2026 World Cup?"
    a: "The 2026 World Cup had 308 goals in 104 matches, an average of 2.96 per game."
---

The first 48-team World Cup produced 308 goals in 104 matches in 2026, an average of 2.96
per game, up from 2.69 in 2022. That ranks 8th of 23 tournaments, and is the
highest scoring rate since 1970; the record is still 1954's 5.38 goals a game.

```chart
type: column
title: "Goals per match at the World Cup, 1974–2026"
subtitle: "Average goals per game, including extra time"
sort: none
decimals: 2
source: "openfootball worldcup.json"
sourceUrl: "https://github.com/openfootball/worldcup.json"
data:
  - ["1974", 2.55]
  - ["1978", 2.68]
  - ["1982", 2.81]
  - ["1986", 2.54]
  - ["1990", 2.21]
  - ["1994", 2.71]
  - ["1998", 2.67]
  - ["2002", 2.52]
  - ["2006", 2.3]
  - ["2010", 2.27]
  - ["2014", 2.67]
  - ["2018", 2.64]
  - ["2022", 2.69]
  - ["2026", 2.96]
```

- 2026 had the most goals of any World Cup in total, because it had 104 matches against 64 in 2022.
- The lowest-scoring World Cup was 1990, with 2.21 goals a game.
- Across all 23 tournaments, 3,028 goals have been scored, 2.84 per match.
- Brazil has scored the most World Cup goals (247), just ahead of Germany (243).

```chart
type: line
title: "Goals per match at every World Cup, 1930–2026"
subtitle: "Average goals per game"
decimals: 2
source: "openfootball worldcup.json"
sourceUrl: "https://github.com/openfootball/worldcup.json"
x: [1930, 1934, 1938, 1950, 1954, 1958, 1962, 1966, 1970, 1974, 1978, 1982, 1986, 1990, 1994, 1998, 2002, 2006, 2010, 2014, 2018, 2022, 2026]
series:
  - name: "Goals per match"
    values: [3.89, 4.12, 4.67, 4.0, 5.38, 3.6, 2.78, 2.78, 2.97, 2.55, 2.68, 2.81, 2.54, 2.21, 2.71, 2.67, 2.52, 2.3, 2.27, 2.67, 2.64, 2.69, 2.96]
```

## How we made this

We downloaded every match result from 1930 to 2026 and divided each tournament's goals by its number of matches. Goals
include extra time but not penalty shoot-outs. The match data comes from the openfootball project's worldcup.json files on GitHub, which are in the public domain (CC0). The code is in `data/world-cup-goals-per-match-1930-2026/`.
