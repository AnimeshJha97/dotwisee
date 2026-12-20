"""Output (GDP) per hour worked, in international dollars at 2021 prices, Penn World Table via OWID.

Run: python3 data/labor-productivity-per-hour-1950-2023/fetch.py > data/labor-productivity-per-hour-1950-2023/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("labor-productivity-per-hour-pennworldtable")
s = data["productivity"]
cs = [e for e in codes if is_country(e, codes)]
Y = latest_year(s, cs, 100)
pop = owid_population(Y)
big = sorted((e for e in pop if is_country(e, codes) and (e, Y) in s), key=lambda e: -pop[e])[:30]
bar = sorted(([e, rnd(s[(e, Y)], 1)] for e in big), key=lambda r: -r[1])
allc = sorted((e for (e, y) in s if y == Y and is_country(e, codes)), key=lambda e: -s[(e, Y)])
LINE = ["United States", "Germany", "Japan", "South Korea", "Brazil", "Mexico"]
years = list(range(1950, Y + 1, 5)) + ([Y] if Y % 5 else [])
line = {"x": years, "series": [{"name": e, "values": [rnd(s[(e, y)], 1) if (e, y) in s else None for y in years]} for e in LINE]}
chg = {e: [rnd(s[(e, 1950)], 1), rnd(s[(e, Y)], 1)] for e in LINE if (e, 1950) in s}
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "top": bar[0], "second": bar[1], "third": bar[2], "lowest": bar[-1], "second_lowest": bar[-2],
    "top_any": [[e, rnd(s[(e, Y)], 1)] for e in allc[:3]], "bottom_any": [[e, rnd(s[(e, Y)], 1)] for e in allc[-3:]],
    "n_countries": len(allc), "change_1950": chg, "median30": bar[15][1], "top_over_lowest": rnd(bar[0][1] / bar[-1][1], 1),
}})
