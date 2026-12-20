"""CO2 emissions per person in 2025 in the 30 countries that emit the most, Global Carbon Project via OWID.

Run: python3 data/co2-per-person-2025/fetch.py > data/co2-per-person-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

total, codes = owid("annual-co2-emissions-per-country")
pc, _ = owid("co-emissions-per-capita")
t, p = total["emissions_total"], pc["emissions_total_per_capita"]
Y = max(y for (_, y) in t)
big = sorted((e for (e, y) in t if y == Y and is_country(e, codes)), key=lambda e: -t[(e, Y)])[:30]
bar = sorted(([e, rnd(p[(e, Y)], 1)] for e in big), key=lambda r: -r[1])
emit({"year": Y, "bar": bar, "facts": {
    "world": rnd(p[("World", Y)], 1), "top": bar[0], "second": bar[1], "third": bar[2], "lowest": bar[-1],
    "n_over_world": sum(1 for _, v in bar if v > p[("World", Y)]),
    "top_over_lowest": rnd(bar[0][1] / bar[-1][1]),
    "usa": rnd(p[("United States", Y)], 1), "china": rnd(p[("China", Y)], 1), "eu": rnd(p[("European Union (27)", Y)], 1) if ("European Union (27)", Y) in p else None,
}})
