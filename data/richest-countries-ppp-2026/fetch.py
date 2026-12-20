"""GDP per person at purchasing power parity in 2026, countries with at least 1 million people, IMF WEO.

Run: python3 data/richest-countries-ppp-2026/fetch.py > data/richest-countries-ppp-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, imf, imf_countries, imf_largest, imf_name, imf_population, rnd  # noqa: E402

Y = 2026
pc = imf("PPPPC")    # current international dollars
usd = imf("NGDPDPC")  # current US dollars, for comparison
pop = imf_population(Y)
members = imf_countries()
ok = [c for c in pc if c in members and Y in pc[c] and pop.get(c, 0) >= 1]
ranked = sorted(ok, key=lambda c: -pc[c][Y])
usd_ranked = sorted([c for c in ok if Y in usd.get(c, {})], key=lambda c: -usd[c][Y])
bar = [[imf_name(c), rnd(pc[c][Y])] for c in ranked[:30]]
# Ratio of PPP to dollar income: how much further money goes at local prices.
ratio = sorted(([imf_name(c), rnd(pc[c][Y] / usd[c][Y], 1)] for c in ranked[:30] if Y in usd.get(c, {})), key=lambda r: -r[1])
world = pc["WEOWORLD"][Y]
emit({"year": Y, "bar": bar, "facts": {
    "n_countries": len(ranked), "top": bar[0], "second": bar[1], "third": bar[2], "number30": bar[-1],
    "world": rnd(world), "lowest": [imf_name(ranked[-1]), rnd(pc[ranked[-1]][Y])],
    "usa": rnd(pc["USA"][Y]), "usa_rank": ranked.index("USA") + 1, "usa_rank_usd": usd_ranked.index("USA") + 1,
    "biggest_ppp_boost_in_top30": ratio[0], "smallest_ppp_boost_in_top30": ratio[-1],
    "china": rnd(pc["CHN"][Y]), "china_rank": ranked.index("CHN") + 1,
    "top_over_world": rnd(pc[ranked[0]][Y] / world, 1),
}})
