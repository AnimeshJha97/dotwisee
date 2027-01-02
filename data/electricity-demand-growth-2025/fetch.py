"""Electricity demand growth: the latest 12 months against the 12 months before, 30 biggest users, Ember monthly data via OWID.

Run: python3 data/electricity-demand-growth-2025/fetch.py > data/electricity-demand-growth-2025/chart.json
"""
import csv
import io
import os
import sys
from datetime import date

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, rnd  # noqa: E402
from ember import label, latest, monthly, total  # noqa: E402

d, codes = monthly("demand")
Y = date.today().year
end = {e: latest(d, e) for e in codes}
ok = [e for e in codes if end[e] and end[e][:4] == str(Y) and total(d, e, end[e]) and total(d, e, end[e], 1)]
now = {e: total(d, e, end[e]) for e in ok}
old = {e: total(d, e, end[e], 1) for e in ok}
gr = {e: 100 * (now[e] / old[e] - 1) for e in ok}
big = sorted((e for e in ok if is_country(e, codes)), key=lambda e: -now[e])[:30]
bar = sorted(([e, rnd(gr[e], 1)] for e in big), key=lambda r: -r[1])

# Yearly totals (full years only) for the second chart.
rows = csv.DictReader(io.StringIO(fetch("https://raw.githubusercontent.com/owid/energy-data/master/owid-energy-data.csv")))
w = {int(r["year"]): float(r["electricity_demand"]) for r in rows if r["country"] == "World" and r["electricity_demand"]}
F = max(w)
W, EU = "World", "EU (Ember)"
ends = sorted({end[e] for e in big})
emit({"year": Y, "world_to": label(end[W]), "ends": [label(ends[0]), label(ends[-1])], "bar": bar,
      "column": [[str(y), rnd(w[y] - w[y - 1])] for y in range(F - 10, F + 1)],
      "facts": {"world": rnd(now[W]), "world_growth": rnd(gr[W], 1), "world_add": rnd(now[W] - old[W]),
                "full_year": F, "full_year_growth": rnd(100 * (w[F] / w[F - 1] - 1), 1), "full_year_add": rnd(w[F] - w[F - 1]),
                "n_fall": sum(1 for _, v in bar if v < 0), "eu_growth": rnd(gr[EU], 1), "eu_to": label(end[EU]),
                "adds": sorted(([e, rnd(now[e] - old[e]), label(end[e])] for e in big), key=lambda r: -r[1])[:4],
                "end": {e: label(end[e]) for e in big}}})
