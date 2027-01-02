"""Median age by country in 2026 (UN medium projection), countries with at least 1 million people, UN WPP 2024 via OWID.

Run: python3 data/median-age-by-country-2026/fetch.py > data/median-age-by-country-2026/chart.json
"""
import os
import sys
from statistics import median

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, owid, owid_population, rnd  # noqa: E402

Y = 2026
MIN_POP = 1e6
data, codes = owid("median-age")
est = data["median_age__sex_all__age_all__variant_estimates"]
proj = data["median_age__sex_all__age_all__variant_medium__projected"]
m = {**proj, **est}  # estimates where they exist
pop = owid_population(Y)

have = [e for e in pop if is_country(e, codes) and (e, Y) in m]
ok = [e for e in have if pop[e] >= MIN_POP]
old = sorted(ok, key=lambda e: -m[(e, Y)])
young = old[::-1]
place = {e: i + 1 for i, e in enumerate(old)}


def rows(es, f):
    return [[e, rnd(f(e), 1)] for e in es]


def now(e):
    return m[(e, Y)]


def first_year(e, age):
    return min(y for (x, y), v in m.items() if x == e and v >= age)


change = {e: now(e) - m[(e, 2000)] for e in ok}
up = sorted(ok, key=lambda e: -change[e])
years = list(range(1950, Y + 1, 5)) + [Y]
lines = ["Japan", "South Korea", "World", "Niger"]
big = sorted(ok, key=lambda e: -pop[e])[:10]
old50 = sorted(ok, key=lambda e: -m[(e, 2050)])
regions = [e for (e, y) in m if y == Y and e.endswith("(UN)")]

emit({
    "year": Y,
    "oldest": rows(old[:30], now),
    "youngest": rows(young[:20], now),
    "line": {"x": years, "series": [{"name": e, "values": [rnd(m[(e, y)], 1) for y in years]} for e in lines]},
    "facts": {
        "countries": len(ok), "last_estimate_year": max(y for (_, y) in est),
        "world": {y: rnd(m[("World", y)], 1) for y in (1950, 1970, 2000, Y, 2050)},
        "gap_top_bottom": rnd(now(old[0]) - now(young[0]), 1),
        "ratio_top_bottom": rnd(now(old[0]) / now(young[0]), 1),
        "middle_country": rnd(median(now(e) for e in ok), 1),
        "under_20": sum(now(e) < 20 for e in ok), "over_40": sum(now(e) > 40 for e in ok), "over_45": sum(now(e) > 45 for e in ok),
        "under_20_people_m": rnd(sum(pop[e] for e in ok if now(e) < 20) / 1e6),
        "under_20_share_world_pop": rnd(100 * sum(pop[e] for e in ok if now(e) < 20) / pop["World"], 1),
        "regions": rows(regions, now),
        "ten_most_populous": [[e, rnd(now(e), 1), place[e]] for e in big],
        "rise_since_2000": [[e, rnd(m[(e, 2000)], 1), rnd(now(e), 1), rnd(change[e], 1)] for e in up[:10]],
        "younger_than_2000": [[e, rnd(m[(e, 2000)], 1), rnd(now(e), 1), rnd(change[e], 1)] for e in up if change[e] < 0],
        "japan_first_over_40": first_year("Japan", 40), "japan_first_over_50": first_year("Japan", 50),
        "korea_passes_japan": min((y for y in range(Y, 2101) if m[("South Korea", y)] > m[("Japan", y)]), default=None),
        "oldest_2050": rows(old50[:5], lambda e: m[(e, 2050)]),
        "youngest_2050": rows(old50[::-1][:3], lambda e: m[(e, 2050)]),
        "smaller_places_that_would_make_top30": [[e, rnd(now(e), 1), rnd(pop[e])] for e in sorted(have, key=lambda e: -now(e))
                                                 if pop[e] < MIN_POP and now(e) >= now(old[29])],
        "smaller_places_that_would_make_bottom20": [[e, rnd(now(e), 1), rnd(pop[e])] for e in have
                                                    if pop[e] < MIN_POP and now(e) <= now(young[19])],
        "all": rows(old, now),
    },
})
