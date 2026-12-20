"""Military spending as a share of GDP in 2025, countries with at least 1 million people, SIPRI via OWID.

Run: python3 data/military-spending-share-of-gdp-2025/fetch.py > data/military-spending-share-of-gdp-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("military-expenditure-share-gdp")
s = data["share_gdp"]
Y = max(y for (_, y) in s)
pop = owid_population(Y)
ents = [e for (e, y) in s if y == Y and is_country(e, codes) and pop.get(e, 0) >= 1e6]
ranked = sorted(ents, key=lambda e: -s[(e, Y)])
bar = [[e, rnd(s[(e, Y)], 1)] for e in ranked[:30]]
emit({"year": Y, "bar": bar, "facts": {
    "top": bar[0], "second": bar[1], "third": bar[2], "n_countries": len(ranked),
    "n_over_2": sum(1 for e in ranked if s[(e, Y)] >= 2), "n_over_3_5": sum(1 for e in ranked if s[(e, Y)] >= 3.5),
    "n_over_5": sum(1 for e in ranked if s[(e, Y)] >= 5),
    "usa": rnd(s[("United States", Y)], 1), "china": rnd(s[("China", Y)], 1), "russia": rnd(s[("Russia", Y)], 1) if ("Russia", Y) in s else None,
    "germany": rnd(s[("Germany", Y)], 1), "world": rnd(s[("World", Y)], 1) if ("World", Y) in s else None,
    "median": rnd(sorted(s[(e, Y)] for e in ranked)[len(ranked) // 2], 1),
}})
