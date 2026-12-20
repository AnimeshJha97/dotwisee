"""Life expectancy at birth, 1950 to the latest year, UN World Population Prospects (and HMD for long series) via OWID.

Run: python3 data/life-expectancy-1950-2023/fetch.py > data/life-expectancy-1950-2023/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("life-expectancy")
L = data["life_expectancy_0"]
Y = max(y for (e, y) in L if e == "World")
pop = owid_population(Y)
big = sorted((e for e in pop if is_country(e, codes) and (e, Y) in L and (e, 1950) in L), key=lambda e: -pop[e])[:30]
bar = sorted(([e, rnd(L[(e, Y)], 1)] for e in big), key=lambda r: -r[1])
gain = sorted(([e, rnd(L[(e, Y)] - L[(e, 1950)], 1)] for e in big), key=lambda r: -r[1])
REG = ["World", "Africa", "Asia", "Europe", "Latin America and the Caribbean", "Northern America", "Oceania"]
NM = {"Latin America and the Caribbean": "Latin America"}
years = list(range(1950, Y + 1, 5)) + ([Y] if Y % 5 else [])
line = {"x": years, "series": [{"name": NM.get(r, r), "values": [rnd(L[(r, y)], 1) for y in years]} for r in REG if (r, 1950) in L]}
allc = sorted((e for (e, y) in L if y == Y and is_country(e, codes)), key=lambda e: -L[(e, Y)])
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "world": rnd(L[("World", Y)], 1), "world_1950": rnd(L[("World", 1950)], 1), "world_2019": rnd(L[("World", 2019)], 1), "world_2021": rnd(L[("World", 2021)], 1),
    "top": bar[0], "second": bar[1], "lowest": bar[-1], "gain_top": gain[0], "gain_second": gain[1], "gain_lowest": gain[-1],
    "gain_top_detail": [gain[0][0], rnd(L[(gain[0][0], 1950)], 1), rnd(L[(gain[0][0], Y)], 1)],
    "best_any": [[e, rnd(L[(e, Y)], 1)] for e in allc[:3]], "worst_any": [[e, rnd(L[(e, Y)], 1)] for e in allc[-3:]],
    "africa": rnd(L[("Africa", Y)], 1), "africa_1950": rnd(L[("Africa", 1950)], 1), "europe": rnd(L[("Europe", Y)], 1),
}})
