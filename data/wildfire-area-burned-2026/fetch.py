"""Area burned by wildfires in 2026 so far, by country, GWIS via OWID.

Run: python3 data/wildfire-area-burned-2026/fetch.py > data/wildfire-area-burned-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("annual-area-burnt-by-wildfires")
a = data["area_ha"]
Y = max(y for (_, y) in a)
ranked = sorted((e for (e, y) in a if y == Y and is_country(e, codes)), key=lambda e: -a[(e, Y)])
bar = [[e, rnd(a[(e, Y)] / 1e6, 2)] for e in ranked[:30]]  # million hectares
years = sorted({y for (e, y) in a if e == "World"})
col = [[str(y), rnd(a[("World", y)] / 1e6, 1)] for y in years]
past = [a[("World", y)] for y in years if y < Y]
emit({"year": Y, "bar": bar, "column": col, "facts": {
    "world": rnd(a[("World", Y)] / 1e6, 1), "first_year": years[0],
    "avg_before": rnd(sum(past) / len(past) / 1e6, 1), "top": bar[0], "second": bar[1], "third": bar[2],
    "top3_share_pct": rnd(100 * sum(a[(e, Y)] for e in ranked[:3]) / a[("World", Y)]),
    "top30_share_pct": rnd(100 * sum(a[(e, Y)] for e in ranked[:30]) / a[("World", Y)]),
    "max_year": max(years, key=lambda y: a[("World", y)]), "min_year": min(years, key=lambda y: a[("World", y)]),
    "n_countries": len(ranked),
    "africa": rnd(a[("Africa", Y)] / 1e6, 1) if ("Africa", Y) in a else None,
}})
