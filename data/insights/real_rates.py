"""Central bank rates minus the inflation the IMF expects this year, for the interest rates post.
Run from the repository root: python3 -B data/insights/real_rates.py
"""
import json
import statistics
import sys

sys.path.insert(0, "data/_lib")
from dotdata import IMF_NAMES, imf, rnd  # noqa: E402

Y = 2027
d = json.load(open("data/interest-rates-by-country/chart.json"))
rates, before = dict(d["ranking"]), d["facts"]["year_earlier"]
infl = imf("PCPIPCH")
code = {n: c for c, n in IMF_NAMES.items()}
code["Euro area"] = "EURO"
rows, missing = [], []
for c, r in rates.items():
    v = infl.get(code.get(c, ""), {}).get(Y)
    if v is None:
        missing.append(c)
    else:
        rows.append([c, rnd(r - v, 1), r, rnd(v, 1)])
rows.sort(key=lambda x: -x[1])
out = {
    "year": Y,
    "real_rate": rows,
    "no_inflation_figure": missing,
    "n_below_zero": sum(r[1] < 0 for r in rows),
    "median_now": statistics.median(rates.values()),
    "median_year_earlier": statistics.median(before.values()),
}
with open("data/interest-rates-by-country/insights.json", "w") as f:
    json.dump(out, f, indent=2, ensure_ascii=False)
    f.write("\n")
