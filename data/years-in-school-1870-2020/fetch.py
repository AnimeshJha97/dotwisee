"""Average years of schooling of people aged 15-64, 1870 to 2020, Wittgenstein Centre / Lee-Lee via OWID.

Run: python3 data/years-in-school-1870-2020/fetch.py > data/years-in-school-1870-2020/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, imf, imf_countries, imf_largest, imf_name, imf_url, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("mean-years-of-schooling-long-run")
s = data["mf_youth_and_adults__15_64_years__average_years_of_education"]
SINCE = 2020
cs = [e for e in codes if is_country(e, codes)]
Y = latest_year(s, cs, 100)
last = {}
for (e, y), v in s.items():
    if is_country(e, codes) and y >= SINCE and (e not in last or y > last[e][0]):
        last[e] = (y, v)
pop = owid_population(Y)
big = sorted((e for e in last if e in pop), key=lambda e: -pop[e])[:30]
bar = sorted(([e, rnd(last[e][1], 1)] for e in big), key=lambda r: -r[1])
yrs = sorted({last[e][0] for e in big})
allc = sorted(last, key=lambda e: -last[e][1])
FIRST = 1870
xs = sorted({y for (e, y) in s if e == "World" and y >= FIRST})
line = {"x": xs, "series": [{"name": "World", "values": [rnd(s[("World", y)], 1) for y in xs]}]} if xs else None
emit({"year": max(yrs), "years_used": yrs, "bar": bar, "line": line, "facts": {
    "top": bar[0], "second": bar[1], "third": bar[2], "lowest": bar[-1], "second_lowest": bar[-2],
    "top_any": [[e, rnd(last[e][1], 1), last[e][0]] for e in allc[:3]], "bottom_any": [[e, rnd(last[e][1], 1), last[e][0]] for e in allc[-3:]],
    "n_countries": len(last), "median30": bar[15][1], "top_over_lowest": rnd(bar[0][1] / bar[-1][1], 1),
    "world": rnd(s[("World", xs[-1])], 1) if xs else None, "world_first": rnd(s[("World", xs[0])], 1) if xs else None,
    "world_years": [xs[0], xs[-1]] if xs else None, "n_latest_year": sum(1 for e in big if last[e][0] == max(yrs)),
}})
