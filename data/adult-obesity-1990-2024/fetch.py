"""Share of adults (18+) with obesity (BMI of 30 or more), 1990 to the latest year, NCD-RisC / WHO via OWID.

Run: python3 data/adult-obesity-1990-2024/fetch.py > data/adult-obesity-1990-2024/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("share-of-adults-defined-as-obese")
s = data["obesity_among_adults__bmi__gt__30_kg_m2__crude_estimate__pct__sex_both_sexes__age_group_18plus__years_of_age"]
Y = max(y for (e, y) in s if e == "World") if any(e == "World" for (e, _) in s) else latest_year(s, [e for e in codes if is_country(e, codes)], 120)
pop = owid_population(Y)
big = sorted((e for e in pop if is_country(e, codes) and (e, Y) in s), key=lambda e: -pop[e])[:30]
bar = sorted(([e, rnd(s[(e, Y)], 1)] for e in big), key=lambda r: -r[1])
allc = sorted((e for (e, y) in s if y == Y and is_country(e, codes)), key=lambda e: -s[(e, Y)])
FIRST = 1990
years = [y for y in range(FIRST, Y + 1) if ("World", y) in s]
REG = ["World", "Africa", "Asia", "Europe", "North America", "South America", "Oceania"]
REG = [r for r in REG if (r, FIRST) in s and (r, Y) in s]
line = {"x": years, "series": [{"name": r, "values": [rnd(s[(r, y)], 1) if (r, y) in s else None for y in years]} for r in REG]}
w = s.get(("World", Y))
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "world": rnd(w, 1) if w is not None else None, "world_first": rnd(s[("World", FIRST)], 1) if ("World", FIRST) in s else None, "first": FIRST,
    "top": bar[0], "second": bar[1], "third": bar[2], "lowest": bar[-1], "second_lowest": bar[-2],
    "top_any": [[e, rnd(s[(e, Y)], 1)] for e in allc[:3]], "bottom_any": [[e, rnd(s[(e, Y)], 1)] for e in allc[-3:]],
    "n_over_world": sum(1 for _, v in bar if w is not None and v > w), "n_countries": len(allc),
    "regions_now": {r: rnd(s[(r, Y)], 1) for r in REG}, "regions_first": {r: rnd(s[(r, FIRST)], 1) for r in REG},
}})
