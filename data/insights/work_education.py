"""Our own analysis for the work, education, income and gold posts. Writes data/<slug>/insights.json for each one.

Run: python3 data/insights/work_education.py
"""
import json
import os
from statistics import median

from common import HERE, change, col, is_country, million_plus, owid, ranked, rnd, save
from dotdata import IMF_NAMES as N, imf, imf_countries, imf_largest

BIGPOP = million_plus(2023)

# ---- unemployment (IMF)
u = imf("LUR")
b30 = [c for c in imf_largest(2026, 45) if 2026 in u.get(c, {})][:30]


def worst(c, a):
    return max((v, y) for y, v in u[c].items() if a <= y <= 2026)


save("unemployment-rate-by-country-2026", {
    "since_2019": sorted(([N[c], rnd(u[c][2026] - u[c][2019], 1), u[c][2019], u[c][2026]] for c in b30 if 2019 in u[c]), key=lambda r: -r[1]),
    "all_countries": sorted(([N[c], u[c][2026]] for c in u if c in N and 2026 in u[c]), key=lambda r: -r[1])})
b90 = [c for c in imf_largest(2026, 60) if 2026 in u.get(c, {}) and 1990 in u[c]][:30]
save("unemployment-1990-vs-2026", {
    "worst_year": sorted(([N[c], worst(c, 1990)[0], worst(c, 1990)[1], u[c][1990], u[c][2026]] for c in b90), key=lambda r: -r[1])})

# ---- women in the workforce
w, c = col("female-labor-force-participation-rates")
gdp, _ = col("gdp-per-capita-worldbank")
order = sorted((e for (e, y) in w if y == 2025 and is_country(e, c) and (e, 2025) in gdp), key=lambda e: gdp[(e, 2025)])
q = len(order) // 5
groups = [order[i * q:(i + 1) * q if i < 4 else None] for i in range(5)]
save("women-in-the-workforce-2025", {
    "n": len(order), "by_income_fifth": [[n, rnd(median(w[(e, 2025)] for e in g), 1), rnd(median(gdp[(e, 2025)] for e in g), -2)]
                                          for n, g in zip(["Poorest fifth", "Second fifth", "Middle fifth", "Fourth fifth", "Richest fifth"], groups)],
    "since_1990": change(w, c, 1990, 2025, keep=BIGPOP), "since_2000": change(w, c, 2000, 2025, keep=BIGPOP),
    "regions": {e: rnd(x, 1) for (e, y), x in w.items() if y == 2025 and not is_country(e, c)}})

# ---- output per hour
p, c = col("labor-productivity-per-hour-pennworldtable")
show = ["Germany", "France", "United Kingdom", "Italy", "Japan", "South Korea", "China"]
yrs = [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2023]
save("labor-productivity-per-hour-1950-2023", {
    "percent_of_us": {"x": yrs, "series": [[e, [rnd(100 * p[(e, y)] / p[("United States", y)]) if (e, y) in p else None for y in yrs]] for e in show]},
    "growth_a_year": [[e] + [rnd(100 * ((p[(e, b)] / p[(e, a)]) ** (1 / (b - a)) - 1), 1) for a, b in ((1950, 1973), (1973, 2007), (2007, 2023))]
                      for e in ("United States", "Germany", "Japan", "France", "United Kingdom", "Italy")],
    "times_since_2000": change(p, c, 2000, 2023, ratio=True, keep=BIGPOP), "all_countries": ranked(p, c, 2023)})

# ---- education
t, c = col("share-of-the-population-with-completed-tertiary-education")
save("university-degree-share-1970-2020", {
    "since_1970": change(t, c, 1970, 2020, keep=BIGPOP), "since_2000": change(t, c, 2000, 2020, keep=BIGPOP), "all_countries": ranked(t, c, 2020),
    "continents": sorted(([e, rnd(x, 1)] for (e, y), x in t.items() if y == 2020 and not is_country(e, c)), key=lambda r: -r[1]),
    "world": {y: rnd(t[("World", y)], 1) for y in range(1970, 2021, 10)}})
s, c = col("mean-years-of-schooling-long-run")
yrs = [1870, 1890, 1910, 1930, 1950, 1970, 1990, 2010, 2020]
save("years-in-school-1870-2020", {
    "since_1970": change(s, c, 1970, 2020, keep=BIGPOP), "since_1950": change(s, c, 1950, 2020, keep=BIGPOP), "all_countries": ranked(s, c, 2020),
    "paths": {"x": yrs, "series": [[e, [rnd(s[(e, y)], 1) for y in yrs]] for e in ("United States", "United Kingdom", "South Korea", "China", "India", "Niger")]},
    "world": {y: rnd(s[("World", y)], 1) for y in range(1870, 2021, 10)}})
m, c = col("pisa-test-score-mean-performance-on-the-mathematics-scale")
r, _ = col("pisa-test-score-mean-performance-on-the-reading-scale")
place = lambda rows: [x for x in rows if "OECD" not in x[0]]  # noqa: E731
save("pisa-scores-2003-2025", {
    "maths_since_2018": place(change(m, c, 2018, 2025, d=0)), "maths_since_2003": place(change(m, c, 2003, 2025, d=0)),
    "reading_since_2018": place(change(r, c, 2018, 2025, d=0)),
    "maths_minus_reading": sorted(([e, rnd(m[(e, 2025)] - r[(e, 2025)])] for (e, y) in m if y == 2025 and (e, 2025) in r), key=lambda x: -x[1]),
    "maths_and_income": sorted(([e, rnd(m[(e, 2025)]), rnd(gdp[(e, 2025)], -2)] for (e, y) in m if y == 2025 and (e, 2025) in gdp), key=lambda x: -x[1])})

# ---- world economy shares (IMF)
sh, pp, lp, M = imf("PPPSH"), imf("PPPPC"), imf("LP"), imf_countries()
people = sum(v[2026] for k, v in lp.items() if k in M and 2026 in v)
save("world-economic-map-1980-2026", {
    "since_1980": sorted(([N[k], rnd(sh[k][2026] - sh[k][1980], 1), rnd(sh[k][1980], 1), rnd(sh[k][2026], 1)] for k in sh if k in M and k in N and 1980 in sh[k] and 2026 in sh[k]), key=lambda r: -r[1]),
    "share_of_people_and_output": [[N[k], rnd(100 * lp[k][2026] / people, 1), rnd(sh[k][2026], 1)] for k in ("CHN", "IND", "USA", "JPN")],
    "output_per_person": {k: [rnd(pp[k][1980], -1), rnd(pp[k][2026], -1)] for k in ("CHN", "IND", "USA", "WEOWORLD")},
    "forecast_2031": {k: rnd(sh[k][2031], 1) for k in ("CHN", "IND", "USA", "ADVEC", "OEMDC")}})

# ---- inequality
g, c = col("economic-inequality-gini-index")
byc = {}
for (e, y), x in g.items():
    if is_country(e, c):
        byc.setdefault(e, {})[y] = 100 * x
rows = []
for e, z in byc.items():
    last, near = max(z), [y for y in z if 1997 <= y <= 2003]
    if last >= 2018 and near:
        b = min(near, key=lambda y: abs(y - 2000))
        rows.append([e, rnd(z[last] - z[b], 1), rnd(z[b], 1), rnd(z[last], 1), b, last])
rows.sort(key=lambda r: r[1])
save("income-inequality-gini-by-country", {
    "since_2000": rows, "n": len(rows), "n_fell": sum(1 for r in rows if r[1] < 0),
    "latest_all": sorted(([e, rnd(z[max(z)], 1), max(z)] for e, z in byc.items() if max(z) >= 2018), key=lambda r: -r[1])})

# ---- extreme poverty
pv, c = owid("share-of-population-in-extreme-poverty")
pv = pv[[k for k in pv if k.startswith("headcount")][0]]
hd, _ = owid("total-population-in-extreme-poverty")
hd = hd[[k for k in hd if k.startswith("headcount")][0]]
R = {"Sub-Saharan Africa (WB)": "Sub-Saharan Africa", "South Asia (WB)": "South Asia", "East Asia and Pacific (WB)": "East Asia & Pacific",
     "Middle East, North Africa, Afghanistan and Pakistan (WB)": "Middle East, N. Africa, Afg. & Pak.", "Latin America and Caribbean (WB)": "Latin America", "World": "World"}
yrs = [1990, 1995, 2000, 2005, 2010, 2015, 2019, 2025]
newest = {}
for (e, y), x in pv.items():
    if is_country(e, c) and y >= newest.get(e, (2017, 0))[0]:
        newest[e] = (y, x)
save("extreme-poverty-by-region-1990-2025", {
    "millions": {"x": yrs, "series": [[n, [rnd(hd[(e, y)] / 1e6) for y in yrs]] for e, n in R.items()]},
    "outside_china": {y: rnd(pv[("World (excluding China)", y)], 1) for y in (1990, 2010, 2025)},
    "world": {y: rnd(pv[("World", y)], 1) for y in (1990, 2000, 2010, 2015, 2019, 2025)},
    "africa": {e[:7]: [rnd(pv[(e, y)], 1) for y in (1990, 2025)] for e in ("Eastern and Southern Africa (WB)", "Western and Central Africa (WB)")},
    "countries": sorted(([e, rnd(x, 1), y] for e, (y, x) in newest.items()), key=lambda r: -r[1])[:15]})

# ---- gold: what a buyer in each year has gained after inflation, from the post's own figures
with open(os.path.join(HERE, "..", "gold-price-1976-2026", "chart.json")) as f:
    gd = json.load(f)
yrs = gd["line"]["x"]
real, nom = (x["values"] for x in gd["line"]["series"])
R0 = dict(zip(yrs, real))
hold = {n: [100 * (R0[y + n] / R0[y] - 1) for y in yrs if y + n in R0] for n in (5, 10, 20)}
save("gold-price-1976-2026", {
    "real_gain_to_2026": [[str(y), rnd(100 * (R0[2026] / R0[y] - 1))] for y in (1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025)],
    "real_yearly_1976_2026": rnd(100 * ((R0[2026] / R0[1976]) ** (1 / 50) - 1), 1),
    "real_yearly_1980_2026": rnd(100 * ((R0[2026] / R0[1980]) ** (1 / 46) - 1), 1),
    "holding": {f"{n} years": {"periods": len(v), "lost": sum(1 for x in v if x < 0), "worst": rnd(min(v)), "best": rnd(max(v))} for n, v in hold.items()}})
