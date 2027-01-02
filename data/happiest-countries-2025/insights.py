"""Our own analysis for the happiness post: happiness against income, and change since 2011.

The expected score is a straight-line fit of the life evaluation score on log2(GDP per person, PPP) across every
country with both figures. The gap is the actual score minus the expected one.

Run: python3 data/happiest-countries-2025/insights.py > data/happiest-countries-2025/insights.json
"""
import math
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, owid, rnd  # noqa: E402

h, codes = owid("happiness-cantril-ladder")
h = h["cantril_ladder_score"]
gdp = owid("gdp-per-capita-worldbank")[0]["ny_gdp_pcap_pp_kd"]
Y, BASE = 2025, 2011
ents = [e for (e, y) in h if y == Y and is_country(e, codes)]
both = [e for e in ents if (e, Y) in gdp]
xs = [math.log2(gdp[(e, Y)]) for e in both]
ys = [h[(e, Y)] for e in both]
n = len(both)
mx, my = sum(xs) / n, sum(ys) / n
sxy = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
sxx = sum((x - mx) ** 2 for x in xs)
slope = sxy / sxx
r2 = sxy ** 2 / (sxx * sum((y - my) ** 2 for y in ys))
rows = sorted(([e, rnd(y - my - slope * (x - mx), 2), rnd(y, 2), rnd(my + slope * (x - mx), 2), rnd(gdp[(e, Y)], -2)]
               for e, x, y in zip(both, xs, ys)), key=lambda r: -r[1])
chg = sorted(([e, rnd(h[(e, Y)] - h[(e, BASE)], 2), rnd(h[(e, BASE)], 2), rnd(h[(e, Y)], 2)] for e in ents if (e, BASE) in h),
             key=lambda r: -r[1])
tops = {y: max((e for (e, yy) in h if yy == y and is_country(e, codes)), key=lambda e: h[(e, y)]) for y in sorted({y for _, y in h})}
emit({"n_income": n, "points_per_doubling": rnd(slope, 2), "r2_pct": rnd(100 * r2), "above": rows[:10], "below": rows[-10:][::-1],
      "n_change": len(chg), "n_up": sum(1 for r in chg if r[1] > 0), "gainers": chg[:10], "losers": chg[-10:][::-1], "tops": tops})
