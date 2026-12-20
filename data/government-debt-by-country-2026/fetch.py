"""General government gross debt as a share of GDP in 2026 in the 30 largest economies, IMF WEO.

Run: python3 data/government-debt-by-country-2026/fetch.py > data/government-debt-by-country-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, imf, imf_countries, imf_largest, imf_name, imf_population, rnd  # noqa: E402

Y = 2026
debt = imf("GGXWDG_NGDP")
top = [c for c in imf_largest(Y, 40) if Y in debt.get(c, {})][:30]
bar = sorted(([imf_name(c), rnd(debt[c][Y])] for c in top), key=lambda r: -r[1])
years = list(range(2000, Y + 1))
line = {"x": years, "series": [{"name": n, "values": [rnd(debt[g][t]) if t in debt[g] else None for t in years]}
                               for g, n in [("ADVEC", "Advanced economies"), ("OEMDC", "Emerging and developing economies"), ("WEOWORLD", "World")]]}
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "world": rnd(debt["WEOWORLD"][Y]), "world_2007": rnd(debt["WEOWORLD"][2007]),
    "adv": rnd(debt["ADVEC"][Y]), "em": rnd(debt["OEMDC"][Y]),
    "top": bar[0], "second": bar[1], "third": bar[2], "lowest": bar[-1],
    "n_over_100": sum(1 for _, v in bar if v >= 100), "usa": rnd(debt["USA"][Y]), "china": rnd(debt["CHN"][Y]),
}})
