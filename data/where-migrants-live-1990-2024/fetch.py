"""Where the world's international migrants live: people living outside their country of birth, by country of
residence, 1990-2024. UN DESA International Migrant Stock 2024, via Our World in Data.

Run: python3 data/where-migrants-live-1990-2024/fetch.py > data/where-migrants-live-1990-2024/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, owid, rnd  # noqa: E402

stock, codes = owid("migrant-stock-total")
s = stock["immigrants_all"]
share_d, _ = owid("migrant-stock-share")
sh = share_d["immigrant_share_of_dest_population_all"]

Y = max(y for (e, y) in s if e == "World")
countries = [e for (e, y) in s if y == Y and is_country(e, codes)]
ranked = sorted(countries, key=lambda e: -s[(e, Y)])
top = ranked[:25]
bar = [[e, rnd(s[(e, Y)] / 1e6, 1)] for e in top]
share_bar = sorted(([e, rnd(sh[(e, Y)], 1)] for e in top if (e, Y) in sh), key=lambda r: -r[1])

years = sorted(y for (e, y) in s if e == "World")
line = {"x": years, "series": [{"name": "World", "values": [rnd(s[("World", y)] / 1e6, 1) for y in years]}]}
share_line = {"x": years, "series": [{"name": "World", "values": [rnd(sh[("World", y)], 2) for y in years]}]}

world = s[("World", Y)]
first = years[0]
top10 = sum(s[(e, Y)] for e in ranked[:10])
share_any = sorted((e for e in countries if (e, Y) in sh), key=lambda e: -sh[(e, Y)])
growth = sorted(((e, s[(e, Y)] - s[(e, first)]) for e in countries if (e, first) in s), key=lambda r: -r[1])
emit({"year": Y, "first": first, "bar": bar, "share_bar": share_bar, "line": line, "share_line": share_line, "facts": {
    "world_m": rnd(world / 1e6, 1), "world_first_m": rnd(s[("World", first)] / 1e6, 1),
    "world_growth_x": rnd(world / s[("World", first)], 2),
    "world_share": rnd(sh[("World", Y)], 1), "world_share_first": rnd(sh[("World", first)], 1),
    "top": bar[:3], "top_share_of_world": rnd(s[(ranked[0], Y)] / world * 100, 1),
    "top10_share_of_world": rnd(top10 / world * 100, 1), "n_countries": len(countries),
    "highest_share_any": [[e, rnd(sh[(e, Y)], 1)] for e in share_any[:3]],
    "biggest_gain_m": [[e, rnd(g / 1e6, 1)] for e, g in growth[:3]],
}})
