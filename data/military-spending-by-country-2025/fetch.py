"""Military spending by country in 2025, constant 2024 US dollars, SIPRI via OWID.

Run: python3 data/military-spending-by-country-2025/fetch.py > data/military-spending-by-country-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("military-spending-sipri")
m = data["constant_usd"]
Y = max(y for (_, y) in m)
ents = [e for (e, y) in m if y == Y and is_country(e, codes)]
ranked = sorted(ents, key=lambda e: -m[(e, Y)])
bar = [[e, rnd(m[(e, Y)] / 1e9, 1)] for e in ranked[:30]]  # billions
total = sum(m[(e, Y)] for e in ents)
world = m.get(("World", Y))
years = list(range(1990, Y + 1, 5)) + ([Y] if Y % 5 else [])
wseries = {"x": years, "series": [{"name": "World", "values": [rnd(m[("World", y)] / 1e9) if ("World", y) in m else None for y in years]}]}
prev = sum(m[(e, Y - 1)] for e in ents if (e, Y - 1) in m)
emit({"year": Y, "bar": bar, "line": wseries, "facts": {
    "world_bn": rnd((world or total) / 1e9), "world_from": "World" if world else "sum of countries",
    "top": bar[0], "second": bar[1], "third": bar[2],
    "top_share": rnd(100 * m[(ranked[0], Y)] / (world or total)),
    "top10_share": rnd(100 * sum(m[(e, Y)] for e in ranked[:10]) / (world or total)),
    "world_change_pct": rnd(100 * (m[("World", Y)] / m[("World", Y - 1)] - 1), 1) if world and ("World", Y - 1) in m else None,
    "world_vs_1990_pct": rnd(100 * (m[("World", Y)] / m[("World", 1990)] - 1)) if world and ("World", 1990) in m else None,
    "n_countries": len(ents),
    "top_vs_next9": rnd(m[(ranked[0], Y)] / sum(m[(e, Y)] for e in ranked[1:10]), 2),
    "ukraine_rank": ranked.index("Ukraine") + 1,
}})
