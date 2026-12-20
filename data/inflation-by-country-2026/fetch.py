"""Consumer price inflation in 2026 in the 30 largest economies, plus the highest anywhere, IMF WEO.

Run: python3 data/inflation-by-country-2026/fetch.py > data/inflation-by-country-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, imf, imf_countries, imf_largest, imf_name, imf_population, rnd  # noqa: E402

Y = 2026
inf = imf("PCPIPCH")  # average consumer prices, annual % change
pop = imf_population(Y)
members = imf_countries()
top = [c for c in imf_largest(Y, 40) if Y in inf.get(c, {})][:30]
bar = sorted(([imf_name(c), rnd(inf[c][Y], 1)] for c in top), key=lambda r: -r[1])
allc = sorted((c for c in inf if c in members and Y in inf[c] and pop.get(c, 0) >= 1), key=lambda c: -inf[c][Y])
high = [[imf_name(c), rnd(inf[c][Y], 1)] for c in allc[:10]]
years = list(range(2000, Y + 1))
line = {"x": years, "series": [{"name": n, "values": [rnd(inf[g][t], 1) for t in years]}
                               for g, n in [("ADVEC", "Advanced economies"), ("OEMDC", "Emerging and developing economies"), ("WEOWORLD", "World")]]}
emit({"year": Y, "bar": bar, "high": high, "line": line, "facts": {
    "world": rnd(inf["WEOWORLD"][Y], 1), "world_2022": rnd(inf["WEOWORLD"][2022], 1),
    "adv": rnd(inf["ADVEC"][Y], 1), "em": rnd(inf["OEMDC"][Y], 1),
    "top": bar[0], "second": bar[1], "lowest": bar[-1],
    "highest_anywhere": high[0], "n_over_10": sum(1 for c in allc if inf[c][Y] >= 10),
    "n_below_0": sum(1 for c in allc if inf[c][Y] < 0), "n_countries": len(allc),
    "n_top30_2_to_3": sum(1 for _, v in bar if 2 <= v <= 3),
}})
