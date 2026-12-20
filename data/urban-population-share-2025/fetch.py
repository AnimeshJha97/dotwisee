"""Share of people living in cities and towns in 2025 in the 30 most populous countries, UN World Urbanization Prospects via OWID.

Run: python3 data/urban-population-share-2025/fetch.py > data/urban-population-share-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("share-of-population-urban")
u = data["share__area_type_urban__data_type_estimates"]
Y = max(y for (e, y) in u if e == "World")
pop = owid_population(Y)
big = sorted((e for e in pop if is_country(e, codes) and (e, Y) in u), key=lambda e: -pop[e])[:30]
bar = sorted(([e, rnd(u[(e, Y)], 1)] for e in big), key=lambda r: -r[1])
allc = sorted((e for (e, y) in u if y == Y and is_country(e, codes)), key=lambda e: u[(e, Y)])
years = list(range(1950, Y + 1, 5)) + ([Y] if Y % 5 else [])
REG = ["World", "Africa", "Asia", "Europe", "Latin America and the Caribbean (UN)", "Northern America (UN M49)", "Oceania"]
NM = {"Latin America and the Caribbean (UN)": "Latin America", "Northern America (UN M49)": "Northern America"}
REG = [r for r in REG if (r, 1950) in u and (r, Y) in u]
line = {"x": years, "series": [{"name": NM.get(r, r), "values": [rnd(u[(r, y)], 1) for y in years]} for r in REG]}
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "world": rnd(u[("World", Y)], 1), "world_1950": rnd(u[("World", 1950)], 1),
    "half_year": next(y for y in range(1950, Y + 1) if (("World", y) in u and u[("World", y)] >= 50)),
    "top": bar[0], "second": bar[1], "lowest": bar[-1], "second_lowest": bar[-2],
    "least_urban_any": [[e, rnd(u[(e, Y)], 1)] for e in allc[:3]], "most_urban_any": [[e, rnd(u[(e, Y)], 1)] for e in allc[-5:]],
    "n_under_half": sum(1 for _, v in bar if v < 50), "regions_now": {NM.get(r, r): rnd(u[(r, Y)], 1) for r in REG},
}})
