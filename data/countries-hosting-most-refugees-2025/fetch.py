"""Refugees by country of asylum in 2025, UNHCR via OWID.

Run: python3 data/countries-hosting-most-refugees-2025/fetch.py > data/countries-hosting-most-refugees-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("refugee-population-by-country-or-territory-of-asylum")
r = data["refugees"]
Y = max(y for (e, y) in r)
ranked = sorted((e for (e, y) in r if y == Y and is_country(e, codes)), key=lambda e: -r[(e, Y)])
bar = [[e, rnd(r[(e, Y)])] for e in ranked[:30]]
tot = sum(r[(e, Y)] for e in ranked)
pop = owid_population(Y)
per = sorted(([e, rnd(1000 * r[(e, Y)] / pop[e], 1)] for e in ranked if e in pop and pop[e] > 1e6), key=lambda x: -x[1])
years = list(range(2000, Y + 1))
w = {y: sum(v for (e, yy), v in r.items() if yy == y and is_country(e, codes)) for y in years}
col = [[str(y), rnd(w[y] / 1e6, 1)] for y in range(2010, Y + 1)]
emit({"year": Y, "bar": bar, "column": col, "facts": {
    "total_m": rnd(tot / 1e6, 1), "total_prev_m": rnd(w[Y - 1] / 1e6, 1), "total_2010_m": rnd(w[2010] / 1e6, 1),
    "peak_year": max(years, key=lambda y: w[y]), "peak_m": rnd(max(w.values()) / 1e6, 1),
    "top": bar[0], "second": bar[1], "third": bar[2], "top3_share": rnd(100 * sum(v for _, v in bar[:3]) / tot),
    "top10_share": rnd(100 * sum(v for _, v in bar[:10]) / tot), "per_1000_top": per[:5], "n_countries": len(ranked),
    "world_entity": rnd(r[("World", Y)]) if ("World", Y) in r else None,
}})
