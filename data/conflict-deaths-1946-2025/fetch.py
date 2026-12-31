"""Deaths in armed conflicts, 1946 to 2026 (2026: January to September), Uppsala Conflict Data Program via OWID.

Two OWID charts: "by country" has every year since 1989 plus preliminary figures for the first three quarters of 2026;
"by type" splits complete years by kind of conflict and goes back to 1946.

Run: python3 data/conflict-deaths-1946-2025/fetch.py > data/conflict-deaths-1946-2025/chart.json
"""
import json
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, owid, owid_url, rnd  # noqa: E402

by_type, _ = owid("deaths-in-armed-conflicts-by-type")
place, codes = owid("deaths-in-armed-conflicts-by-country")
allc = place["number_deaths_ongoing_conflicts__conflict_type_all"]
W = "World"
Y = max(y for (e, y) in allc if e == W)
note = json.loads(fetch(owid_url("deaths-in-armed-conflicts-by-country") + ".metadata.json"))["chart"]["subtitle"]
if f"{Y} is incomplete" in note and "first three quarters" not in note:
    raise SystemExit(f"the months covered by {Y} changed, update the labels: {note}")
partial = f"{Y} is incomplete" in note
F = Y - 1 if partial else Y  # last full year

TYPES = {"interstate": "Between states", "intrastate": "Civil wars", "non_state_conflict": "Between non-state groups",
         "one_sided_violence": "One-sided violence"}
col = {k: next(c for c in by_type if c.endswith("conflict_type_" + k)) for k in [*TYPES, "extrasystemic"]}
hist = {y: sum(by_type[c].get((W, y), 0) for c in col.values()) for y in range(1946, F + 1)}
if rnd(hist[F]) != rnd(allc[(W, F)]):
    raise SystemExit("the two charts disagree on the last full year")

ents = [e for (e, y) in allc if y == Y and is_country(e, codes)]


def top(y):
    return sorted(([e, rnd(allc.get((e, y), 0))] for e in ents), key=lambda r: -r[1])


now, prev = top(Y), top(F)
rank = sorted(hist, key=lambda y: -hist[y])
emit({"year": Y, "full_year": F, "months": "January to September" if partial else "full year",
      "bar": now[:15],
      "column": [[str(y), rnd(hist[y])] for y in range(F - 13, F + 1)] + ([[f"{Y} (Jan–Sep)", rnd(allc[(W, Y)])]] if partial else []),
      "line": {"x": list(range(1989, F + 1)), "series": [{"name": n, "values": [rnd(by_type[col[k]].get((W, y), 0)) for y in range(1989, F + 1)]} for k, n in TYPES.items()]},
      "facts": {"world_now": rnd(allc[(W, Y)]), "world_full": rnd(hist[F]), "world_before": rnd(hist[F - 1]),
                "full_rank": rank.index(F) + 1, "deadliest": [[y, rnd(hist[y])] for y in rank[:4]],
                "top_prev": prev[:6], "top1_share_pct": rnd(100 * now[0][1] / allc[(W, Y)]),
                "top3_share_pct": rnd(100 * sum(v for _, v in now[:3]) / allc[(W, Y)]),
                "n_1000": sum(1 for _, v in now if v >= 1000), "n_any": sum(1 for _, v in now if v > 0),
                "avg_2000s": rnd(sum(hist[y] for y in range(2000, 2010)) / 10)}})
