"""How many people live in democracies and autocracies in 2025, V-Dem (Regimes of the World) via OWID.

Run: python3 data/people-living-in-democracies-2025/fetch.py > data/people-living-in-democracies-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("people-living-in-democracies-autocracies")
K = {"Liberal democracy": "population_regime__category_liberal_democracy",
     "Electoral democracy": "population_regime__category_electoral_democracy",
     "Electoral autocracy": "population_regime__category_electoral_autocracy",
     "Closed autocracy": "population_regime__category_closed_autocracy"}
Y = max(y for (e, y) in data[K["Liberal democracy"]] if e == "World")
tot = lambda y: sum(data[k][("World", y)] for k in K.values())
bar = [[n, rnd(data[k][("World", Y)] / 1e9, 2)] for n, k in K.items()]
years = list(range(1950, Y + 1, 5)) + ([Y] if Y % 5 else [])
share = lambda n, y: 100 * data[K[n]][("World", y)] / tot(y)
line = {"x": years, "series": [{"name": n, "values": [rnd(share(n, y), 1) for y in years]} for n in K]}
dem = lambda y: share("Liberal democracy", y) + share("Electoral democracy", y)
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "dem_share": rnd(dem(Y), 1), "dem_share_prev": rnd(dem(Y - 1), 1), "dem_bn": rnd((data[K["Liberal democracy"]][("World", Y)] + data[K["Electoral democracy"]][("World", Y)]) / 1e9, 2),
    "lib_share": rnd(share("Liberal democracy", Y), 1), "lib_share_prev": rnd(share("Liberal democracy", Y - 1), 1),
    "lib_prev_bn": rnd(data[K["Liberal democracy"]][("World", Y - 1)] / 1e9, 2),
    "closed_share": rnd(share("Closed autocracy", Y), 1), "aut_share": rnd(100 - dem(Y), 1),
    "dem_share_1950": rnd(dem(1950), 1), "dem_peak": max(range(1950, Y + 1), key=dem), "dem_peak_share": rnd(max(dem(y) for y in range(1950, Y + 1)), 1),
    "lib_peak": max(range(1950, Y + 1), key=lambda y: share("Liberal democracy", y)), "lib_peak_share": rnd(max(share("Liberal democracy", y) for y in range(1950, Y + 1)), 1),
}})
