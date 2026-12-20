"""Unemployment rate in 2026 for the largest economies the IMF publishes it for, IMF WEO.

Run: python3 data/unemployment-rate-by-country-2026/fetch.py > data/unemployment-rate-by-country-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, imf, imf_countries, imf_largest, imf_name, imf_population, rnd  # noqa: E402

Y = 2026
lur = imf("LUR")  # % of labour force
top = [c for c in imf_largest(Y, 60) if Y in lur.get(c, {})][:30]
bar = sorted(([imf_name(c), rnd(lur[c][Y], 1)] for c in top), key=lambda r: -r[1])
years = list(range(2000, Y + 1))
line = {"x": years, "series": [{"name": n, "values": [rnd(lur[g][t], 1) if t in lur[g] else None for t in years]}
                               for g, n in [("ADVEC", "Advanced economies"), ("EURO", "Euro area"), ("USA", "United States"), ("JPN", "Japan")]]}
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "top": bar[0], "second": bar[1], "third": bar[2], "lowest": bar[-1], "second_lowest": bar[-2],
    "adv": rnd(lur["ADVEC"][Y], 1), "adv_2010": rnd(lur["ADVEC"][2010], 1), "euro": rnd(lur["EURO"][Y], 1),
    "euro_2013": rnd(lur["EURO"][2013], 1), "usa": rnd(lur["USA"][Y], 1),
    "n_below_5": sum(1 for _, v in bar if v < 5), "n_over_10": sum(1 for _, v in bar if v >= 10),
    "skipped_no_data": [imf_name(c) for c in imf_largest(Y, 30) if Y not in lur.get(c, {})],
}})
