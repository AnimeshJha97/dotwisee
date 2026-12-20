"""Births per woman by world region, 1950 to 2026 (UN estimates, then the medium projection), UN WPP 2024 via OWID.

Run: python3 data/births-per-woman-1950-2026/fetch.py > data/births-per-woman-1950-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("fertility-rate-with-projections")
est = data["fertility_rate__sex_all__age_all__variant_estimates"]
proj = data["fertility_rate__sex_all__age_all__variant_medium__projected"]
f = dict(proj)
f.update(est)
Y = 2026
REG = ["Africa (UN)", "Asia (UN)", "Latin America and the Caribbean (UN)", "Oceania (UN)", "Northern America (UN)", "Europe (UN)", "World"]
NAMES = {"Africa (UN)": "Africa", "Asia (UN)": "Asia", "Latin America and the Caribbean (UN)": "Latin America", "Oceania (UN)": "Oceania",
         "Northern America (UN)": "Northern America", "Europe (UN)": "Europe", "World": "World"}
REG = [r for r in REG if (r, 1950) in f]
pop = owid_population(Y)
big = sorted((e for e in pop if is_country(e, codes) and (e, 1950) in f and (e, Y) in f), key=lambda e: -pop[e])[:30]
# Headline bar: the biggest falls since 1950 among the 30 most populous countries.
bar = sorted(([e, rnd(f[(e, 1950)] - f[(e, Y)], 1)] for e in big), key=lambda r: -r[1])
years = list(range(1950, Y + 1, 5)) + [Y]
line = {"x": years, "series": [{"name": NAMES[r], "values": [rnd(f[(r, y)], 2) for y in years]} for r in REG]}
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "world_1950": rnd(f[("World", 1950)], 2), "world_now": rnd(f[("World", Y)], 2),
    "top": bar[0], "second": bar[1], "third": bar[2], "smallest": bar[-1],
    "regions_now": {NAMES[r]: rnd(f[(r, Y)], 2) for r in REG}, "regions_1950": {NAMES[r]: rnd(f[(r, 1950)], 2) for r in REG},
    "top_detail": [bar[0][0], rnd(f[(bar[0][0], 1950)], 2), rnd(f[(bar[0][0], Y)], 2)],
    "second_detail": [bar[1][0], rnd(f[(bar[1][0], 1950)], 2), rnd(f[(bar[1][0], Y)], 2)],
}})
