---
title: "Ranked: Most World Cup Goals by Country, 1930 to 2026"
date: "2026-12-20"
summary: "Brazil has scored 247 goals at men's World Cups, four more than Germany (243). See the 30 highest-scoring nations of all time."
tags: ["people", "countries"]
region: "global"
kind: "history"
dataYear: 2026
checked: "2026-12-31"
sources: ["https://github.com/openfootball/worldcup.json"]
related: ["world-cup-winners-1930-2026", "world-cup-goals-per-match-1930-2026"]
faq:
  - q: "Which country has scored the most World Cup goals?"
    a: "Brazil has scored the most goals at men's World Cups, 247 in 119 matches. Germany is second with 243 and Argentina third with 171."
  - q: "Which team has the best World Cup scoring rate?"
    a: "Hungary has the best scoring rate among teams with 30 or more World Cup matches, at 2.72 goals a game."
---

After the 2026 tournament, Brazil has scored more goals at men's World Cups than any other country: 247 in
119 matches. Germany is close behind with 243, and Argentina is third with 171.

```chart
type: bar
title: "World Cup goals by country, 1930–2026"
subtitle: "Goals scored in all men's World Cup matches, top 30"
source: "openfootball worldcup.json"
sourceUrl: "https://github.com/openfootball/worldcup.json"
data:
  - ["Brazil", 247]
  - ["Germany", 243]
  - ["Argentina", 171]
  - ["France", 156]
  - ["Italy", 128]
  - ["England", 124]
  - ["Spain", 122]
  - ["Netherlands", 107]
  - ["Uruguay", 92]
  - ["Hungary", 87]
  - ["Sweden", 87]
  - ["Belgium", 83]
  - ["Mexico", 72]
  - ["Portugal", 69]
  - ["Switzerland", 65]
  - ["Yugoslavia", 60]
  - ["Soviet Union", 53]
  - ["United States", 51]
  - ["Austria", 49]
  - ["Croatia", 49]
  - ["Poland", 49]
  - ["Czechoslovakia", 44]
  - ["South Korea", 41]
  - ["Chile", 40]
  - ["Colombia", 37]
  - ["Japan", 33]
  - ["Paraguay", 33]
  - ["Denmark", 31]
  - ["Morocco", 30]
  - ["Romania", 30]
```

- 8 countries have scored 100 or more World Cup goals.
- 87 of the 91 teams that have played at a World Cup have scored at least once.
- Among teams with 30 or more matches, Hungary has the best scoring rate, 2.72 goals a game.
- The top scorers at the 2026 tournament were France and England, with
  20 goals each.

```chart
type: bar
title: "Goals per World Cup match"
subtitle: "Teams with 30+ World Cup matches, 1930–2026"
decimals: 2
source: "openfootball worldcup.json"
sourceUrl: "https://github.com/openfootball/worldcup.json"
data:
  - ["Hungary", 2.72]
  - ["Germany", 2.09]
  - ["Brazil", 2.08]
  - ["France", 1.93]
  - ["Netherlands", 1.81]
  - ["Argentina", 1.78]
  - ["Portugal", 1.73]
  - ["Soviet Union", 1.71]
  - ["Spain", 1.63]
  - ["Yugoslavia", 1.62]
  - ["Sweden", 1.58]
  - ["Italy", 1.54]
  - ["England", 1.51]
  - ["Uruguay", 1.48]
  - ["Austria", 1.48]
  - ["Czechoslovakia", 1.47]
  - ["Belgium", 1.46]
  - ["Croatia", 1.44]
  - ["Switzerland", 1.38]
  - ["Poland", 1.29]
  - ["Chile", 1.21]
  - ["United States", 1.21]
  - ["Mexico", 1.11]
  - ["Paraguay", 1.03]
  - ["South Korea", 1.0]
```

## How we made this

We added up every goal scored in every men's World Cup match from 1930 to 2026, including extra time but not penalty
shoot-outs, and credited it to the team the score sheet gives it to (so own goals count for the team that benefited).
As FIFA does, we count West Germany as Germany. Former countries such as the Soviet Union, Yugoslavia and
Czechoslovakia are shown separately. The match data comes from the openfootball project's worldcup.json files on GitHub, which are in the public domain (CC0). The code is in `data/most-world-cup-goals-by-country/`.
