"""Life expectancy at birth, 1950 to this year, UN World Population Prospects via OWID: estimates to 2023, then the UN's medium projection.

Run: python3 data/life-expectancy-1950-2023/fetch.py > data/life-expectancy-1950-2023/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

from datetime import date  # noqa: E402

data, codes = owid("life-expectancy-at-birth-including-the-un-projections")
est = data["life_expectancy__sex_all__age_0__variant_estimates"]
proj = data["life_expectancy__sex_all__age_0__variant_medium__projected"]
L = {**proj, **est}
LAST_EST = max(y for (e, y) in est if e == "World")
Y = date.today().year
pop = owid_population(Y)
big = sorted((e for e in pop if is_country(e, codes) and (e, Y) in L and (e, 1950) in L), key=lambda e: -pop[e])[:30]
bar = sorted(([e, rnd(L[(e, Y)], 1)] for e in big), key=lambda r: -r[1])
gain = sorted(([e, rnd(L[(e, Y)] - L[(e, 1950)], 1)] for e in big), key=lambda r: -r[1])
REG = ["World"] + [next(e for (e, y) in est if y == LAST_EST and e.replace(" (UN)", "") == r) for r in
                   ("Africa", "Asia", "Europe", "Latin America and the Caribbean", "Northern America", "Oceania")]
NM = {r: r.replace(" (UN)", "").replace(" and the Caribbean", "") for r in REG}
AFR, EUR = REG[1], REG[3]
years = list(range(1950, Y + 1, 5)) + ([Y] if Y % 5 else [])
line = {"x": years, "series": [{"name": NM.get(r, r), "values": [rnd(L[(r, y)], 1) for y in years]} for r in REG if (r, 1950) in L]}
allc = sorted((e for (e, y) in L if y == Y and is_country(e, codes)), key=lambda e: -L[(e, Y)])
emit({"year": Y, "last_estimate": LAST_EST, "bar": bar, "line": line, "facts": {
    "world": rnd(L[("World", Y)], 1), "world_1950": rnd(L[("World", 1950)], 1), "world_2019": rnd(L[("World", 2019)], 1), "world_2021": rnd(L[("World", 2021)], 1),
    "top": bar[0], "second": bar[1], "lowest": bar[-1], "gain_top": gain[0], "gain_second": gain[1], "gain_lowest": gain[-1],
    "gain_top_detail": [gain[0][0], rnd(L[(gain[0][0], 1950)], 1), rnd(L[(gain[0][0], Y)], 1)],
    "best_any": [[e, rnd(L[(e, Y)], 1)] for e in allc[:3]], "worst_any": [[e, rnd(L[(e, Y)], 1)] for e in allc[-3:]],
    "africa": rnd(L[(AFR, Y)], 1), "africa_1950": rnd(L[(AFR, 1950)], 1), "europe": rnd(L[(EUR, Y)], 1),
}})
