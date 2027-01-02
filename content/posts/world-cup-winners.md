---
title: "Every World Cup Winner Since 1930 (2027 Update)"
date: "2026-12-20"
updated: "2027-01-02"
summary: "Spain won the 2026 World Cup, beating Argentina in the final. Only 8 countries have won the 23 tournaments; Brazil leads with 5."
scene: "champion"
poster: "Who Won the Most World Cups?"
tags: ["countries", "people"]
region: "global"
kind: "history"
dataYear: 2026
checked: "2027-01-02"
sources: ["https://github.com/openfootball/worldcup.json"]
related: ["most-world-cup-goals-by-country", "world-cup-goals-per-match"]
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

## Every World Cup winner

| Year | Champion | Runner-up | Final score |
| --- | --- | --- | --- |
| 1930 | Uruguay | Argentina | 4–2 |
| 1934 | Italy | Czechoslovakia | 2–1 (extra time) |
| 1938 | Italy | Hungary | 4–2 |
| 1950 | Uruguay | Brazil | Final group, no final played |
| 1954 | Germany | Hungary | 3–2 |
| 1958 | Brazil | Sweden | 5–2 |
| 1962 | Brazil | Czechoslovakia | 3–1 |
| 1966 | England | Germany | 4–2 (extra time) |
| 1970 | Brazil | Italy | 4–1 |
| 1974 | Germany | Netherlands | 2–1 |
| 1978 | Argentina | Netherlands | 3–1 (extra time) |
| 1982 | Italy | Germany | 3–1 |
| 1986 | Argentina | Germany | 3–2 |
| 1990 | Germany | Argentina | 1–0 |
| 1994 | Brazil | Italy | 0–0 (penalties) |
| 1998 | France | Brazil | 3–0 |
| 2002 | Brazil | Germany | 2–0 |
| 2006 | Italy | France | 1–1 (penalties) |
| 2010 | Spain | Netherlands | 1–0 (extra time) |
| 2014 | Germany | Argentina | 1–0 (extra time) |
| 2018 | France | Croatia | 4–2 |
| 2022 | Argentina | France | 3–3 (penalties) |
| 2026 | Spain | Argentina | 1–0 (extra time) |

Four of the last five finals needed extra time or penalties. Before 2006 that had happened only four times in 17 tournaments.

## Who makes the most of their chances

```chart
type: bar
title: "Titles compared with tournaments played"
subtitle: "World Cups won for every ten a country has taken part in"
decimals: 1
highlight: []
source: "openfootball; Dotwisee calculation"
sourceUrl: "https://github.com/openfootball/worldcup.json"
data:
  - ["Italy", 2.2]
  - ["Brazil", 2.2]
  - ["Germany", 1.9]
  - ["Argentina", 1.6]
  - ["Uruguay", 1.3]
  - ["France", 1.2]
  - ["Spain", 1.2]
  - ["England", 0.6]
```

Counting trophies favours teams that are always there. Brazil has played at all 23 World Cups. Italy has played at 18 and won four of them, so it wins
2.2 titles for every ten tournaments, the same rate as Brazil. Germany follows at 1.9.

Germany has the most appearances in the deciding match, eight, followed by Argentina and Brazil with seven each (we count Brazil's second place in 1950, when there was a final
group instead of a final).

## You can lose a match and still win the World Cup

Of the 23 champions, 18 went through the tournament without losing a match. Five lost once along the way: Germany in 1954 and 1974, Argentina in 1978 and 2022,
and Spain in 2010. Argentina's 2022 defeat, 2–1 to Saudi Arabia, came in their very first match. No champion has ever lost twice.

Spain's win in 2026 was built on defence. They let in one goal in eight matches, the fewest of any champion. France in 1998 and Italy in 2006 and Spain
themselves in 2010 conceded two, in seven matches. At the other end, Germany conceded 14 goals on the way to the 1954 title and scored 25.

## A small club

Eight winners in 23 tournaments is a short list. The last country to join was Spain in 2010, and before that France in 1998. Of the eight, only England and
Uruguay have not added a title since 1966. Croatia, the Netherlands, Sweden, Hungary and Czechoslovakia have all played in a final and lost.

The knockout format has a lot of luck in it, since one bad evening ends everything. Yet the same few names keep coming back, which suggests that the depth of a country's
football matters more than any single generation. For the goals behind the titles, see [the countries with the most World Cup
goals](/posts/most-world-cup-goals-by-country).

## How we made this

We downloaded the results of every match from 1930 to 2026 and took the winner of each final, counting extra time and
penalty shoot-outs. The 1950 World Cup had no final; the title went to the team with the most points in the final
group, which our code works out from the results. As FIFA does, we count West Germany's results as Germany's.
The match data comes from the openfootball project's worldcup.json files on GitHub, which are in the public domain (CC0). The code is in `data/world-cup-winners/`.

The extra rankings and shares are our own calculations from the same match data. They are worked out by `data/insights/world_cup_ai.py` and saved in `data/world-cup-winners/insights.json`.
