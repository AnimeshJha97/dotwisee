"""Share of one-year-olds who got all three doses of the diphtheria, tetanus and pertussis vaccine (DTP3), WHO/UNICEF estimates via OWID.

Run: python3 data/childhood-vaccination-rates-2025/fetch.py > data/childhood-vaccination-rates-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("global-vaccination-coverage")
s = data["coverage__antigen_dtpcv3"]
Y = max(y for (e, y) in s if e == "World")
pop = owid_population(Y)
big = sorted((e for e in pop if is_country(e, codes) and (e, Y) in s), key=lambda e: -pop[e])[:30]
bar = sorted(([e, rnd(s[(e, Y)], 0)] for e in big), key=lambda r: -r[1])
allc = sorted((e for (e, y) in s if y == Y and is_country(e, codes)), key=lambda e: -s[(e, Y)])
FIRST = 2000
years = [y for y in range(FIRST, Y + 1) if ("World", y) in s]
m = data["coverage__antigen_mcv1"]
line = {"x": years, "series": [{"name": "DTP3 (3 doses)", "values": [rnd(s[("World", y)], 0) for y in years]},
                               {"name": "Measles (1st dose)", "values": [rnd(m[("World", y)], 0) if ("World", y) in m else None for y in years]}]}
zero = {e: pop[e] for e in big}
w = s[("World", Y)]
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "world": rnd(w, 0), "world_first": rnd(s[("World", FIRST)], 0), "first": FIRST,
    "top": bar[0], "second": bar[1], "third": bar[2], "lowest": bar[-1], "second_lowest": bar[-2],
    "top_any": [[e, rnd(s[(e, Y)], 0)] for e in allc[:3]], "bottom_any": [[e, rnd(s[(e, Y)], 0)] for e in allc[-3:]],
    "n_over_world": sum(1 for _, v in bar if v > w), "n_countries": len(allc),
    "world_2019": rnd(s[("World", 2019)]), "world_2021": rnd(s[("World", 2021)]), "mcv1": rnd(m[("World", Y)]), "n_90_plus": sum(1 for _, v in bar if v >= 90), "top_over_lowest": rnd(bar[0][1] / bar[-1][1]) if bar[-1][1] else None,
}})
