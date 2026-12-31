"""The world's electricity by source: the latest 12 months (Ember monthly data) and full years since 2000 (yearly data), via OWID.

Run: python3 data/world-electricity-mix-2000-2025/fetch.py > data/world-electricity-mix-2000-2025/chart.json
"""
import csv
import io
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, rnd  # noqa: E402
from ember import generation, label, latest, total  # noqa: E402

W = "World"
g, _ = generation()
end = latest(g["total"], W)
now = {s: total(g[s], W, end) for s in g}
old = {s: total(g[s], W, end, 1) for s in g}
NAMES = {"coal": "Coal", "gas": "Gas", "hydro": "Hydro", "nuclear": "Nuclear", "wind": "Wind", "solar": "Solar", "oil": "Oil and other fossil"}
share = lambda d, *s: 100 * sum(d[x] for x in s) / d["total"]
bar = [[n, rnd(share(now, s), 1)] for s, n in NAMES.items()] + [["Bioenergy and other", rnd(share(now, "bioenergy", "other_renewables"), 1)]]
bar.sort(key=lambda r: -r[1])

rows = csv.DictReader(io.StringIO(fetch("https://raw.githubusercontent.com/owid/energy-data/master/owid-energy-data.csv")))
y = {int(r["year"]): r for r in rows if r["country"] == W and r["solar_share_elec"] and int(r["year"]) >= 2000}
yrs = sorted(y)
v = lambda s: [rnd(float(y[k][s + "_share_elec"]), 1) for k in yrs]
ws = [rnd(float(y[k]["wind_share_elec"]) + float(y[k]["solar_share_elec"]), 1) for k in yrs]
chg = lambda s: rnd(100 * (now[s] / old[s] - 1), 1)
FOSSIL = ("coal", "gas", "oil")
emit({"year": int(end[:4]), "world_to": label(end), "bar": bar,
      "line": {"x": yrs, "series": [{"name": NAMES[s], "values": v(s)} for s in ("coal", "gas", "hydro", "nuclear")] + [{"name": "Wind and solar", "values": ws}]},
      "facts": {"total_twh": rnd(now["total"]), "ws": rnd(share(now, "wind", "solar"), 1), "ws_before": rnd(share(old, "wind", "solar"), 1),
                "ws_2015": ws[yrs.index(2015)], "coal": rnd(share(now, "coal"), 1), "coal_before": rnd(share(old, "coal"), 1),
                "coal_peak": max(zip(v("coal"), yrs)), "fossil": rnd(share(now, *FOSSIL), 1), "fossil_before": rnd(share(old, *FOSSIL), 1),
                "low_carbon": rnd(100 - share(now, *FOSSIL), 1), "twh": {s: rnd(now[s]) for s in now}, "change_pct": {s: chg(s) for s in now}}})
