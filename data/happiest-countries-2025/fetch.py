"""Average life evaluation (Cantril ladder, 0-10), World Happiness Report via OWID.

Run: python3 data/happiest-countries-2025/fetch.py > data/happiest-countries-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("happiness-cantril-ladder")
h = data["cantril_ladder_score"]
Y = max(y for (_, y) in h)
ents = [e for (e, y) in h if y == Y and is_country(e, codes)]
ranked = sorted(ents, key=lambda e: -h[(e, Y)])
bar = [[e, rnd(h[(e, Y)], 2)] for e in ranked[:30]]
bottom = [[e, rnd(h[(e, Y)], 2)] for e in ranked[-10:]]
emit({"year": Y, "bar": bar, "bottom": bottom, "facts": {
    "n_countries": len(ranked), "top": bar[0], "second": bar[1], "third": bar[2], "number30": bar[-1],
    "lowest": bottom[-1], "n_nordic_top10": sum(1 for e in ranked[:10] if e in ("Finland", "Denmark", "Iceland", "Sweden", "Norway")),
    "top_streak_prev": [ranked_prev for ranked_prev in [max((e for (e, y) in h if y == Y - 1 and is_country(e, codes)), key=lambda e: h[(e, Y - 1)])]],
    "usa_rank": ranked.index("United States") + 1 if "United States" in ranked else None,
    "median": rnd(h[(ranked[len(ranked) // 2], Y)], 2),
}})
