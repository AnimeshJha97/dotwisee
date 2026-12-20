"""Government budget balance (net lending/borrowing) as a share of GDP in 2026 in the 30 largest economies, IMF WEO.

Run: python3 data/budget-deficits-2026/fetch.py > data/budget-deficits-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, imf, imf_countries, imf_largest, imf_name, imf_population, rnd  # noqa: E402

Y = 2026
bal = imf("GGXCNL_NGDP")  # % of GDP; negative = deficit
top = [c for c in imf_largest(Y, 40) if Y in bal.get(c, {})][:30]
bar = sorted(([imf_name(c), rnd(-bal[c][Y], 1)] for c in top), key=lambda r: -r[1])  # deficit as a positive number
years = list(range(2000, Y + 1))
line = {"x": years, "series": [{"name": n, "values": [rnd(-bal[g][t], 1) if t in bal[g] else None for t in years]}
                               for g, n in [("ADVEC", "Advanced economies"), ("OEMDC", "Emerging and developing economies"), ("WEOWORLD", "World")]]}
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "top": bar[0], "second": bar[1], "third": bar[2],
    "surpluses": [r for r in bar if r[1] < 0], "n_surplus": sum(1 for r in bar if r[1] < 0), "n_over_3": sum(1 for _, v in bar if v > 3),
    "world": rnd(-bal["WEOWORLD"][Y], 1), "world_2020": rnd(-bal["WEOWORLD"][2020], 1),
    "usa": rnd(-bal["USA"][Y], 1), "china": rnd(-bal["CHN"][Y], 1),
}})
