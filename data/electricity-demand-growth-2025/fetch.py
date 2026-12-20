"""Electricity demand growth from 2024 to 2025 in the 30 countries that use the most electricity, Ember via OWID energy-data.

Run: python3 data/electricity-demand-growth-2025/fetch.py > data/electricity-demand-growth-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

import csv
import io

URL = "https://raw.githubusercontent.com/owid/energy-data/master/owid-energy-data.csv"
rows = list(csv.DictReader(io.StringIO(fetch(URL))))
d, iso = {}, {}
for r in rows:
    iso[r["country"]] = r["iso_code"]
    if r["electricity_demand"]:
        d[(r["country"], int(r["year"]))] = float(r["electricity_demand"])
isc = lambda e: len(iso.get(e, "")) == 3 and not iso[e].startswith("OWID")
Y = max(y for (e, y) in d if e == "World")
big = sorted((e for (e, y) in d if y == Y and isc(e) and (e, Y - 1) in d), key=lambda e: -d[(e, Y)])[:30]
gr = lambda e, y=Y: 100 * (d[(e, y)] / d[(e, y - 1)] - 1)
bar = sorted(([e, rnd(gr(e), 1)] for e in big), key=lambda r: -r[1])
years = list(range(2001, Y + 1))
col = [[str(y), rnd(d[("World", y)] - d[("World", y - 1)])] for y in range(2015, Y + 1)]
emit({"year": Y, "bar": bar, "column": col, "facts": {
    "world": rnd(d[("World", Y)]), "world_growth": rnd(gr("World"), 1), "world_add_twh": rnd(d[("World", Y)] - d[("World", Y - 1)]),
    "world_growth_prev": rnd(gr("World", Y - 1), 1), "avg_growth_2015_2024": rnd(100 * ((d[("World", Y - 1)] / d[("World", 2014)]) ** (1 / 10) - 1), 1),
    "top": bar[0], "second": bar[1], "third": bar[2], "lowest": bar[-1], "n_fall": sum(1 for _, v in bar if v < 0),
    "china": rnd(gr("China"), 1), "usa": rnd(gr("United States"), 1), "china_add": rnd(d[("China", Y)] - d[("China", Y - 1)]),
    "usa_add": rnd(d[("United States", Y)] - d[("United States", Y - 1)]),
    "eu": rnd(gr("European Union (27)"), 1) if ("European Union (27)", Y) in d else None,
}})
