"""Warming by country: average temperature anomaly in 2016-2025 minus 1950-1959, countries with 10 million or more people, Copernicus ERA5 via OWID.

Run: python3 data/countries-warmed-most-since-1950/fetch.py > data/countries-warmed-most-since-1950/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("annual-temperature-anomalies")
a = data["temperature_anomaly"]
LAST = max(y for (e, y) in a if e == "World" and y <= 2025)  # last complete year
recent = range(LAST - 9, LAST + 1)
base = range(1950, 1960)
pop = owid_population(2025)


def change(e):
    return sum(a[(e, y)] for y in recent) / 10 - sum(a[(e, y)] for y in base) / 10


ents = [e for e in pop if is_country(e, codes) and pop[e] >= 10e6 and all((e, y) in a for y in list(recent) + list(base))]
ranked = sorted(ents, key=lambda e: -change(e))
bar = [[e, rnd(change(e), 1)] for e in ranked[:30]]
emit({"year": LAST, "bar": bar, "facts": {
    "world": rnd(change("World"), 1), "n_countries": len(ranked), "top": bar[0], "second": bar[1], "third": bar[2],
    "least": [ranked[-1], rnd(change(ranked[-1]), 1)],
    "n_over_world": sum(1 for e in ranked if change(e) > change("World")),
    "n_over_1_5": sum(1 for e in ranked if change(e) >= 1.5),
    "n_europe_top30": None,
}})
