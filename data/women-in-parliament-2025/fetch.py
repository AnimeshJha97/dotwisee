"""Women's share of seats in parliament by country, latest year, V-Dem via OWID.

Run: python3 data/women-in-parliament-2025/fetch.py > data/women-in-parliament-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, owid, rnd  # noqa: E402

FIRST = 1990
REGIONS = ["World", "Europe", "North America", "South America", "Africa", "Asia", "Oceania"]
SHORT = {"Democratic Republic of Congo": "DR Congo"}

data, codes = owid("share-of-women-in-parliament")
s = data["wom_parl_vdem__estimate_best"]
Y = max(y for (_, y) in s)
countries = sorted(e for (e, y) in s if y == Y and is_country(e, codes))


def name(e):
    return SHORT.get(e, e)


def v(e, y):
    return rnd(s[(e, y)], 1)


top = sorted(countries, key=lambda e: -v(e, Y))
low = sorted(countries, key=lambda e: v(e, Y))
years = list(range(FIRST, Y + 1))


def change(first):
    both = [e for e in countries if (e, first) in s]
    rows = [[name(e), v(e, first), v(e, Y), rnd(s[(e, Y)] - s[(e, first)], 1)] for e in both]
    rows.sort(key=lambda r: -r[3])
    return {"n": len(rows), "top": rows[:8], "bottom": rows[-8:][::-1], "fell": sum(1 for r in rows if r[3] < 0)}


emit({
    "year": Y,
    "top": [[name(e), v(e, Y)] for e in top[:30]],
    "bottom": [[name(e), v(e, Y)] for e in low[:20]],
    "regions": {"x": years, "series": [
        {"name": r, "values": [v(r, y) if (r, y) in s else None for y in years]} for r in REGIONS]},
    "facts": {
        "n_countries": len(countries),
        "next_after_top30": [[name(e), v(e, Y)] for e in top[30:34]],
        "next_after_low20": [[name(e), v(e, Y)] for e in low[20:23]],
        "half_or_more": [name(e) for e in top if s[(e, Y)] >= 50],
        "n_40_plus": sum(1 for e in countries if s[(e, Y)] >= 40),
        "n_under_10": sum(1 for e in countries if s[(e, Y)] < 10),
        "zero": [name(e) for e in low if s[(e, Y)] == 0],
        "since_2000": change(2000),
        "since_2015": change(2015),
        "last_year": change(Y - 1),
    },
})
