"""Solar power's share of electricity generation in 2025 in the 30 countries that generate the most electricity, Ember / Energy Institute via OWID energy-data.

Run: python3 data/solar-share-of-electricity-2025/fetch.py > data/solar-share-of-electricity-2025/chart.json
"""
import csv
import io
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, rnd  # noqa: E402

URL = "https://raw.githubusercontent.com/owid/energy-data/master/owid-energy-data.csv"
rows = list(csv.DictReader(io.StringIO(fetch(URL))))
val = {}
iso = {}
for r in rows:
    iso[r["country"]] = r["iso_code"]
    for k, v in r.items():
        if v and k not in ("country", "year", "iso_code"):
            val[(k, r["country"], int(r["year"]))] = float(v)


def is_country(e):
    return len(iso.get(e, "")) == 3 and not iso[e].startswith("OWID")

COL = "solar_share_elec"
Y = max(y for (k, e, y) in val if k == COL and e == "World")
big = sorted((e for (k, e, y) in val if k == "electricity_generation" and y == Y and is_country(e) and (COL, e, Y) in val),
             key=lambda e: -val[("electricity_generation", e, Y)])[:30]
bar = sorted(([e, rnd(val[(COL, e, Y)], 1)] for e in big), key=lambda r: -r[1])
allc = sorted((e for (k, e, y) in val if k == COL and y == Y and is_country(e)), key=lambda e: -val[(COL, e, Y)])
years = list(range(2000, Y + 1))
line = {"x": years, "series": [{"name": "World", "values": [rnd(val[(COL, "World", y)], 1) for y in years]}]}
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "world": rnd(val[(COL, "World", Y)], 1), "world_prev": rnd(val[(COL, "World", Y - 1)], 1),
    "world_2015": rnd(val[(COL, "World", 2015)], 1), "world_2000": rnd(val[(COL, "World", 2000)], 1),
    "top": bar[0], "second": bar[1], "third": bar[2], "lowest": bar[-1],
    "n_over_world": sum(1 for _, v in bar if v > val[(COL, "World", Y)]),
    "n_zero": sum(1 for _, v in bar if v == 0), "n_with_2025_data": len(allc),
    "top_any": [[e, rnd(val[(COL, e, Y)], 1)] for e in allc[:5]],
    "china": rnd(val[(COL, "China", Y)], 1), "usa": rnd(val[(COL, "United States", Y)], 1),
    "eu": rnd(val[(COL, "European Union (27)", Y)], 1) if (COL, "European Union (27)", Y) in val else None,
}})
