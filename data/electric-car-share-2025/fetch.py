"""Share of new cars sold that are electric (battery and plug-in hybrid) in 2025, IEA Global EV Outlook via OWID.

Run: python3 data/electric-car-share-2025/fetch.py > data/electric-car-share-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("electric-car-sales-share")
s = data["ev_sales_share"]
Y = max(y for (_, y) in s)
ents = [e for (e, y) in s if y == Y and is_country(e, codes)]
ranked = sorted(ents, key=lambda e: -s[(e, Y)])
bar = [[e, rnd(s[(e, Y)], 1)] for e in ranked[:30]]
years = list(range(2015, Y + 1))
line_ents = [e for e in ["China", "European Union (27)", "World", "United States"] if (e, Y) in s]
line = {"x": years, "series": [{"name": e.replace(" (27)", ""), "values": [rnd(s[(e, y)], 1) if (e, y) in s else None for y in years]} for e in line_ents]}
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "top": bar[0], "second": bar[1], "third": bar[2], "number30": bar[-1], "n_countries": len(ranked),
    "world": rnd(s[("World", Y)], 1) if ("World", Y) in s else None, "world_2020": rnd(s[("World", 2020)], 1) if ("World", 2020) in s else None,
    "china": rnd(s[("China", Y)], 1), "usa": rnd(s[("United States", Y)], 1), "n_over_50": sum(1 for e in ranked if s[(e, Y)] >= 50),
    "line_entities": line_ents, "all_entities": sorted(e for (e, y) in s if y == Y and not is_country(e, codes)),
}})
