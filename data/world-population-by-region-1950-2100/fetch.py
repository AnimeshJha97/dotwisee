"""World population by continent, 1950 to 2100 (UN estimates to 2023, then the medium projection), UN WPP 2024 via OWID.

Run: python3 data/world-population-by-region-1950-2100/fetch.py > data/world-population-by-region-1950-2100/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("population-regions-with-projections")
p = data["population"]
Y = 2026
REG = {"Asia (UN)": "Asia", "Africa (UN)": "Africa", "Europe (UN)": "Europe", "Latin America and the Caribbean (UN)": "Latin America",
       "Northern America (UN)": "Northern America", "Oceania (UN)": "Oceania"}
bar = sorted(([n, rnd(p[(r, Y)] / 1e9, 2)] for r, n in REG.items()), key=lambda x: -x[1])
years = list(range(1950, 2101, 10))
line = {"x": years, "series": [{"name": n, "values": [rnd(p[(r, y)] / 1e9, 2) for y in years]} for r, n in REG.items()]}
w = lambda y: p[("World", y)]
peak = max(range(1950, 2101), key=w)
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "world": rnd(w(Y) / 1e9, 2), "world_1950": rnd(w(1950) / 1e9, 2), "world_2100": rnd(w(2100) / 1e9, 2),
    "peak_year": peak, "peak": rnd(w(peak) / 1e9, 2),
    "asia_share": rnd(100 * p[("Asia (UN)", Y)] / w(Y), 1), "africa_share": rnd(100 * p[("Africa (UN)", Y)] / w(Y), 1),
    "africa_share_2100": rnd(100 * p[("Africa (UN)", 2100)] / w(2100), 1), "africa_share_1950": rnd(100 * p[("Africa (UN)", 1950)] / w(1950), 1),
    "asia_peak_year": max(range(1950, 2101), key=lambda y: p[("Asia (UN)", y)]), "asia_peak": rnd(max(p[("Asia (UN)", y)] for y in range(1950, 2101)) / 1e9, 2),
    "europe_peak_year": max(range(1950, 2101), key=lambda y: p[("Europe (UN)", y)]),
    "europe_share_1950": rnd(100 * p[("Europe (UN)", 1950)] / w(1950), 1), "europe_share_2100": rnd(100 * p[("Europe (UN)", 2100)] / w(2100), 1),
    "africa_2100": rnd(p[("Africa (UN)", 2100)] / 1e9, 2), "asia_2100": rnd(p[("Asia (UN)", 2100)] / 1e9, 2),
}})
