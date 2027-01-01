"""How expensive each country is in 2026: its price level compared with the United States (= 100), from the IMF World
Economic Outlook. Price level = GDP in US dollars / GDP in international (PPP) dollars x 100. Countries with at least
250,000 people.

Run: python3 data/most-expensive-countries-2026/fetch.py > data/most-expensive-countries-2026/chart.json
"""
import os
import sys
from concurrent.futures import ThreadPoolExecutor
from statistics import median

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, imf, imf_countries, imf_name, rnd  # noqa: E402

Y = 2026          # the year now ending; IMF figures for later years are forecasts
SINCE = 2021      # start of the five-year comparison
MIN_POP_M = 0.25
AMERICAS = ("ARG BHS BLZ BOL BRA BRB CAN CHL COL CRI DOM ECU GTM GUY HND HTI JAM MEX NIC PAN PER PRY SLV SUR TTO URY USA VEN").split()

with ThreadPoolExecutor(6) as pool:
    jobs = [pool.submit(imf, i) for i in ("NGDPD", "PPPGDP", "LP", "PPPPC", "PCPIPCH")]
    members = pool.submit(imf_countries).result()
    usd, ppp, pop, income, inflation = (j.result() for j in jobs)


def level(c, y):
    a, b = usd.get(c, {}).get(y), ppp.get(c, {}).get(y)
    return 100 * a / b if a and b else None


def table(codes, value, d=1):
    return [[imf_name(c), rnd(value(c), d)] for c in codes]


people = {c: pop[c][Y] for c in members if Y in pop.get(c, {})}
have = [c for c in people if level(c, Y)]
ok = [c for c in have if people[c] >= MIN_POP_M]
rank = sorted(ok, key=lambda c: -level(c, Y))
cheap = rank[::-1]
change = {c: 100 * (level(c, Y) / level(c, SINCE) - 1) for c in ok if level(c, SINCE)}
up = sorted(change, key=lambda c: -change[c])
years = list(range(1990, Y + 1))
lines = ["CHE", "GBR", "JPN", "CHN"]
rich = [c for c in sorted(ok, key=lambda c: -income[c].get(Y, 0)) if income[c].get(Y, 0) >= 60000]
rank27 = sorted((c for c in ok if level(c, Y + 1)), key=lambda c: -level(c, Y + 1))
peak = max(years, key=lambda y: level("JPN", y))

emit({
    "year": Y,
    "expensive": table(rank[:30], lambda c: level(c, Y)),
    "cheapest": table(cheap[:20], lambda c: level(c, Y)),
    "line": {"x": years, "series": [{"name": imf_name(c), "values": [rnd(level(c, y), 1) for y in years]} for c in lines]},
    "rises_since_2021_pct": table(up[:15], lambda c: change[c]),
    "falls_since_2021_pct": table(up[::-1][:15], lambda c: change[c]),
    "facts": {
        "countries": len(ok), "median": rnd(median(level(c, Y) for c in ok), 1),
        "top_over_bottom": rnd(level(rank[0], Y) / level(rank[-1], Y), 1),
        "above_us": [imf_name(c) for c in rank if level(c, Y) > 100],
        "under_half": sum(level(c, Y) < 50 for c in ok), "under_quarter": [imf_name(c) for c in cheap if level(c, Y) < 25],
        "dearer_than_2021": sum(v > 0 for v in change.values()), "compared_with_2021": len(change),
        "japan_peak": [peak, rnd(level("JPN", peak), 1)], "japan_rank": rank.index("JPN") + 1,
        "japan_last_above_us": max(y for y in years if level("JPN", y) > 100),
        "us_basket_100_costs": {imf_name(c): rnd(level(c, Y)) for c in (rank[0], rank[-1], "JPN", "CHN", "DEU", "GBR", "TWN", "MEX")},
        "dollar_goes_x_times_further": {imf_name(c): rnd(100 / level(c, Y), 1) for c in cheap[:5]},
        "rich_income_60k_plus": [[imf_name(c), rnd(income[c][Y]), rnd(level(c, Y), 1)] for c in rich],
        "top5_forecast_next_year": table(rank27[:5], lambda c: level(c, Y + 1)),
        "level_2021_and_2026": {imf_name(c): [rnd(level(c, SINCE), 1), rnd(level(c, Y), 1)] for c in up[:8] + up[::-1][:8]},
        "haiti_inflation": {y: inflation["HTI"][y] for y in range(SINCE, Y + 1)},
        "nigeria_inflation": {y: inflation["NGA"][y] for y in range(SINCE, Y + 1)},
        "haiti_income_rank_from_bottom_americas": sorted((c for c in AMERICAS if Y in income.get(c, {})), key=lambda c: income[c][Y]).index("HTI") + 1,
        "iran_inflation": {y: inflation["IRN"][y] for y in range(SINCE, Y + 1)},
        "smaller_places_above_us": {c: rnd(level(c, Y), 1) for c in have if people[c] < MIN_POP_M and level(c, Y) > 100},
        "no_2026_figure": [c for c in ("AFG", "ERI", "LBN", "SEN", "SYR", "CUB", "PRK") if c not in have],
        "all": table(rank, lambda c: level(c, Y)),
    },
})
