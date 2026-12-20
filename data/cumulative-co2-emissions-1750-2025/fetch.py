"""Cumulative CO2 emissions from fossil fuels and industry since 1750, by country, Global Carbon Project via OWID.

Run: python3 data/cumulative-co2-emissions-1750-2025/fetch.py > data/cumulative-co2-emissions-1750-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("cumulative-co-emissions")
c = data["cumulative_emissions_total"]
Y = max(y for (_, y) in c)
ents = [e for (e, y) in c if y == Y and is_country(e, codes)]
ranked = sorted(ents, key=lambda e: -c[(e, Y)])
world = c[("World", Y)]
bar = [[e, rnd(c[(e, Y)] / 1e9)] for e in ranked[:30]]  # billion tonnes
years = list(range(1850, Y + 1, 25)) + ([Y] if (Y - 1850) % 25 else [])
line = {"x": years, "series": [{"name": e, "values": [rnd(c[(e, y)] / 1e9) if (e, y) in c else 0 for y in years]} for e in ranked[:4]]}
half = next(y for y in sorted({y for (e, y) in c if e == "World"}) if c[("World", y)] >= world / 2)
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "world_bn": rnd(world / 1e9), "top": bar[0], "second": bar[1], "third": bar[2],
    "top_share": rnd(100 * c[(ranked[0], Y)] / world), "second_share": rnd(100 * c[(ranked[1], Y)] / world),
    "top10_share": rnd(100 * sum(c[(e, Y)] for e in ranked[:10]) / world),
    "half_emitted_since": half, "eu": rnd(c[("European Union (27)", Y)] / 1e9) if ("European Union (27)", Y) in c else None,
}})
