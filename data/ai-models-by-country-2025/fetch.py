"""Cumulative number of large-scale AI models by country of the developer, Epoch AI via OWID.

Run: python3 data/ai-models-by-country-2025/fetch.py > data/ai-models-by-country-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("cumulative-number-of-large-scale-ai-systems-by-country")
c = data["cumulative_count"]
Y = latest_year(c, {e for (e, _) in c}, 10)
ents = [e for (e, y) in c if y == Y and is_country(e, codes) and c[(e, Y)] > 0]
ranked = sorted(ents, key=lambda e: -c[(e, Y)])
bar = [[e, rnd(c[(e, Y)])] for e in ranked]
years = sorted({y for (e, y) in c if y <= Y})
line = {"x": years, "series": [{"name": e, "values": [rnd(c[(e, y)]) if (e, y) in c else 0 for y in years]} for e in ranked[:4]]}
total = sum(v for _, v in bar)
emit({"year": Y, "bar": bar, "line": line, "facts": {
    "n_countries": len(bar), "top": bar[0], "second": bar[1], "third": bar[2], "total_by_country": total,
    "top_share": rnd(100 * bar[0][1] / total), "top2_share": rnd(100 * (bar[0][1] + bar[1][1]) / total),
    "world": rnd(c[("World", Y)]) if ("World", Y) in c else None,
    "top_prev": rnd(c[(ranked[0], Y - 1)]), "second_prev": rnd(c[(ranked[1], Y - 1)]),
    "entities_other": sorted({e for (e, y) in c if not is_country(e, codes)}),
}})
