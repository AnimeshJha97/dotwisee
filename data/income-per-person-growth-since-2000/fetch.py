"""Growth in real GDP per person from 2000 to 2026 in the 30 largest economies, computed from IMF WEO real GDP growth and population.

Run: python3 data/income-per-person-growth-since-2000/fetch.py > data/income-per-person-growth-since-2000/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, imf, imf_countries, imf_largest, imf_name, imf_population, rnd  # noqa: E402

Y, START = 2026, 2000
g = imf("NGDP_RPCH")  # real GDP growth, %
lp = imf("LP")        # population, millions
top = [c for c in imf_largest(Y, 40) if all(t in g.get(c, {}) for t in range(START + 1, Y + 1)) and START in lp.get(c, {})][:30]


def real_gdp_index(c):
    idx = 1.0
    for t in range(START + 1, Y + 1):
        idx *= 1 + g[c][t] / 100
    return idx


def per_person_change(c):
    return 100 * (real_gdp_index(c) / (lp[c][Y] / lp[c][START]) - 1)


bar = sorted(([imf_name(c), rnd(per_person_change(c))] for c in top), key=lambda r: -r[1])
pop_growth = {imf_name(c): rnd(100 * (lp[c][Y] / lp[c][START] - 1)) for c in top}
emit({"year": Y, "bar": bar, "facts": {
    "top": bar[0], "second": bar[1], "third": bar[2], "fourth": bar[3], "lowest": bar[-1], "second_lowest": bar[-2],
    "n_doubled": sum(1 for _, v in bar if v >= 100), "n_below_20": sum(1 for _, v in bar if v < 20),
    "n_fell": sum(1 for _, v in bar if v < 0), "usa": dict(bar)["United States"],
    "pop_growth_pct": pop_growth,
    "world_real_gdp_growth_pct": rnd(100 * (real_gdp_index("WEOWORLD") - 1)),
}})
