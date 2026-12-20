"""The world's 30 largest economies in 2026 by GDP in current US dollars, IMF World Economic Outlook.

Run: python3 data/biggest-economies-2026/fetch.py > data/biggest-economies-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, imf, imf_countries, imf_largest, imf_name, imf_population, rnd  # noqa: E402

Y = 2026
gdp = imf("NGDPD")  # billions of US dollars
top = imf_largest(Y, 30)
world = gdp["WEOWORLD"][Y]
bar = [[imf_name(c), rnd(gdp[c][Y] / 1000, 2)] for c in top]  # trillions
years = list(range(2000, Y + 1, 2))
line = {"x": years, "series": [{"name": imf_name(c), "values": [rnd(100 * gdp[c][t] / gdp["WEOWORLD"][t], 1) for t in years]}
                               for c in top[:4]]}
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "world_tn": rnd(world / 1000, 1),
    "top": bar[0], "second": bar[1], "third": bar[2],
    "top_share": rnd(100 * gdp[top[0]][Y] / world, 1),
    "top2_share": rnd(100 * (gdp[top[0]][Y] + gdp[top[1]][Y]) / world, 1),
    "top10_share": rnd(100 * sum(gdp[c][Y] for c in top[:10]) / world),
    "top30_share": rnd(100 * sum(gdp[c][Y] for c in top) / world),
    "number30": bar[-1],
    "over_1tn": sum(1 for _, v in bar if v >= 1),
}})
