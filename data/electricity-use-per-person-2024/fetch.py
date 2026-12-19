"""Electricity demand per person, major economies, from OWID energy-data (Ember / Energy Institute).

Run: python3 data/electricity-use-per-person-2024/fetch.py > data/electricity-use-per-person-2024/chart.json
"""
import csv
import io
import json
import urllib.request

URL = "https://raw.githubusercontent.com/owid/energy-data/master/owid-energy-data.csv"
COL = "electricity_demand_per_capita"  # kWh per person

COUNTRIES = [
    "Argentina", "Australia", "Bangladesh", "Brazil", "Canada", "China", "Egypt", "France", "Germany",
    "India", "Indonesia", "Italy", "Japan", "Kenya", "Mexico", "Nigeria", "Norway", "Pakistan",
    "Philippines", "Russia", "Saudi Arabia", "South Africa", "South Korea", "Spain", "Sweden",
    "Turkey", "United Arab Emirates", "United Kingdom", "United States", "Vietnam",
]
LINE = ["India", "China", "United Kingdom", "United States", "World"]
LINE_YEARS = list(range(2000, 2025, 4)) + [2024]

with urllib.request.urlopen(URL, timeout=120) as r:
    rows = list(csv.DictReader(io.StringIO(r.read().decode("utf-8"))))

vals = {}
for row in rows:
    v = row.get(COL, "")
    if v:
        vals[(row["country"], int(row["year"]))] = float(v)

# Latest year with data for every country in the list.
years = sorted({y for (_, y) in vals})
year = max(y for y in years if all((c, y) in vals for c in COUNTRIES))

bar = sorted(([c, round(vals[(c, year)])] for c in COUNTRIES), key=lambda x: -x[1])
line_years = sorted(set(y for y in LINE_YEARS if y <= year) | {year})
series = [{"name": n, "values": [round(vals[(n, y)]) if (n, y) in vals else None for y in line_years]} for n in LINE]

world = round(vals[("World", year)])
india = round(vals[("India", year)])
rank = [c for c, _ in bar].index("India") + 1
india_2000 = vals[("India", 2000)] if ("India", 2000) in vals else None
china_passed_uk = next(
    (y for y in years if ("China", y) in vals and ("United Kingdom", y) in vals
     and vals[("China", y)] > vals[("United Kingdom", y)]), None)
out = {
    "year": year,
    "bar": bar,
    "line": {"x": line_years, "series": series},
    "facts": {
        "world": world,
        "india": india,
        "india_rank": rank,
        "n": len(bar),
        "india_share_of_world_pct": round(100 * vals[("India", year)] / vals[("World", year)]),
        "us_over_india": round(vals[("United States", year)] / vals[("India", year)], 1),
        "india_growth_since_2000_pct": round(100 * (vals[("India", year)] / india_2000 - 1)) if india_2000 else None,
        "china_passed_uk_year": china_passed_uk,
        "china_over_world": round(vals[("China", year)] / vals[("World", year)], 2),
    },
}
print(json.dumps(out, indent=1))
