"""Goals per match at every men's World Cup, 1930 to 2026, computed from openfootball/worldcup.json (CC0).

Run: python3 data/world-cup-goals-per-match-1930-2026/fetch.py > data/world-cup-goals-per-match-1930-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, rnd  # noqa: E402
from worldcup import goal_stats, tournaments  # noqa: E402

t = tournaments()
per, tot, by_team = goal_stats(t)
Y = max(per)
ranked = sorted(per, key=lambda y: -per[y])
col = [[str(y), rnd(per[y], 2)] for y in sorted(per) if y >= 1974]
line = {"x": sorted(per), "series": [{"name": "Goals per match", "values": [rnd(per[y], 2) for y in sorted(per)]}]}
teams = sorted(([c, n] for c, n in by_team.items()), key=lambda r: (-r[1], r[0]))[:30]
emit({"year": Y, "bar": col, "teams": teams, "line": line, "facts": {
    "latest": [Y, rnd(per[Y], 2)] + tot[Y], "rank_latest": ranked.index(Y) + 1, "n_tournaments": len(per),
    "highest": [ranked[0], rnd(per[ranked[0]], 2)], "lowest": [ranked[-1], rnd(per[ranked[-1]], 2)],
    "prev": [2022, rnd(per[2022], 2)] + tot[2022], "all_time": rnd(sum(v[1] for v in tot.values()) / sum(v[0] for v in tot.values()), 2),
    "total_goals_all_time": sum(v[1] for v in tot.values()), "most_goals_total": max(tot.items(), key=lambda kv: kv[1][1]),
    "top_team": teams[0], "second_team": teams[1], "third_team": teams[2],
}})
