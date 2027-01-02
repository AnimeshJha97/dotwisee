"""Our own analysis for the working hours post: hours against output per hour, output per worker, change since 2000.

Run: python3 data/hours-worked-per-year-1950-2023/insights.py > data/hours-worked-per-year-1950-2023/insights.json
"""
import os
import sys
from statistics import median

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, owid, rnd  # noqa: E402

w, codes = owid("annual-working-hours-per-worker")
w = w["working_hours_omm"]
p = owid("labor-productivity-per-hour-pennworldtable")[0]["productivity"]
Y, BASE = 2023, 2000
ents = [e for (e, y) in w if y == Y and is_country(e, codes) and (e, Y) in p]
order = sorted(ents, key=lambda e: p[(e, Y)])
t = len(order) // 3
groups = {n: {"n": len(g), "hours": rnd(median(w[(e, Y)] for e in g)), "per_hour": rnd(median(p[(e, Y)] for e in g), 1)}
          for n, g in (("low", order[:t]), ("mid", order[t:-t]), ("high", order[-t:]))}
chg = sorted(([e, rnd(w[(e, Y)] - w[(e, BASE)]), rnd(w[(e, BASE)]), rnd(w[(e, Y)])] for e in ents if (e, BASE) in w), key=lambda r: r[1])
pick = ["Germany", "United States", "Mexico", "South Korea", "Japan", "India", "Colombia", "Sudan", "United Kingdom", "France", "Turkey", "China", "Brazil"]
emit({"n": len(ents), "groups": groups, "n_change": len(chg), "n_down": sum(1 for r in chg if r[1] < 0),
      "median_change": rnd(median(r[1] for r in chg)), "biggest_falls": chg[:10], "biggest_rises": chg[-5:][::-1],
      "examples": [[e, rnd(w[(e, Y)]), rnd(p[(e, Y)], 1), rnd(w[(e, Y)] * p[(e, Y)], -2), rnd(w[(e, Y)] / 52, 1)] for e in pick]})
