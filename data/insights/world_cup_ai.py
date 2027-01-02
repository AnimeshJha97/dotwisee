"""Our own analysis for the World Cup and AI posts. Writes data/<slug>/insights.json.

Run: python3 data/insights/world_cup_ai.py
"""
import json
from collections import Counter

from common import owid, rnd, save  # noqa: F401  (common also puts data/_lib on the path)
from worldcup import champion, goals, team, tournaments, winner

T = tournaments()
champ = {y: champion(ms) for y, ms in T.items()}
one, played, conceded, scored, by_t = [], Counter(), Counter(), Counter(), Counter()
for y, ms in T.items():
    for m in ms:
        a, b = goals(m["score"])
        A, B = team(m["team1"]), team(m["team2"])
        one.append((y, A, B, a, b, isinstance(m["score"], dict) and bool(m["score"].get("et")), isinstance(m["score"], dict) and bool(m["score"].get("p")), m["round"]))
        for x, f, ag in ((A, a, b), (B, b, a)):
            played[x] += 1; scored[x] += f; conceded[x] += ag; by_t[(x, y)] += f
save("most-world-cup-goals-by-country", {
    "difference": sorted(([x, scored[x] - conceded[x], scored[x], conceded[x], played[x]] for x in played), key=lambda r: -r[1]),
    "best_tournament": sorted(([x, y, n, sum(1 for r in one if r[0] == y and x in r[1:3])] for (x, y), n in by_t.items()), key=lambda r: -r[2])[:12],
    "biggest_wins": sorted(([y, A, B, a, b] for y, A, B, a, b, *_ in one), key=lambda r: -abs(r[3] - r[4]))[:8],
    "never_scored": sorted(x for x in played if not scored[x]), "tournaments": Counter(x for x, _ in by_t).most_common(10),
    "top5_share_pct": rnd(100 * sum(n for _, n in scored.most_common(5)) / sum(scored.values())),
    "per_match": sorted(([x, rnd(scored[x] / played[x], 2)] for x in played if played[x] >= 30), key=lambda r: -r[1])})
tot = {y: [r for r in one if r[0] == y] for y in T}
dist = Counter(min(r[3] + r[4], 7) for r in one)
save("world-cup-goals-per-match-1930-2026", {
    "matches_by_goals_pct": [[str(k) if k < 7 else "7 or more", rnd(100 * dist[k] / len(one), 1)] for k in range(8)], "n": len(one),
    "era": {f"{a}-{b}": rnd(sum(r[3] + r[4] for r in one if a <= r[0] <= b) / sum(1 for r in one if a <= r[0] <= b), 2) for a, b in ((1930, 1958), (1962, 1990), (1994, 2022), (2026, 2026))},
    "goalless_pct": {y: rnd(100 * sum(1 for r in rs if r[3] + r[4] == 0) / len(rs), 1) for y, rs in tot.items()},
    "margin_3_pct": {y: rnd(100 * sum(1 for r in rs if abs(r[3] - r[4]) >= 3) / len(rs), 1) for y, rs in tot.items()},
    "stage_2026": {k: [len(v), rnd(sum(v) / len(v), 2)] for k, v in ((k, [r[3] + r[4] for r in tot[2026] if (("Matchday" in r[7]) or ("Group" in r[7])) == g]) for k, g in (("group", True), ("knockout", False))) if v},
    "rounds_2026": dict(Counter(r[7] for r in tot[2026])), "highest": sorted(([r[3] + r[4], r[0], r[1], r[2], r[3], r[4]] for r in one), key=lambda r: -r[0])[:5],
    "teams": {y: len({x for r in rs for x in r[1:3]}) for y, rs in tot.items()}})
fin = {y: next((r for r in rs if r[7] == "Final"), None) for y, rs in tot.items()}
tour = Counter(x for x, _ in by_t)
save("world-cup-winners-1930-2026", {
    "list": [[y, w, r, f"{fin[y][3]}-{fin[y][4]}" if fin[y] else "final group", ("penalties" if fin[y][6] else "extra time" if fin[y][5] else "") if fin[y] else ""] for y, (w, r) in champ.items()],
    "finals": Counter(x for w, r in champ.values() for x in (w, r)).most_common(), "appearances": tour.most_common(12),
    "titles_per_10": sorted(([w, rnd(10 * n / tour[w], 1), n, tour[w]] for w, n in Counter(w for w, _ in champ.values()).items()), key=lambda r: -r[1]),
    "matches_won": sorted(([x, sum(1 for y, ms in T.items() for m in ms if winner(m) == x and (goals(m["score"])[0] != goals(m["score"])[1])), played[x]] for x in played), key=lambda r: -r[1])[:12],
    "champion_unbeaten": [[y, w, sum(1 for r in tot[y] if w in r[1:3]), sum(1 for r in tot[y] if w in r[1:3] and winner({"team1": r[1], "team2": r[2], "score": [r[3], r[4]]}) not in (w, None))] for y, (w, _) in champ.items()],
    "champion_goals": [[y, w, by_t[(w, y)], sum((r[4] if r[1] == w else r[3]) for r in tot[y] if w in r[1:3])] for y, (w, _) in champ.items()]})

f = owid("artificial-intelligence-training-computation", time_col="day")[0]["training_compute_flop"]
ms = sorted(((d, e, x) for (e, d), x in f.items() if isinstance(x, float)), key=lambda r: r[0])
rec, top = [], 0
for d, e, x in ms:
    if d >= "2010" and x > top:
        top = x; rec.append([d, e, x])
med = lambda v: sorted(v)[len(v) // 2]
yr = range(2012, 2027)
cross = {k: next([d, e] for d, e, x in ms if x >= k_) for k, k_ in (("1e21", 1e21), ("1e22", 1e22), ("1e23", 1e23), ("1e24", 1e24), ("1e25", 1e25), ("1e26", 1e26)) if any(x >= k_ for *_, x in ms)}
save("ai-training-compute-2010-2026", {"records_1e21": [[e, d[:4], rnd(x / 1e21, 3)] for d, e, x in rec], "first_over": cross, "median_1e21": {y: rnd(med([x for d, _, x in ms if d[:4] == str(y)]) / 1e21, 3) for y in yr if any(d[:4] == str(y) for d, *_ in ms)},
                                       "n_by_year": {y: sum(1 for d, *_ in ms if d[:4] == str(y)) for y in yr}, "best_by_year_1e24": {y: max((rnd(x / 1e24, 5), e) for d, e, x in ms if d[:4] == str(y)) for y in yr},
                                       "over_1e25_by_year": {y: sum(1 for d, _, x in ms if d[:4] == str(y) and x >= 1e25) for y in range(2022, 2027)}})
k = json.load(open("data/ai-models-by-country-2026/chart.json"))
ser = {r["name"]: r["values"] for r in k["line"]["series"]}
new = {c: [b - a for a, b in zip([0] + v, v)] for c, v in ser.items()}
from common import owid_population
P = owid_population(2026)
save("ai-models-by-country-2026", {"new_each_year": new, "years": k["line"]["x"], "china_per_100_us": [rnd(100 * c / u) if u else None for c, u in zip(ser["China"], ser["United States"])],
                                   "per_10m_people": sorted(([e, rnd(n / P[e] * 1e7, 1), n] for e, n in k["bar"] if e in P), key=lambda r: -r[1]), "others_total": sum(n for e, n in k["bar"] if e not in ("United States", "China"))})
