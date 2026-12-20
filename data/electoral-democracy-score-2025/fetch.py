"""Electoral democracy index by country in 2025, V-Dem via OWID.

Run: python3 data/electoral-democracy-score-2025/fetch.py > data/electoral-democracy-score-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, imf, imf_countries, imf_largest, imf_name, imf_url, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("electoral-democracy-index")
s = data["electdem_vdem__estimate_best"]
Y = max(y for (e, y) in s)
pop = owid_population(Y)
big = sorted((e for e in pop if is_country(e, codes) and (e, Y) in s), key=lambda e: -pop[e])[:30]
bar = sorted(([e, rnd(s[(e, Y)], 2)] for e in big), key=lambda r: -r[1])
allc = sorted((e for (e, y) in s if y == Y and is_country(e, codes)), key=lambda e: -s[(e, Y)])
chg = sorted(([e, rnd(s[(e, Y)] - s[(e, Y - 10)], 2)] for e in big if (e, Y - 10) in s), key=lambda r: r[1])
wavg = sum(s[(e, Y)] * pop[e] for e in allc if e in pop) / sum(pop[e] for e in allc if e in pop)
avg = sum(s[(e, Y)] for e in allc) / len(allc)
emit({"year": Y, "bar": bar, "facts": {
    "top": bar[0], "second": bar[1], "third": bar[2], "lowest": bar[-1], "second_lowest": bar[-2],
    "top_any": [[e, rnd(s[(e, Y)], 2)] for e in allc[:5]], "bottom_any": [[e, rnd(s[(e, Y)], 2)] for e in allc[-3:]],
    "n_countries": len(allc), "avg": rnd(avg, 2), "pop_avg": rnd(wavg, 2), "fell_most_10y": chg[:3], "rose_most_10y": chg[-3:],
    "n_over_half": sum(1 for _, v in bar if v >= 0.5), "usa_10y_ago": rnd(s[("United States", Y - 10)], 2), "usa": rnd(s[("United States", Y)], 2),
}})
