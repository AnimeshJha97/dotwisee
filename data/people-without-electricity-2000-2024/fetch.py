"""People without access to electricity, 2000 to the latest year, World Bank via OWID.

Run: python3 data/people-without-electricity-2000-2024/fetch.py > data/people-without-electricity-2000-2024/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, owid, rnd  # noqa: E402

FIRST = 2000
# World Bank regions. North America is left out of the chart: everyone there has had access throughout.
REGIONS = {
    "Sub-Saharan Africa (WB)": "Sub-Saharan Africa",
    "South Asia (WB)": "South Asia",
    "East Asia and Pacific (WB)": "East Asia & Pacific",
    "Middle East, North Africa, Afghanistan and Pakistan (WB)": "Middle East, N. Africa, Afghanistan & Pakistan",
    "Latin America and Caribbean (WB)": "Latin America & Caribbean",
    "Europe and Central Asia (WB)": "Europe & Central Asia",
}
SHORT = {"Democratic Republic of Congo": "DR Congo"}

data, codes = owid("people-without-electricity-country")
people = data["eg_elc_accs_zs_without_number"]
data, _ = owid("share-of-the-population-with-access-to-electricity")
access = data["eg_elc_accs_zs"]

Y = max(y for (e, y) in people if e == "World")
years = list(range(FIRST, Y + 1))
countries = [e for (e, y) in people if y == Y and is_country(e, codes)]


def name(e):
    return SHORT.get(e, e)


def m(e, y, d=1):
    return rnd(people[(e, y)] / 1e6, d)


most = sorted(countries, key=lambda e: -people[(e, Y)])
least_access = sorted(countries, key=lambda e: access[(e, Y)])
both = [e for e in countries if (e, FIRST) in people]
change = sorted(both, key=lambda e: people[(e, Y)] - people[(e, FIRST)])
world = {y: people[("World", y)] for y in years}
ssa, sas = "Sub-Saharan Africa (WB)", "South Asia (WB)"


def moved(e):
    return [name(e), m(e, FIRST), m(e, Y), rnd(access[(e, FIRST)], 1), rnd(access[(e, Y)], 1)]


emit({
    "year": Y,
    "bar": [[name(e), m(e, Y)] for e in most[:30]],
    "regions": {"x": years, "series": [
        {"name": label, "values": [m(r, y) for y in years]} for r, label in REGIONS.items()]},
    "share": [[name(e), rnd(access[(e, Y)], 1)] for e in least_access[:30]],
    "facts": {
        "world_m": [m("World", y) for y in years],
        "world_access": [rnd(access[("World", FIRST)], 1), rnd(access[("World", Y)], 1)],
        "world_one_in": [rnd(100 / (100 - access[("World", y)]), 1) for y in (FIRST, Y)],
        "world_change_pct": rnd((world[Y] / world[FIRST] - 1) * 100, 1),
        "n_countries": len(countries),
        "top3_share": rnd(sum(people[(e, Y)] for e in most[:3]) / world[Y] * 100, 1),
        "top30_share": rnd(sum(people[(e, Y)] for e in most[:30]) / world[Y] * 100, 1),
        "ssa_share": [rnd(people[(ssa, y)] / world[y] * 100, 1) for y in (FIRST, Y)],
        "ssa_access": [rnd(access[(ssa, y)], 1) for y in (FIRST, Y)],
        "ssa_peak": max(((y, m(ssa, y)) for y in years), key=lambda t: t[1]),
        "sas_access": [rnd(access[(sas, y)], 1) for y in (FIRST, Y)],
        "under_half": [name(e) for e in least_access if access[(e, Y)] < 50],
        "full_access": sum(1 for e in countries if access[(e, Y)] >= 99.95),
        "biggest_falls": [moved(e) for e in change[:8]],
        "biggest_rises": [moved(e) for e in change[::-1][:8]],
        "biggest_access_gains": [moved(e) for e in sorted(both, key=lambda e: access[(e, FIRST)] - access[(e, Y)])[:8]],
        "missing_first": [name(e) for e in most[:30] if (e, FIRST) not in people],
    },
})
