"""Every men's World Cup winner and runner-up, 1930 to 2026, computed from openfootball/worldcup.json (CC0).

Run: python3 data/world-cup-winners-1930-2026/fetch.py > data/world-cup-winners-1930-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit  # noqa: E402
from worldcup import champion, tournaments  # noqa: E402

t = tournaments()
results = {y: champion(m) for y, m in t.items()}
titles, finals = {}, {}
for y, (w, r) in results.items():
    titles[w] = titles.get(w, 0) + 1
    for x in (w, r):
        finals[x] = finals.get(x, 0) + 1
bar = sorted(([c, n] for c, n in titles.items()), key=lambda r: (-r[1], r[0]))
runners = sorted(([c, n - titles.get(c, 0)] for c, n in finals.items() if n - titles.get(c, 0) > 0), key=lambda r: (-r[1], r[0]))
Y = max(results)
emit({"year": Y, "bar": bar, "finals": runners, "results": [[y, w, r] for y, (w, r) in sorted(results.items())], "facts": {
    "n_tournaments": len(results), "n_winners": len(titles), "latest": results[Y], "top": bar[0], "second": bar[1],
    "europe_titles": sum(n for c, n in titles.items() if c not in ("Brazil", "Argentina", "Uruguay")),
    "south_america_titles": sum(n for c, n in titles.items() if c in ("Brazil", "Argentina", "Uruguay")),
    "most_finals_without_title": [r for r in runners if r[0] not in titles][:3],
    "spain_titles": titles.get("Spain", 0),
}})
