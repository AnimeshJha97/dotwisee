"""Our own analysis for the conflict, warming and life expectancy posts. Writes data/<slug>/insights.json.

Run: python3 data/insights/conflict_warming_life.py
"""
from common import is_country, million_plus, owid, rnd, save

W = "World"
v, c = owid("deaths-in-armed-conflicts-by-country")
v = list(v.values())[0]
t, _ = owid("deaths-in-armed-conflicts-by-type")
total = {y: x for (e, y), x in v.items() if e == W}
full = {y: 0 for y in range(1989, 2026)}
for k, s in t.items():
    for (e, y), x in s.items():
        if e == W and y in full and isinstance(x, float):
            full[y] += x
by = lambda a, b: sorted(([e, rnd(sum(x for (ee, y), x in v.items() if ee == e and a <= y <= b))] for e in {e for e, _ in v if is_country(e, c)}), key=lambda r: -r[1])
decade = {f"{a}-{min(a + 9, 2025)}": by(a, min(a + 9, 2025))[:5] for a in (1990, 2000, 2010, 2020)}
save("conflict-deaths-1946-2025", {
    "columns": list(t), "sum_by_type": {y: rnd(x) for y, x in full.items()},
    "by_period_total": {f"{a}-{b}": rnd(sum(full[y] for y in range(a, b + 1))) for a, b in ((1990, 1999), (2000, 2009), (2010, 2019), (2020, 2025))},
    "by_period_per_year": {f"{a}-{b}": rnd(sum(full[y] for y in range(a, b + 1)) / (b - a + 1)) for a, b in ((1990, 1999), (2000, 2009), (2010, 2019), (2020, 2025))},
    "leaders": decade, "since_1989": by(1989, 2025)[:15], "all_countries_1989_2025": sum(r[1] for r in by(1989, 2025)), "country_years": [min(y for _, y in v), max(y for _, y in v)],
    "types_by_year": {k: {y: rnd(s[(W, y)]) for y in (1994, 2000, 2010, 2014, 2021, 2022, 2023, 2024, 2025) if (W, y) in s} for k, s in t.items()},
    "over_1000": {y: sum(1 for (e, yy), x in v.items() if yy == y and is_country(e, c) and x >= 1000) for y in (1990, 2000, 2005, 2010, 2015, 2020, 2025)},
    "recent": {e: {y: rnd(v.get((e, y), 0)) for y in range(2018, 2027)} for e in ("Ukraine", "Ethiopia", "Sudan", "Palestine", "Syria", "Afghanistan", "Yemen", "Lebanon")}})

a, c = owid("annual-temperature-anomalies")
a = a["temperature_anomaly"]
BIG = {e for e in million_plus(2025) if is_country(e, c)}
from common import owid_population
P = owid_population(2026)
TEN = [e for e in BIG if P.get(e, 0) >= 1e7 and all((e, y) in a for y in range(1950, 2026))]
m = lambda e, x, y: sum(a[(e, i)] for i in range(x, y + 1)) / (y - x + 1)
REG = [e for e in {e for e, _ in a} if not is_country(e, c)]
save("countries-warmed-most-since-1950", {
    "n": len(TEN), "decades": {e: [[d, rnd(m(e, d, min(d + 9, 2025)) - m(e, 1950, 1959), 2)] for d in range(1950, 2030, 10)] for e in [W, "Saudi Arabia", "Iran", "Germany", "Spain", "China", "India", "United States", "Australia"] if (e, 1950) in a},
    "last_30_years": sorted(([e, rnd(m(e, 2016, 2025) - m(e, 1986, 1995), 1)] for e in TEN), key=lambda r: -r[1]),
    "share_since_1980s": sorted(([e, rnd(m(e, 1980, 1989) - m(e, 1950, 1959), 1), rnd(m(e, 2016, 2025) - m(e, 1980, 1989), 1)] for e in TEN), key=lambda r: -r[2])[:15],
    "record_years": {y: sum(1 for e in TEN if max(range(1950, 2026), key=lambda i: a[(e, i)]) == y) for y in range(2005, 2026)}, "regions": {e: rnd(m(e, 2016, 2025) - m(e, 1950, 1959), 1) for e in REG if (e, 1950) in a and (e, 2025) in a},
    "n_warmer_1_5": sum(1 for e in TEN if m(e, 2016, 2025) - m(e, 1950, 1959) >= 1.5), "small": sorted(([e, rnd(m(e, 2016, 2025) - m(e, 1950, 1959), 1)] for e in {e for e, _ in a} if is_country(e, c) and all((e, y) in a for y in range(1950, 2026))), key=lambda r: -r[1])[:12]})

d, c = owid("life-expectancy-at-birth-including-the-un-projections")
est, pro = d["life_expectancy__sex_all__age_0__variant_estimates"], d["life_expectancy__sex_all__age_0__variant_medium__projected"]
L = {**pro, **est}
BIG = {e for e in million_plus(2026) if is_country(e, c)}
g = sorted(([e, rnd(L[(e, 2026)] - L[(e, 1950)], 1), rnd(L[(e, 1950)], 1), rnd(L[(e, 2026)], 1)] for e in BIG if (e, 1950) in L), key=lambda r: -r[1])
s19 = sorted(([e, rnd(L[(e, 2023)] - L[(e, 2019)], 1), rnd(L[(e, 2019)], 1), rnd(L[(e, 2023)], 1)] for e in BIG), key=lambda r: r[1])
dip = sorted(([e, rnd(min(L[(e, 2020)], L[(e, 2021)]) - L[(e, 2019)], 1), rnd(L[(e, 2019)], 1), rnd(min(L[(e, 2020)], L[(e, 2021)]), 1)] for e in BIG), key=lambda r: r[1])
save("life-expectancy-1950-2023", {
    "gain": g, "since_2000": sorted(([e, rnd(L[(e, 2026)] - L[(e, 2000)], 1), rnd(L[(e, 2000)], 1), rnd(L[(e, 2026)], 1)] for e in BIG), key=lambda r: -r[1]), "covid_dip": dip[:15], "still_below_2019_in_2023": [r for r in s19 if r[1] < 0],
    "over_80": {y: sum(1 for e in BIG if L.get((e, y), 0) >= 80) for y in (1950, 1975, 2000, 2026)}, "under_50": {y: sum(1 for e in BIG if L.get((e, y), 99) < 50) for y in (1950, 1975, 2000, 2026)}, "n": len(BIG),
    "world": {y: rnd(L[(W, y)], 1) for y in range(1950, 2027)}, "falls": {e: [[y, rnd(L[(e, y)], 1)] for y in (1958, 1959, 1960, 1961, 1962, 1975, 1977, 1985, 1990, 1993, 1994, 1995, 2000, 2004, 2005, 2006, 2026)] for e in ("China", "Rwanda", "Russia", "Zimbabwe", "South Africa", "Eswatini", "Cambodia")},
    "top": sorted(([e, rnd(L[(e, 2026)], 1)] for e in BIG), key=lambda r: -r[1])[:15], "gap": {y: [rnd(max(L[(e, y)] for e in BIG if (e, y) in L), 1), rnd(min(L[(e, y)] for e in BIG if (e, y) in L), 1)] for y in (1950, 2000, 2026)}})
