"""Unemployment rate in 1990 and 2026 in the biggest economies with data for both years, IMF World Economic Outlook (LUR).

Run: python3 data/unemployment-1990-vs-2026/fetch.py > data/unemployment-1990-vs-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, imf, imf_countries, imf_largest, imf_name, imf_url, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

u = imf("LUR")
Y, B = 2026, 1990
cand = [c for c in imf_largest(Y, n=80) if c in u and Y in u[c] and B in u[c]][:30]
bar = sorted(([imf_name(c), rnd(u[c][Y] - u[c][B], 1)] for c in cand), key=lambda r: -r[1])
then = sorted(([imf_name(c), rnd(u[c][B], 1)] for c in cand), key=lambda r: -r[1])
now = {imf_name(c): rnd(u[c][Y], 1) for c in cand}
old = {imf_name(c): rnd(u[c][B], 1) for c in cand}
emit({"year": Y, "bar": bar, "then": then, "facts": {
    "n": len(cand), "rose": sum(1 for _, v in bar if v > 0), "fell": sum(1 for _, v in bar if v < 0),
    "up_most": bar[:3], "down_most": bar[-3:], "now": now, "old": old,
    "highest_now": max(now.items(), key=lambda kv: kv[1]), "highest_then": max(old.items(), key=lambda kv: kv[1]),
    "lowest_now": min(now.items(), key=lambda kv: kv[1]),
}})
