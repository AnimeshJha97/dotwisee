"""Training compute of notable AI models, 2010 to today, Epoch AI via OWID.

Run: python3 data/ai-training-compute-2010-2026/fetch.py > data/ai-training-compute-2010-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

import math
data, _ = owid("artificial-intelligence-training-computation", time_col="day")
f = data["training_compute_flop"]
models = [(e, d, v) for (e, d), v in f.items() if isinstance(v, float)]
last = max(d for _, d, _ in models)
Y = int(last[:4])
# Biggest 30 training runs, one entry per model family name (e.g. the two GPT-4 snapshots count once).
seen, top = set(), []
for e, d, v in sorted(models, key=lambda m: -m[2]):
    base = e.split(" (")[0]
    if base not in seen:
        seen.add(base)
        top.append((base, d, v))
top = top[:30]
bar = [[e, rnd(v / 1e24, 1)] for e, d, v in top]  # in 10^24 FLOP
years_of = {e: int(d[:4]) for e, d, v in top}
best = {}
for e, d, v in models:
    y = int(d[:4])
    if y >= 2010 and v > best.get(y, (0, ""))[0]:
        best[y] = (v, e)
years = sorted(best)
running, mx = [], 0
for y in years:
    mx = max(mx, best[y][0])
    running.append(mx)
count = [[str(y), sum(1 for _, d, v in models if int(d[:4]) == y and v >= 1e23)] for y in range(2018, Y + 1)]
g = (running[-1] / running[0]) ** (1 / (years[-1] - years[0]))
emit({"year": Y, "latest_day": last, "bar": bar, "released": years_of, "column": count, "facts": {
    "n_models": len(models), "top": bar[0], "second": bar[1], "third": bar[2],
    "best_2010": [best[2010][1], best[2010][0]], "best_last": [best[Y][1], best[Y][0]],
    "growth_x_per_year": rnd(g, 1), "growth_total_orders": rnd(math.log10(running[-1] / running[0]), 1),
    "top_vs_2010_x": f"{running[-1] / running[0]:.1e}",
    "n_over_1e25": sum(1 for _, _, v in models if v >= 1e25), "n_over_1e23": sum(1 for _, _, v in models if v >= 1e23),
    "gpt3": [[e, d, v] for e, d, v in models if e == "GPT-3 175B (davinci)"], "gpt4": [[e, d, v] for e, d, v in models if e.startswith("GPT-4 (Mar")],
}})
