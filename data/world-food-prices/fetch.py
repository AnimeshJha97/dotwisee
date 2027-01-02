"""FAO Food Price Index (2014-2016 = 100), 1990-2026: yearly averages of the monthly index and its five food groups,
plus FAO's own inflation-adjusted yearly index. FAO data, read from the open copy kept by DataHub on GitHub.

Run: python3 data/world-food-prices/fetch.py > data/world-food-prices/chart.json
"""
import csv
import io
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, rnd  # noqa: E402

RAW = "https://raw.githubusercontent.com/datasets/food-price-index/main/data/"
FIRST, LAST = 1990, 2026
GROUPS = [("oils", "Vegetable oils"), ("meat", "Meat"), ("dairy", "Dairy"), ("cereals", "Cereals"), ("sugar", "Sugar")]


def rows(name):
    return list(csv.DictReader(io.StringIO(fetch(RAW + name))))


monthly = {r["date"][:7]: r for r in rows("monthly.csv") if FIRST <= int(r["date"][:4]) <= LAST}
annual = {int(r["year"]): r for r in rows("annual.csv")}
years = list(range(FIRST, LAST + 1))
last = max(monthly)


def series(col):
    return {m: float(r[col]) for m, r in monthly.items()}


def yearly(col):
    s = series(col)
    out = {}
    for y in years:
        vals = [v for m, v in s.items() if m.startswith(f"{y}-")]
        if y < LAST and len(vals) != 12:
            raise SystemExit(f"{col} {y}: {len(vals)} months")
        out[y] = sum(vals) / len(vals)
    return out


def pct(a, b):
    return rnd((a / b - 1) * 100, 1)


index = yearly("food_price_index")
index_m = series("food_price_index")
real = {y: float(r["real"]) for y, r in annual.items()}
# Our averages of the monthly index must match the yearly figures FAO publishes.
for y in years:
    if abs(index[y] - float(annual[y]["nominal"])) > 0.15:
        raise SystemExit(f"{y}: monthly average {index[y]:.2f} but FAO's yearly figure is {annual[y]['nominal']}")

groups = {name: yearly(col) for col, name in GROUPS}
groups_m = {name: series(col) for col, name in GROUPS}
rank = sorted(years, key=lambda y: -index[y])
real_rank = sorted(real, key=lambda y: -real[y])
peak = max(index_m, key=index_m.get)
year_ago = f"{int(last[:4]) - 1}{last[4:]}"

emit({
    "year": int(last[:4]),
    "last_month": last,
    "top_years": [[str(y), rnd(index[y], 1)] for y in rank[:15]],
    "line": {"x": years, "series": [
        {"name": "After inflation", "values": [rnd(real[y], 1) for y in years]},
        {"name": "Price at the time", "values": [rnd(index[y], 1) for y in years]}]},
    "groups": {"x": years, "series": [
        {"name": n, "values": [rnd(v[y], 1) for y in years]} for n, v in groups.items()]},
    "facts": {
        "months_in_last_year": sum(m.startswith(str(LAST)) for m in monthly),
        "avg_first": rnd(index[FIRST], 1), "avg_last": rnd(index[LAST], 1),
        "times_since_first": rnd(index[LAST] / index[FIRST], 2),
        "vs_2025_pct": pct(index[LAST], index[2025]), "vs_2019_pct": pct(index[LAST], index[2019]),
        "vs_2022_pct": pct(index[LAST], index[2022]),
        "peak_month": [peak, rnd(index_m[peak], 1)], "latest": [last, rnd(index_m[last], 1)],
        "latest_vs_peak_pct": pct(index_m[last], index_m[peak]),
        "latest_vs_year_ago_pct": pct(index_m[last], index_m[year_ago]),
        "high_2026": max([v, m] for m, v in index_m.items() if m.startswith(str(LAST))),
        "real_first": real[FIRST], "real_last": real[LAST], "real_change_since_first_pct": pct(real[LAST], real[FIRST]),
        "real_top_since_1961": [[y, real[y]] for y in real_rank[:6]],
        "real_rank_last_since_1990": sorted(years, key=lambda y: -real[y]).index(LAST) + 1,
        "real_top_since_1990": [[y, real[y]] for y in sorted(years, key=lambda y: -real[y])[:6]],
        "real_low_since_1990": min([real[y], y] for y in years),
        "groups": {n: {"last": rnd(v[LAST], 1), "vs_2019_pct": pct(v[LAST], v[2019]), "vs_2025_pct": pct(v[LAST], v[2025]),
                       "record_year": max(years, key=lambda y: v[y]), "record": rnd(max(v.values()), 1),
                       "record_month": max(groups_m[n], key=groups_m[n].get)}
                   for n, v in groups.items()},
    },
})
