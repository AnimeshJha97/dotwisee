"""GDP per person in 2026 (current US dollars), countries with at least 1 million people, IMF WEO.

Run: python3 data/richest-countries-gdp-per-person-2026/fetch.py > data/richest-countries-gdp-per-person-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, imf, imf_countries, imf_largest, imf_name, imf_population, rnd  # noqa: E402

Y = 2026
pc = imf("NGDPDPC")
pop = imf_population(Y)
members = imf_countries()
ok = [c for c in pc if c in members and Y in pc[c] and pop.get(c, 0) >= 1]
ranked = sorted(ok, key=lambda c: -pc[c][Y])
bar = [[imf_name(c), rnd(pc[c][Y])] for c in ranked[:30]]
low = [[imf_name(c), rnd(pc[c][Y])] for c in ranked[-10:]]
world = pc["WEOWORLD"][Y]
emit({"year": Y, "bar": bar, "low": low, "facts": {
    "n_countries": len(ranked), "top": bar[0], "second": bar[1], "third": bar[2], "number30": bar[-1],
    "world": rnd(world), "lowest": low[-1],
    "top_over_lowest": rnd(pc[ranked[0]][Y] / pc[ranked[-1]][Y]),
    "usa": rnd(pc["USA"][Y]), "usa_rank": ranked.index("USA") + 1, "top_over_world": rnd(pc[ranked[0]][Y] / world),
    "count_over_50k": sum(1 for c in ranked if pc[c][Y] >= 50000),
    "count_below_world": sum(1 for c in ranked if pc[c][Y] < world),
}})
