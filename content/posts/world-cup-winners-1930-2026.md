---
title: "Every World Cup Winner, 1930 to 2026"
date: "2026-12-20"
summary: "Spain won the 2026 World Cup, beating Argentina in the final. Only 8 countries have won the 23 tournaments; Brazil leads with 5."
tags: ["countries", "people"]
region: "global"
kind: "history"
dataYear: 2026
checked: "2026-12-31"
sources: ["https://github.com/openfootball/worldcup.json"]
related: ["most-world-cup-goals-by-country", "world-cup-goals-per-match-1930-2026"]
faq:
  - q: "Which country has won the most World Cups?"
    a: "Brazil has won the most men's World Cups, with 5 titles. Germany and Italy have 4 each, and Argentina has 3."
  - q: "Who won the 2026 World Cup?"
    a: "Spain won the 2026 World Cup, beating Argentina in the final. It was Spain's second title, after 2010."
---

Spain are world champions again after beating Argentina in the 2026 final. In 23 men's
World Cups since 1930, only 8 countries have lifted the trophy, and Brazil has done it most often, with
5 titles.

```chart
type: bar
title: "Men's World Cup titles, 1930–2026"
subtitle: "Number of tournaments won"
source: "openfootball worldcup.json"
sourceUrl: "https://github.com/openfootball/worldcup.json"
data:
  - ["Brazil", 5]
  - ["Germany", 4]
  - ["Italy", 4]
  - ["Argentina", 3]
  - ["France", 2]
  - ["Spain", 2]
  - ["Uruguay", 2]
  - ["England", 1]
```

- Germany and Italy have 4 titles each, and Argentina 3.
- European teams have won 13 World Cups and South American teams 10. No team from
  another continent has won one.
- 2 titles now for Spain: 2010 and 2026.
- The Netherlands have reached 3 finals without ever winning
  one.

```chart
type: bar
title: "Lost World Cup finals, 1930–2026"
subtitle: "Number of times a team finished runner-up"
source: "openfootball worldcup.json"
sourceUrl: "https://github.com/openfootball/worldcup.json"
data:
  - ["Argentina", 4]
  - ["Germany", 4]
  - ["Netherlands", 3]
  - ["Brazil", 2]
  - ["Czechoslovakia", 2]
  - ["France", 2]
  - ["Hungary", 2]
  - ["Italy", 2]
  - ["Croatia", 1]
  - ["Sweden", 1]
```

## How we made this

We downloaded the results of every match from 1930 to 2026 and took the winner of each final, counting extra time and
penalty shoot-outs. The 1950 World Cup had no final; the title went to the team with the most points in the final
group, which our code works out from the results. As FIFA does, we count West Germany's results as Germany's.
The match data comes from the openfootball project's worldcup.json files on GitHub, which are in the public domain (CC0). The code is in `data/world-cup-winners-1930-2026/`.
