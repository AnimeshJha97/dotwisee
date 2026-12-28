"""Human Development Index by country, latest year, UNDP Human Development Report via OWID.

Run: python3 data/human-development-index-2025/fetch.py > data/human-development-index-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, owid, rnd  # noqa: E402

FIRST = 1990
# UNDP's own developing regions and world value (OWID's continent averages use another method, so they are not mixed in).
REGIONS = {
    "World": "World",
    "Europe and Central Asia (UNDP)": "Europe & Central Asia",
    "Latin America and the Caribbean (UNDP)": "Latin America & Caribbean",
    "East Asia and the Pacific (UNDP)": "East Asia & Pacific",
    "Arab States (UNDP)": "Arab States",
    "South Asia (UNDP)": "South Asia",
    "Sub-Saharan Africa (UNDP)": "Sub-Saharan Africa",
}
SHORT = {"Democratic Republic of Congo": "DR Congo"}

data, codes = owid("human-development-index")
hdi = data["hdi__sex_total"]
Y = max(y for (_, y) in hdi)
years = list(range(FIRST, Y + 1))
countries = sorted(e for (e, y) in hdi if y == Y and is_country(e, codes))


def name(e):
    return SHORT.get(e, e)


def v(e, y):
    return rnd(hdi[(e, y)], 3)


def change(first):
    both = [e for e in countries if (e, first) in hdi]
    rows = [[name(e), v(e, first), v(e, Y), rnd(v(e, Y) - v(e, first), 3)] for e in both]
    rows.sort(key=lambda r: -r[3])
    return {"n": len(rows), "top": rows[:8], "bottom": rows[-8:][::-1], "fell": sum(1 for r in rows if r[3] < 0)}


top = sorted(countries, key=lambda e: -v(e, Y))
low = sorted(countries, key=lambda e: v(e, Y))

emit({
    "year": Y,
    "top": [[name(e), v(e, Y)] for e in top[:30]],
    "bottom": [[name(e), v(e, Y)] for e in low[:30]],
    "regions": {"x": years, "series": [
        {"name": label, "values": [v(r, y) if (r, y) in hdi else None for y in years]}
        for r, label in REGIONS.items()]},
    "facts": {
        "n_countries": len(countries),
        "next_after_top30": [[name(e), v(e, Y)] for e in top[30:33]],
        "next_after_low30": [[name(e), v(e, Y)] for e in low[30:33]],
        "top_over_bottom": rnd(v(top[0], Y) / v(low[0], Y), 2),
        # UNDP's fixed cut-offs: 0.800 very high, 0.700 high, 0.550 medium
        "very_high": sum(1 for e in countries if v(e, Y) >= 0.8),
        "high": sum(1 for e in countries if 0.7 <= v(e, Y) < 0.8),
        "medium": sum(1 for e in countries if 0.55 <= v(e, Y) < 0.7),
        "low": sum(1 for e in countries if v(e, Y) < 0.55),
        "low_countries": [name(e) for e in low if v(e, Y) < 0.55],
        "world_falls": [[y, rnd(v("World", y) - v("World", y - 1), 3)] for y in years[1:] if v("World", y) < v("World", y - 1)],
        "since_1990": change(FIRST),
        "since_2015": change(2015),
        "last_year": change(Y - 1),
    },
})
