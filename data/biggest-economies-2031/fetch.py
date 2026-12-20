"""The world's 30 largest economies in 2031 by GDP in current US dollars, IMF WEO projections, with their 2026 rank.

Run: python3 data/biggest-economies-2031/fetch.py > data/biggest-economies-2031/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, imf, imf_countries, imf_largest, imf_name, imf_population, rnd  # noqa: E402

Y, NOW = 2031, 2026
gdp = imf("NGDPD")
top = imf_largest(Y, 30)
now = imf_largest(NOW, 60)
bar = [[imf_name(c), rnd(gdp[c][Y] / 1000, 2)] for c in top]
moves = [[imf_name(c), now.index(c) + 1, i + 1] for i, c in enumerate(top)]
growth = sorted(([imf_name(c), rnd(100 * (gdp[c][Y] / gdp[c][NOW] - 1))] for c in top), key=lambda r: -r[1])
emit({"year": Y, "bar": bar, "growth": growth, "facts": {
    "world_tn": rnd(gdp["WEOWORLD"][Y] / 1000, 1), "world_now_tn": rnd(gdp["WEOWORLD"][NOW] / 1000, 1),
    "top": bar[0], "second": bar[1], "third": bar[2], "fourth": bar[3], "fifth": bar[4],
    "rank_moves": [m for m in moves if m[1] != m[2]],
    "new_in_top30": [m for m in moves if m[1] > 30],
    "fastest_growth": growth[:3], "slowest_growth": growth[-3:],
    "top_now": [imf_name(c) for c in now[:5]],
}})
