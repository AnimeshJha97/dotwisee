"""Reported measles cases worldwide and by country, 1980 to the latest year, WHO via OWID.

Run: python3 data/measles-cases-1980-2024/fetch.py > data/measles-cases-1980-2024/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("reported-cases-of-measles")
c = data["measles__number_of_reported_cases"]
Y = max(y for (e, y) in c if e == "World")
ranked = sorted((e for (e, y) in c if y == Y and is_country(e, codes)), key=lambda e: -c[(e, Y)])
bar = [[e, rnd(c[(e, Y)])] for e in ranked[:30]]
years = sorted(y for (e, y) in c if e == "World")
line = {"x": years, "series": [{"name": "World", "values": [rnd(c[("World", y)]) for y in years]}]}
low = min((y for y in years if y >= 2000), key=lambda y: c[("World", y)])
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "world": rnd(c[("World", Y)]), "world_prev": rnd(c[("World", Y - 1)]), "world_1980": rnd(c[("World", 1980)]),
    "low_year": low, "low": rnd(c[("World", low)]), "y2019": rnd(c[("World", 2019)]), "y2021": rnd(c[("World", 2021)]),
    "fall_since_1980_pct": rnd(100 * (1 - c[("World", Y)] / c[("World", 1980)])),
    "top": bar[0], "second": bar[1], "third": bar[2], "top10_share_pct": rnd(100 * sum(v for _, v in bar[:10]) / c[("World", Y)]),
    "n_over_10k": sum(1 for e in ranked if c[(e, Y)] >= 10000),
}})
