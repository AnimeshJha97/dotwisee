"""Population growth rate in 2026 (UN medium projection), countries with at least 1 million people, UN WPP 2024 via OWID.

Run: python3 data/shrinking-populations-2026/fetch.py > data/shrinking-populations-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("population-growth-rate")
g = data["growth_rate"]
Y = 2026
pop = owid_population(Y)
ents = [e for (e, y) in g if y == Y and is_country(e, codes) and pop.get(e, 0) >= 1e6]
ranked = sorted(ents, key=lambda e: g[(e, Y)])
shrinking = [e for e in ranked if g[(e, Y)] < 0]
bar = [[e, rnd(g[(e, Y)], 2)] for e in ranked[:30]]
years = list(range(1950, 2101, 10))
popdata, _ = owid("population-with-un-projections")
peak_world = None
emit({"year": Y, "bar": bar, "facts": {
    "n_shrinking": len(shrinking), "n_countries": len(ranked), "top": bar[0], "second": bar[1], "third": bar[2],
    "people_in_shrinking_bn": rnd(sum(pop[e] for e in shrinking) / 1e9, 2),
    "share_world_pop_in_shrinking": rnd(100 * sum(pop[e] for e in shrinking) / pop["World"]),
    "world_growth": rnd(g[("World", Y)], 2), "china": rnd(g[("China", Y)], 2), "japan": rnd(g[("Japan", Y)], 2),
}})
