"""Everything launched into space since 1957: objects launched each year and in total, UNOOSA via OWID.

Run: python3 data/objects-in-space-1957-2025/fetch.py > data/objects-in-space-1957-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("cumulative-number-of-objects-launched-into-outer-space")
cum = data["cumulative_launches"]
ann = owid("yearly-number-of-objects-launched-into-outer-space")[0]["annual_launches"]
Y = max(y for (e, y) in cum if e == "World")
ranked = sorted((e for (e, y) in cum if y == Y and is_country(e, codes)), key=lambda e: -cum[(e, Y)])
bar = [[e, rnd(cum[(e, Y)])] for e in ranked[:30]]
years = sorted(y for (e, y) in cum if e == "World")
line = {"x": years, "series": [{"name": "World", "values": [rnd(cum[("World", y)]) for y in years]}]}
w = cum[("World", Y)]
since2020 = sum(ann[("World", y)] for y in range(2020, Y + 1))
first_k = next(y for y in years if cum[("World", y)] >= 10000)
emit({"year": Y, "first": years[0], "bar": bar, "line": line, "facts": {
    "world": rnd(w), "since2020": rnd(since2020), "since2020_pct": rnd(100 * since2020 / w),
    "by_2000": rnd(cum[("World", 2000)]), "by_2010": rnd(cum[("World", 2010)]), "first_10k_year": first_k,
    "top": bar[0], "second": bar[1], "third": bar[2], "top_share_pct": rnd(100 * bar[0][1] / w),
    "n_countries": len(ranked), "launched_last_year": rnd(ann[("World", Y)]),
}})
