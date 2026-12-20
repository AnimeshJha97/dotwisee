"""Share of world GDP (purchasing power parity), 1980 to 2026, IMF WEO.

Run: python3 data/world-economic-map-1980-2026/fetch.py > data/world-economic-map-1980-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, imf, imf_countries, imf_largest, imf_name, imf_population, rnd  # noqa: E402

Y = 2026
sh = imf("PPPSH")  # % of world GDP at PPP
members = imf_countries()
ranked = sorted((c for c in sh if c in members and Y in sh[c]), key=lambda c: -sh[c][Y])
bar = [[imf_name(c), rnd(sh[c][Y], 1)] for c in ranked[:20]]
years = list(range(1980, Y + 1, 2))
line = {"x": years, "series": [{"name": n, "values": [rnd(sh[g][t], 1) if t in sh[g] else None for t in years]}
                               for g, n in [("CHN", "China"), ("USA", "United States"), ("EU", "European Union"), ("IND", "India"), ("JPN", "Japan")]]}
groups = {"x": years, "series": [{"name": n, "values": [rnd(sh[g][t], 1) for t in years]}
                                 for g, n in [("ADVEC", "Advanced economies"), ("OEMDC", "Emerging and developing economies")]]}
cross = next(t for t in range(1980, Y + 1) if sh["OEMDC"][t] > sh["ADVEC"][t])
china_us = next(t for t in range(1980, Y + 1) if sh["CHN"][t] > sh["USA"][t])
emit({"year": Y, "bar": bar, "line": line, "groups": groups, "facts": {
    "top": bar[0], "second": bar[1], "third": bar[2], "top3_share": rnd(sum(sh[c][Y] for c in ranked[:3]), 1),
    "china_1980": rnd(sh["CHN"][1980], 1), "usa_1980": rnd(sh["USA"][1980], 1), "eu_1980": rnd(sh["EU"][1980], 1),
    "eu_now": rnd(sh["EU"][Y], 1), "japan_1980": rnd(sh["JPN"][1980], 1), "japan_now": rnd(sh["JPN"][Y], 1),
    "adv_1980": rnd(sh["ADVEC"][1980], 1), "adv_now": rnd(sh["ADVEC"][Y], 1), "em_now": rnd(sh["OEMDC"][Y], 1),
    "year_em_passed_adv": cross, "year_china_passed_us": china_us,
}})
