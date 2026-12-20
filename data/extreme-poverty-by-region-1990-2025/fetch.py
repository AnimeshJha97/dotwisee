"""Share of people in extreme poverty (below $3.00 a day, 2021 prices) by World Bank region, 1990 to 2025, World Bank PIP via OWID.

Run: python3 data/extreme-poverty-by-region-1990-2025/fetch.py > data/extreme-poverty-by-region-1990-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("share-of-population-in-extreme-poverty")
k = [c for c in data if c.startswith("headcount_ratio")][0]
p = data[k]
Y = 2025
REG = {"Sub-Saharan Africa (WB)": "Sub-Saharan Africa", "Middle East, North Africa, Afghanistan and Pakistan (WB)": "Middle East, N. Africa, Afg. & Pak.",
       "Latin America and Caribbean (WB)": "Latin America", "South Asia (WB)": "South Asia", "East Asia and Pacific (WB)": "East Asia & Pacific",
       "Europe and Central Asia (WB)": "Europe & Central Asia", "World": "World"}
REG = {r: n for r, n in REG.items() if (r, Y) in p and (r, 1990) in p}
bar = sorted(([n, rnd(p[(r, Y)], 1)] for r, n in REG.items() if r != "World"), key=lambda x: -x[1])
years = list(range(1990, Y + 1))
line = {"x": years, "series": [{"name": n, "values": [rnd(p[(r, y)], 1) if (r, y) in p else None for y in years]} for r, n in REG.items()]}
fall = sorted(([n, rnd(p[(r, 1990)] - p[(r, Y)], 1)] for r, n in REG.items() if r != "World"), key=lambda x: -x[1])
pop = data["population_historical"]
emit({"year": Y, "regions": list(REG), "bar": bar, "line": line, "facts": {
    "world": rnd(p[("World", Y)], 1), "world_1990": rnd(p[("World", 1990)], 1), "world_2026": rnd(p[("World", 2026)], 1) if ("World", 2026) in p else None,
    "fall_pp": fall, "ssa_1990": rnd(p[("Sub-Saharan Africa (WB)", 1990)], 1),
    "eap_1990": rnd(p[("East Asia and Pacific (WB)", 1990)], 1), "sa_1990": rnd(p[("South Asia (WB)", 1990)], 1),
    "world_people_m": rnd(p[("World", Y)] / 100 * pop[("World", Y)] / 1e6) if ("World", Y) in pop else None,
    "ssa_people_m": rnd(p[("Sub-Saharan Africa (WB)", Y)] / 100 * pop[("Sub-Saharan Africa (WB)", Y)] / 1e6) if ("Sub-Saharan Africa (WB)", Y) in pop else None,
}})
