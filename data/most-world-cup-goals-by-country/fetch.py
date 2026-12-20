"""Goals scored at men's World Cups by country, 1930 to 2026, computed from openfootball/worldcup.json (CC0).

Run: python3 data/most-world-cup-goals-by-country/fetch.py > data/most-world-cup-goals-by-country/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, rnd  # noqa: E402
from worldcup import goal_stats, goals, team, tournaments  # noqa: E402

t = tournaments()
per, tot, by_team = goal_stats(t)
played = {}
for ms in t.values():
    for m in ms:
        for x in (team(m["team1"]), team(m["team2"])):
            played[x] = played.get(x, 0) + 1
teams = sorted(([c, n] for c, n in by_team.items()), key=lambda r: (-r[1], r[0]))
top = teams[:30]
# Goals per game for teams with at least 30 World Cup matches.
rate = sorted(([c, rnd(by_team[c] / played[c], 2)] for c in played if played[c] >= 30), key=lambda r: -r[1])
Y = max(per)
in_y = {}
for m in t[Y]:
    a, b = goals(m["score"])
    for x, n in ((team(m["team1"]), a), (team(m["team2"]), b)):
        in_y[x] = in_y.get(x, 0) + n
top_y = sorted(in_y.items(), key=lambda kv: -kv[1])[:3]
emit({"year": Y, "bar": top, "rate": rate, "facts": {
    "top": top[0], "second": top[1], "third": top[2], "n_teams_scored": sum(1 for _, n in teams if n > 0),
    "n_teams": len(teams), "total": sum(n for _, n in teams), "top_matches": played[top[0][0]], "second_matches": played[top[1][0]],
    "best_rate": rate[0], "top_in_latest": top_y, "teams_100_plus": sum(1 for _, n in teams if n >= 100),
}})
