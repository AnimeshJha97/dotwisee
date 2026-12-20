"""Current account balance as a share of GDP in 2026 in the 30 largest economies, IMF WEO.

Run: python3 data/trade-surpluses-deficits-2026/fetch.py > data/trade-surpluses-deficits-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, imf, imf_countries, imf_largest, imf_name, imf_population, rnd  # noqa: E402

Y = 2026
ca = imf("BCA_NGDPD")   # % of GDP
cab = imf("BCA")        # billions of US dollars
top = [c for c in imf_largest(Y, 40) if Y in ca.get(c, {})][:30]
bar = sorted(([imf_name(c), rnd(ca[c][Y], 1)] for c in top), key=lambda r: -r[1])
usd = sorted(([imf_name(c), rnd(cab[c][Y])] for c in top if Y in cab.get(c, {})), key=lambda r: -r[1])
emit({"year": Y, "bar": bar, "usd": usd, "facts": {
    "top": bar[0], "second": bar[1], "third": bar[2], "lowest": bar[-1], "second_lowest": bar[-2],
    "n_surplus": sum(1 for _, v in bar if v > 0), "n_deficit": sum(1 for _, v in bar if v < 0),
    "biggest_surplus_usd": usd[0], "second_surplus_usd": usd[1], "biggest_deficit_usd": usd[-1],
}})
