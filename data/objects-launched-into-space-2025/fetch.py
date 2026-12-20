"""Objects launched into space in 2025, by country, UNOOSA via OWID.

Run: python3 data/objects-launched-into-space-2025/fetch.py > data/objects-launched-into-space-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("yearly-number-of-objects-launched-into-outer-space")
a = data["annual_launches"]
Y = max(y for (e, y) in a if e == "World")
ranked = sorted((e for (e, y) in a if y == Y and is_country(e, codes)), key=lambda e: -a[(e, Y)])
bar = [[e, rnd(a[(e, Y)])] for e in ranked[:30]]
w = a[("World", Y)]
emit({"year": Y, "bar": bar, "facts": {
    "world": rnd(w), "world_prev": rnd(a[("World", Y - 1)]), "world_2020": rnd(a[("World", 2020)]), "world_2015": rnd(a[("World", 2015)]),
    "top": bar[0], "second": bar[1], "third": bar[2], "top_share_pct": rnd(100 * bar[0][1] / w),
    "n_countries": len(ranked), "n_one": sum(1 for e in ranked if a[(e, Y)] == 1),
    "rest_excl_top": rnd(w - bar[0][1]),
}})
