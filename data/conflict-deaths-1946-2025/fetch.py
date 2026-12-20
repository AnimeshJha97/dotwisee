"""Deaths in armed conflicts worldwide by type, 1946 to 2025, Uppsala Conflict Data Program via OWID.

Run: python3 data/conflict-deaths-1946-2025/fetch.py > data/conflict-deaths-1946-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("deaths-in-armed-conflicts-by-type")
TYPES = {"interstate": "Between states", "intrastate": "Civil wars", "extrasystemic": "Colonial wars",
         "non_state_conflict": "Between non-state groups", "one_sided_violence": "One-sided violence"}
col = {k: next(c for c in data if c.endswith("conflict_type_" + k)) for k in TYPES}
ents = sorted({e for (e, y) in data[col["intrastate"]]})
W = "World"
years = sorted({y for (e, y) in data[col["intrastate"]] if e == W})
Y = years[-1]


def total(y):
    return sum(data[col[k]].get((W, y), 0) for k in TYPES)


col_rows = [[str(y), rnd(total(y))] for y in range(Y - 14, Y + 1)]
line = {"x": years, "series": [{"name": n, "values": [rnd(data[col[k]].get((W, y), 0)) for y in years]} for k, n in TYPES.items()]}
top_years = sorted(years, key=lambda y: -total(y))[:5]
by_region = sorted(([e, rnd(sum(data[col[k]].get((e, Y), 0) for k in TYPES))] for e in ents if e != W), key=lambda r: -r[1])
places = [r for r in by_region if "(UCDP)" not in r[0]][:10]
emit({"year": Y, "bar": col_rows, "line": line, "places": places, "by_region": by_region, "facts": {
    "total_latest": rnd(total(Y)), "total_prev": rnd(total(Y - 1)), "total_latest_k": rnd(total(Y) / 1000), "total_prev_k": rnd(total(Y - 1) / 1000), "top_years": [[y, rnd(total(y))] for y in top_years],
    "latest_rank": sorted(years, key=lambda y: -total(y)).index(Y) + 1,
    "interstate_latest": rnd(data[col["interstate"]].get((W, Y), 0)), "intrastate_latest": rnd(data[col["intrastate"]].get((W, Y), 0)),
    "avg_2000s": rnd(sum(total(y) for y in range(2000, 2010)) / 10), "since_1946": rnd(sum(total(y) for y in years)),
    "places_share": rnd(100 * sum(v for _, v in places[:2]) / total(Y)),
}})
