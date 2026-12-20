"""Annual CO2 emissions from fossil fuels and industry by country in 2025, Global Carbon Project via OWID.

Run: python3 data/biggest-co2-emitters-2025/fetch.py > data/biggest-co2-emitters-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("annual-co2-emissions-per-country")
co2 = data["emissions_total"]  # tonnes
Y = max(y for (_, y) in co2)
ents = [e for (e, y) in co2 if y == Y and is_country(e, codes)]
ranked = sorted(ents, key=lambda e: -co2[(e, Y)])
world = co2[("World", Y)]
bar = [[e, rnd(co2[(e, Y)] / 1e6)] for e in ranked[:30]]  # million tonnes
years = list(range(1990, Y + 1, 5)) + ([Y] if Y % 5 else [])
line = {"x": years, "series": [{"name": e, "values": [rnd(co2[(e, y)] / 1e9, 2) for y in years]} for e in ranked[:4]]}
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "world_bn": rnd(world / 1e9, 1), "top": bar[0], "second": bar[1], "third": bar[2],
    "top_share": rnd(100 * co2[(ranked[0], Y)] / world), "top2_share": rnd(100 * sum(co2[(e, Y)] for e in ranked[:2]) / world),
    "top10_share": rnd(100 * sum(co2[(e, Y)] for e in ranked[:10]) / world),
    "world_change_pct": rnd(100 * (world / co2[("World", Y - 1)] - 1), 1),
    "top_change_pct": rnd(100 * (co2[(ranked[0], Y)] / co2[(ranked[0], Y - 1)] - 1), 1),
    "world_vs_1990_pct": rnd(100 * (world / co2[("World", 1990)] - 1)),
}})
