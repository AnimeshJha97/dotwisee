"""Every men's FIFA World Cup match since 1930 from openfootball/worldcup.json (public domain, CC0)."""
import json

from dotdata import fetch

YEARS = [1930, 1934, 1938] + list(range(1950, 2027, 4))
RAW = "https://raw.githubusercontent.com/openfootball/worldcup.json/master/{}/worldcup.json"
# FIFA credits West Germany's titles and results to Germany.
SAME = {"West Germany": "Germany", "USA": "United States"}


def team(name):
    return SAME.get(name, name)


def goals(score):
    """Goals scored in play (90 minutes plus extra time), not counting penalty shoot-outs."""
    if isinstance(score, list):
        return score
    s = score.get("et") or score.get("ft")
    return s


def winner(m):
    s = m["score"]
    a, b = goals(s)
    if a == b and isinstance(s, dict) and s.get("p"):
        a, b = s["p"]
    if a == b:
        return None
    return team(m["team1"] if a > b else m["team2"])


def tournaments():
    out = {}
    for y in YEARS:
        d = json.loads(fetch(RAW.format(y)))
        out[y] = [m for m in d["matches"] if m.get("score")]
    return out


def champion(matches):
    finals = [m for m in matches if m["round"] == "Final"]
    if finals:
        return winner(finals[0]), team(finals[0]["team1"] if winner(finals[0]) == team(finals[0]["team2"]) else finals[0]["team2"])
    # 1950 had no final: the title went to the top team of the final round group (2 points a win, 1 a draw).
    pts = {}
    for m in matches:
        if m["round"] != "Final Round":
            continue
        a, b = goals(m["score"])
        for t, p in ((team(m["team1"]), 2 if a > b else 1 if a == b else 0), (team(m["team2"]), 2 if b > a else 1 if a == b else 0)):
            pts[t] = pts.get(t, 0) + p
    order = sorted(pts, key=lambda t: -pts[t])
    return order[0], order[1]


def goal_stats(t):
    """Goals per match by tournament, and goals by team across all tournaments."""
    per, tot, by_team = {}, {}, {}
    for y, ms in t.items():
        g = 0
        for m in ms:
            a, b = goals(m["score"])
            g += a + b
            for x, n in ((team(m["team1"]), a), (team(m["team2"]), b)):
                by_team[x] = by_team.get(x, 0) + n
        per[y] = g / len(ms)
        tot[y] = [len(ms), g]
    return per, tot, by_team
