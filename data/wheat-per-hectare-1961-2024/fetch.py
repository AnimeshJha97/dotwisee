"""Wheat yield (tonnes per hectare), 1961 to the latest year, FAO crop statistics via OWID.

Run: python3 data/wheat-per-hectare-1961-2024/fetch.py > data/wheat-per-hectare-1961-2024/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, owid, rnd  # noqa: E402

FIRST = 1961
REGIONS = ["Europe", "Asia", "World", "North America", "South America", "Africa", "Oceania"]

data, codes = owid("wheat-yields")
yields = data["wheat_yield"]
data, _ = owid("wheat-production")
tonnes = next(v for k, v in data.items() if k.startswith("wheat__") and k.endswith("__tonnes"))

Y = max(y for (e, y) in yields if e == "World")
years = list(range(FIRST, Y + 1))
growers = sorted((e for (e, y) in tonnes if y == Y and is_country(e, codes) and (e, Y) in yields),
                 key=lambda e: -tonnes[(e, Y)])
missing = [e for (e, y) in tonnes if y == Y and is_country(e, codes) and tonnes[(e, y)] > 0 and (e, Y) not in yields]
# The 30 countries with the largest wheat harvest in the latest year, ranked by yield.
big = growers[:30]
bar = [[e, rnd(yields[(e, Y)], 2)] for e in sorted(big, key=lambda e: -yields[(e, Y)])]
everyone = sorted(growers, key=lambda e: -yields[(e, Y)])

world_y = {y: yields[("World", y)] for y in years}
world_t = {y: tonnes[("World", y)] for y in years}
# Yield is harvest divided by harvested area, so the area follows from the two.
area = {y: world_t[y] / world_y[y] for y in years}


def index(s):
    return [rnd(s[y] / s[FIRST] * 100) for y in years]


def avg5(e):
    return sum(yields[(e, y)] for y in range(Y - 4, Y + 1)) / 5


def change(e):
    if (e, FIRST) not in yields:
        return None
    a, b = yields[(e, FIRST)], yields[(e, Y)]
    return [e, rnd(a, 2), rnd(b, 2), rnd(b / a, 1)]


top5 = big[:5]
emit({
    "year": Y,
    "bar": bar,
    "index": {"x": years, "series": [
        {"name": "Wheat harvested", "values": index(world_t)},
        {"name": "Yield", "values": index(world_y)},
        {"name": "Land harvested", "values": index(area)}]},
    "regions": {"x": years, "series": [
        {"name": r, "values": [rnd(yields[(r, y)], 2) for y in years]} for r in REGIONS]},
    "facts": {
        "world_first": rnd(world_y[FIRST], 2), "world_now": rnd(world_y[Y], 2), "world_prev": rnd(world_y[Y - 1], 2),
        "world_times": rnd(world_y[Y] / world_y[FIRST], 2), "world_record_year": max(years, key=world_y.get),
        "harvest_mt": [rnd(world_t[FIRST] / 1e6), rnd(world_t[Y] / 1e6)],
        "harvest_times": rnd(world_t[Y] / world_t[FIRST], 2), "harvest_record_year": max(years, key=world_t.get),
        "area_mha": [rnd(area[FIRST] / 1e6), rnd(area[Y] / 1e6)],
        "area_pct": rnd((area[Y] / area[FIRST] - 1) * 100, 1),
        "area_peak": [max(years, key=area.get), rnd(max(area.values()) / 1e6)],
        "top_to_bottom": rnd(yields[(bar[0][0], Y)] / yields[(bar[-1][0], Y)], 1),
        "n_over_world": sum(1 for e in big if yields[(e, Y)] > world_y[Y]),
        "big_share": rnd(sum(tonnes[(e, Y)] for e in big) / world_t[Y] * 100, 1),
        "n_countries": len(everyone), "missing_yield": missing,
        "top_any": [[e, rnd(yields[(e, Y)], 2), rnd(tonnes[(e, Y)])] for e in everyone[:8]],
        "biggest_growers": [[e, rnd(tonnes[(e, Y)] / 1e6, 1), rnd(yields[(e, Y)], 2)] for e in top5],
        "avg5": [[e, rnd(avg5(e), 2)] for e in sorted(big, key=lambda e: -avg5(e))],
        "since_first": [c for c in (change(e) for e in big) if c],
        "region_change": [change(r) for r in REGIONS],
    },
})
