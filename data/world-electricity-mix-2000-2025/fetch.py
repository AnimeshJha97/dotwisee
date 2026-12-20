"""The world's electricity generation by source, 2000 to 2025, Ember / Energy Institute via OWID energy-data.

Run: python3 data/world-electricity-mix-2000-2025/fetch.py > data/world-electricity-mix-2000-2025/chart.json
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

SRC = [("coal", "Coal"), ("gas", "Gas"), ("hydro", "Hydro"), ("nuclear", "Nuclear"), ("wind", "Wind"), ("solar", "Solar"), ("oil", "Oil"),
       ("other_renewables", "Bioenergy and other")]
Y = max(y for (k, e, y) in val if k == "solar_share_elec" and e == "World")
bar = sorted(([n, rnd(val[(k + "_share_elec", "World", Y)], 1)] for k, n in SRC), key=lambda r: -r[1])
years = list(range(2000, Y + 1))
line = {"x": years, "series": [{"name": n, "values": [rnd(val[(k + "_share_elec", "World", y)], 1) for y in years]}
                               for k, n in SRC if k in ("coal", "gas", "nuclear", "hydro") ] +
        [{"name": "Wind and solar", "values": [rnd(val[("wind_share_elec", "World", y)] + val[("solar_share_elec", "World", y)], 1) for y in years]}]}
ws = {y: val[("wind_share_elec", "World", y)] + val[("solar_share_elec", "World", y)] for y in years}
twh = {k: rnd(val[(k + "_electricity", "World", Y)]) for k, _ in SRC if (k + "_electricity", "World", Y) in val}
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "coal_now": rnd(val[("coal_share_elec", "World", Y)], 1), "coal_2000": rnd(val[("coal_share_elec", "World", 2000)], 1),
    "coal_peak": max(([y, rnd(val[("coal_share_elec", "World", y)], 1)] for y in years), key=lambda r: r[1]),
    "ws_now": rnd(ws[Y], 1), "ws_2015": rnd(ws[2015], 1), "ws_2000": rnd(ws[2000], 1),
    "low_carbon_now": rnd(val[("low_carbon_share_elec", "World", Y)], 1), "fossil_now": rnd(val[("fossil_share_elec", "World", Y)], 1),
    "fossil_2000": rnd(val[("fossil_share_elec", "World", 2000)], 1), "nuclear_2000": rnd(val[("nuclear_share_elec", "World", 2000)], 1),
    "nuclear_now": rnd(val[("nuclear_share_elec", "World", Y)], 1),
    "gen_now_twh": rnd(val[("electricity_generation", "World", Y)]), "gen_2000_twh": rnd(val[("electricity_generation", "World", 2000)]),
    "twh": twh, "solar_twh_growth_pct": rnd(100 * (val[("solar_electricity", "World", Y)] / val[("solar_electricity", "World", Y - 1)] - 1)),
    "coal_twh_change_pct": rnd(100 * (val[("coal_electricity", "World", Y)] / val[("coal_electricity", "World", Y - 1)] - 1), 1),
}})
