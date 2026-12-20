"""Births per woman in 2026 (UN medium projection) in the 30 most populous countries, UN WPP 2024 via OWID.

Run: python3 data/births-per-woman-2026/fetch.py > data/births-per-woman-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("fertility-rate-with-projections")
est = data["fertility_rate__sex_all__age_all__variant_estimates"]
proj = data["fertility_rate__sex_all__age_all__variant_medium__projected"]
f = dict(proj)
f.update(est)  # estimates where they exist
Y = 2026
pop = owid_population(Y)
big = sorted((e for e in pop if is_country(e, codes) and (e, Y) in f), key=lambda e: -pop[e])[:30]
bar = sorted(([e, rnd(f[(e, Y)], 2)] for e in big), key=lambda r: -r[1])
allc = [e for e in pop if is_country(e, codes) and (e, Y) in f and pop[e] >= 1e6]
below = [e for e in allc if f[(e, Y)] < 2.1]
emit({"year": Y, "bar": bar, "facts": {
    "world": rnd(f[("World", Y)], 2), "top": bar[0], "second": bar[1], "lowest": bar[-1], "second_lowest": bar[-2],
    "n_big_below_replacement": sum(1 for _, v in bar if v < 2.1),
    "share_world_pop_below_replacement": rnd(100 * sum(pop[e] for e in below) / pop["World"]),
    "lowest_anywhere": min(([e, rnd(f[(e, Y)], 2)] for e in allc), key=lambda r: r[1]),
    "highest_anywhere": max(([e, rnd(f[(e, Y)], 2)] for e in allc), key=lambda r: r[1]),
    "last_estimate_year": max(y for (e, y) in est if e == "World"),
}})
