"""Our own analysis for the electric car post: change in a year, speed from 5% to 30%, and who buys the cars.

Run: python3 data/electric-car-share-2025/insights.py > data/electric-car-share-2025/insights.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, owid, rnd  # noqa: E402

s, codes = owid("electric-car-sales-share")
s = s["ev_sales_share"]
q = owid("electric-car-sales")[0]["ev_sales"]
Y = 2025
ents = [e for (e, y) in s if y == Y and is_country(e, codes)]
chg = sorted(([e, rnd(s[(e, Y)] - s[(e, Y - 1)], 1), s[(e, Y - 1)], s[(e, Y)]] for e in ents if (e, Y - 1) in s), key=lambda r: -r[1])


def first(e, level):
    return next((y for y in range(2010, Y + 1) if s.get((e, y), 0) >= level), None)


speed = sorted(([e, first(e, 30) - first(e, 5), first(e, 5), first(e, 30)] for e in ents if first(e, 30)), key=lambda r: (r[1], r[0]))
world = q[("World", Y)]
sellers = sorted(([e, q[(e, Y)]] for (e, y) in q if y == Y and is_country(e, codes)), key=lambda r: -r[1])
emit({"n": len(ents), "n_compared": len(chg), "gainers": chg[:12], "fallers": [r for r in chg[::-1] if r[1] < 0],
      "speed_5_to_30": speed, "world_sales_m": rnd(world / 1e6, 1), "world_sales_2020_m": rnd(q[("World", 2020)] / 1e6, 1),
      "sellers": [[e, rnd(v / 1e6, 2), rnd(100 * v / world, 1)] for e, v in sellers[:10]],
      "under5": sorted(([e, s[(e, Y)]] for e in ents if s[(e, Y)] < 5), key=lambda r: r[1])})
