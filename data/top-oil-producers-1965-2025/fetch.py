"""The biggest oil producers, 1965 to the latest year, Energy Institute Statistical Review via OWID.

Run: python3 data/top-oil-producers-1965-2025/fetch.py > data/top-oil-producers-1965-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("oil-production-by-country")
o = data["oil_production_twh"]
Y = max(y for (e, y) in o if e == "World")
ranked = sorted((e for (e, y) in o if y == Y and is_country(e, codes)), key=lambda e: -o[(e, Y)])
w = o[("World", Y)]
bar = [[e, rnd(100 * o[(e, Y)] / w, 1)] for e in ranked[:30]]  # share of world production, %
years = list(range(1965, Y + 1))
TOP = ranked[:6]
line = {"x": years, "series": [{"name": e, "values": [rnd(o[(e, y)]) if (e, y) in o else None for y in years]} for e in TOP]}
leader = {y: max((e for (e, yy) in o if yy == y and is_country(e, codes)), key=lambda e: o[(e, y)]) for y in years}
switches = [[y, leader[y]] for i, y in enumerate(years) if i == 0 or leader[y] != leader[years[i - 1]]]
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "world_twh": rnd(w), "world_1965_twh": rnd(o[("World", 1965)]), "growth_x": rnd(w / o[("World", 1965)], 1),
    "top": bar[0], "second": bar[1], "third": bar[2], "top3_share": rnd(sum(v for _, v in bar[:3]), 1),
    "top10_share": rnd(sum(v for _, v in bar[:10]), 1), "leaders": switches,
    "opec_share": rnd(100 * o[("OPEC (EI)", Y)] / w, 1) if ("OPEC (EI)", Y) in o else None,
    "usa_2008": rnd(o[("United States", 2008)]), "usa_now": rnd(o[("United States", Y)]),
    "usa_x_since_2008": rnd(o[("United States", Y)] / o[("United States", 2008)], 1),
    "n_countries": len(ranked),
}})
