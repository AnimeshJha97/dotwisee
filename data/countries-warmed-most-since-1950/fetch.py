"""Warming by country: average temperature anomaly in the latest ten years minus 1950-1959, countries with 10 million or more people, Copernicus ERA5 via OWID.

The current year is the average of its published months (a full year's anomaly is exactly the average of its 12 months).

Run: python3 data/countries-warmed-most-since-1950/fetch.py > data/countries-warmed-most-since-1950/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("annual-temperature-anomalies")
a = data["temperature_anomaly"]
MONTHS = "january february march april may june july august september october november december".split()
monthly, _ = owid("country-level-monthly-temperature-anomalies")
LAST = max(y for (e, y) in monthly["january"] if e == "World")
have = [m for m in MONTHS if ("World", LAST) in monthly[m]]
if len(have) < 9:  # too few months to stand for a year
    LAST -= 1
    have = MONTHS
for e in {e for (e, _) in a}:
    vals = [monthly[m].get((e, LAST)) for m in have]
    if None not in vals:
        a[(e, LAST)] = sum(vals) / len(vals)
recent = range(LAST - 9, LAST + 1)
base = range(1950, 1960)
pop = owid_population(LAST)


def change(e):
    return sum(a[(e, y)] for y in recent) / 10 - sum(a[(e, y)] for y in base) / 10


ents = [e for e in pop if is_country(e, codes) and pop[e] >= 10e6 and all((e, y) in a for y in list(recent) + list(base))]
ranked = sorted(ents, key=lambda e: -change(e))
bar = [[e, rnd(change(e), 1)] for e in ranked[:30]]
emit({"year": LAST, "months": f"{have[0].title()} to {have[-1].title()}", "period": f"{recent[0]}–{LAST}", "bar": bar, "facts": {
    "world": rnd(change("World"), 1), "n_countries": len(ranked), "top": bar[0], "second": bar[1], "third": bar[2],
    "least": [ranked[-1], rnd(change(ranked[-1]), 1)],
    "n_over_world": sum(1 for e in ranked if change(e) > change("World")),
    "n_over_1_5": sum(1 for e in ranked if change(e) >= 1.5),
    "fourth": bar[3],
}})
