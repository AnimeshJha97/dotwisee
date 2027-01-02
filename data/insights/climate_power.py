"""Our own analysis for the climate, energy, democracy, military and space posts. Writes data/<slug>/insights.json.

Run: python3 data/insights/climate_power.py
"""
from collections import Counter
from concurrent.futures import ThreadPoolExecutor

from common import change, is_country, million_plus, owid, owid_population, ranked, rnd, save

SLUGS = ["annual-co2-emissions-per-country", "co-emissions-per-capita", "cumulative-co2-emissions", "consumption-co2-emissions", "consumption-co2-per-capita",
         "co2-by-source", "co2-land-use", "oil-production-by-country", "oil-consumption-by-country", "annual-area-burnt-by-wildfires",
         "share-of-the-total-land-area-burnt-by-wildfires-each-year", "electoral-democracy-index", "political-regime", "military-spending-sipri",
         "military-expenditure-share-gdp", "yearly-number-of-objects-launched-into-outer-space"]
with ThreadPoolExecutor(6) as ex:
    D = dict(zip(SLUGS, ex.map(owid, SLUGS)))
P25 = owid_population(2025)
c = D["annual-co2-emissions-per-country"][1]
BIG = {e for e in million_plus(2025) if is_country(e, c)}
one = lambda s: list(D[s][0].values())[0]
W = "World"

v, con, src = one("annual-co2-emissions-per-country"), one("consumption-co2-emissions"), D["co2-by-source"][0]
CY = max(y for e, y in con if e == "China")
top20 = [e for e, _ in ranked(v, c, 2025, 0, BIG)[:20]]
save("biggest-co2-emitters-2025", {
    "one_year_mt": [[e, rnd(a / 1e6), rnd(x / 1e6), rnd(y / 1e6)] for e, a, x, y in change(v, c, 2024, 2025, d=0, keep=BIG)],
    "since_2005_mt": [[e, rnd(a / 1e6), rnd(x / 1e6), rnd(y / 1e6)] for e, a, x, y in change(v, c, 2005, 2025, d=0, keep=BIG)],
    "world_bn": {y: rnd(v[(W, y)] / 1e9, 1) for y in (1950, 1990, 2005, 2015, 2024, 2025)},
    "by_source_pct": {k[15:]: rnd(100 * x[(W, 2025)] / v[(W, 2025)], 1) for k, x in src.items() if (W, 2025) in x},
    "trade_year": CY, "trade": [[e, rnd(v[(e, CY)] / 1e6), rnd(con[(e, CY)] / 1e6), rnd(100 * (con[(e, CY)] / v[(e, CY)] - 1))] for e in top20 if (e, CY) in con]})

pc, cpc = one("co-emissions-per-capita"), one("consumption-co2-per-capita")
save("co2-per-person-2025", {
    "all": ranked(pc, c, 2025, 1, BIG), "since_1990": change(pc, c, 1990, 2025, keep=BIG), "since_2005": change(pc, c, 2005, 2025, keep=BIG),
    "world": {y: rnd(pc[(W, y)], 1) for y in (1950, 1970, 1990, 2005, 2025)}, "trade_year": CY,
    "with_trade": sorted(([e, rnd(cpc[(e, CY)] - pc[(e, CY)], 1), rnd(pc[(e, CY)], 1), rnd(cpc[(e, CY)], 1)] for e in BIG if (e, CY) in cpc), key=lambda r: -r[1]),
    "under_1t": sum(1 for e in BIG if pc.get((e, 2025), 9) < 1), "n": sum(1 for e in BIG if (e, 2025) in pc), "over_10t": sum(1 for e in BIG if pc.get((e, 2025), 0) > 10)})

cu, lu = one("cumulative-co2-emissions"), one("co2-land-use")
half = {}
for e in [e for e, _ in ranked(cu, c, 2025, 0, BIG)[:15]] + [W]:
    half[e] = min(y for (x, y) in cu if x == e and cu[(e, y)] >= cu[(e, 2025)] / 2)
save("cumulative-co2-emissions-1750-2025", {
    "per_person_today_t": sorted(([e, rnd(cu[(e, 2025)] / P25[e])] for e in BIG if (e, 2025) in cu), key=lambda r: -r[1]),
    "world_per_person_t": rnd(cu[(W, 2025)] / P25[W]), "half_since": sorted(half.items(), key=lambda r: r[1]),
    "share_pct": {e: {y: rnd(100 * cu.get((e, y), 0) / cu[(W, y)], 1) for y in (1900, 1950, 1990, 2025)} for e in ("United Kingdom", "United States", "China", "India", "Germany", "Russia")},
    "total_bn": {y: rnd(cu[(W, y)] / 1e9) for y in (1900, 1950, 1990, 2000, 2025)},
    "land_use_since_1850_bn": rnd(sum(x for (e, y), x in lu.items() if e == W) / 1e9)})

t = owid("monthly-temperature-anomalies", time_col="month")[0]["temperature_anomaly"]
s = {k[1]: x for k, x in t.items() if k[0] == W}
rank = {}
for m in range(1, 12):
    row = sorted(range(1940, 2027), key=lambda y: -s[f"{y}-{m:02d}"])
    rank[m] = [row.index(2026) + 1, rnd(s[f"2026-{m:02d}"], 2), row[0] if row[0] != 2026 else row[1]]
full = {y: sum(s[f"{y}-{m:02d}"] for m in range(1, 13)) / 12 for y in range(1940, 2026)}
base = sum(full[y] for y in range(1940, 1950)) / 10
save("hottest-years-2026", {"months_2026": {k: x for k, x in rank.items()},
                            "decades_vs_1940s": [[f"{d}s", rnd(sum(full[y] for y in range(d, d + 10) if y in full) / sum(1 for y in range(d, d + 10) if y in full) - base, 2)] for d in range(1950, 2030, 10)],
                            "full_years": [[y, rnd(full[y], 2)] for y in sorted(full, key=lambda y: -full[y])[:12]], "coldest_since_2000": min(((rnd(full[y], 2), y) for y in range(2000, 2026))),
                            "warmest_before_2000": max(((rnd(full[y], 2), y) for y in range(1940, 2000)))})

o, oc = one("oil-production-by-country"), one("oil-consumption-by-country")
wo = o[(W, 2025)]
save("top-oil-producers-1965-2025", {
    "share_change_since_2005": sorted(([e, rnd(100 * o[(e, 2025)] / wo - 100 * o.get((e, 2005), 0) / o[(W, 2005)], 1), rnd(100 * o.get((e, 2005), 0) / o[(W, 2005)], 1), rnd(100 * o[(e, 2025)] / wo, 1)] for e in BIG if o.get((e, 2025), 0) > 0.005 * wo or o.get((e, 2005), 0) > 0.01 * o[(W, 2005)] and (e, 2025) in o), key=lambda r: -r[1]),
    "output_ratio_since_2005": [r for r in change(o, c, 2005, 2025, d=2, ratio=True, keep=BIG) if r[3] > 0.005 * wo],
    "surplus": sorted(([e, rnd(100 * o.get((e, 2025), 0) / wo, 1), rnd(100 * oc[(e, 2025)] / oc[(W, 2025)], 1), rnd(o.get((e, 2025), 0) / oc[(e, 2025)], 2)] for e in BIG if (e, 2025) in oc and (o.get((e, 2025), 0) > .01 * wo or oc[(e, 2025)] > .02 * oc[(W, 2025)])), key=lambda r: -r[2]),
    "world_growth": {y: rnd(o[(W, y)]) for y in (1965, 1980, 2000, 2005, 2015, 2019, 2024, 2025)}, "peaks": {e: max((o[(e, y)], y) for y in range(1965, 2026) if (e, y) in o)[1] for e in BIG if o.get((e, 2025), 0) > .004 * wo or e in ("United Kingdom", "Venezuela", "Norway", "Mexico", "Indonesia")}})

a, sh = one("annual-area-burnt-by-wildfires"), one("share-of-the-total-land-area-burnt-by-wildfires-each-year")
avg = lambda e: sum(a[(e, y)] for y in range(2012, 2026)) / 14
big = [e for e, _ in ranked(a, c, 2026, 0, BIG)] and [e for e in BIG if (e, 2026) in a and all((e, y) in a for y in range(2012, 2026)) and avg(e) > 1.5e6]
save("wildfire-area-burned-2026", {
    "against_average": sorted(([e, rnd(100 * (a[(e, 2026)] / avg(e) - 1)), rnd(a[(e, 2026)] / 1e6, 1), rnd(avg(e) / 1e6, 1)] for e in big), key=lambda r: r[1]),
    "land_share": ranked(sh, c, 2026, 1, BIG)[:20], "continents_mha": {e: [rnd(a[(e, 2026)] / 1e6, 1), rnd(avg(e) / 1e6, 1)] for e in ("Africa", "Asia", "Europe", "North America", "South America", "Oceania") if (e, 2026) in a},
    "n_below": sum(1 for e in big if a[(e, 2026)] < avg(e)), "n": len(big), "world_vs_avg_pct": rnd(100 * (a[(W, 2026)] / avg(W) - 1)), "usa_canada": {e: [rnd(a[(e, y)] / 1e6, 1) for y in range(2012, 2027)] for e in ("United States", "Canada")}})

d, dc = D["electoral-democracy-index"][0]["electdem_vdem__estimate_best"], D["electoral-democracy-index"][1]
ch = change(d, dc, 2015, 2025, d=2)
save("electoral-democracy-score-2025", {"since_2015": ch, "since_2024": change(d, dc, 2024, 2025, d=2), "all": ranked(d, dc, 2025, 2), "up_05": sum(1 for r in ch if r[1] >= .05), "down_05": sum(1 for r in ch if r[1] <= -.05), "n": len(ch),
                                        "groups": {e: {y: rnd(x, 2) for (ee, y), x in d.items() if ee == e and y in (1950, 1975, 1990, 2000, 2012, 2025)} for e in {e for e, _ in d if not is_country(e, dc)} if (e, 2025) in d},
                                        "over_08": sum(1 for r in ranked(d, dc, 2025, 3) if r[1] >= .8), "under_02": sum(1 for r in ranked(d, dc, 2025, 3) if r[1] < .2)})

g, gc = D["political-regime"]
ORDER = {"closed autocracy": 0, "electoral autocracy": 1, "electoral democracy": 2, "liberal democracy": 3}
g = {k: ORDER[x.lower()] for k, x in list(g.values())[0].items() if isinstance(x, str) and x.lower() in ORDER}
N = {0: "closed autocracy", 1: "electoral autocracy", 2: "electoral democracy", 3: "liberal democracy"}
n = lambda y: {N[k]: x for k, x in sorted(Counter(int(x) for (e, yy), x in g.items() if yy == y and is_country(e, gc)).items())}
P24 = owid_population(2024)
moved = [[e, N[int(g[(e, 2024)])], N[int(x)], rnd(P25.get(e, 0) / 1e6, 1)] for (e, y), x in g.items() if y == 2025 and is_country(e, gc) and (e, 2024) in g and g[(e, 2024)] != x]
save("people-living-in-democracies-2025", {"countries": {y: n(y) for y in (1950, 1975, 1990, 2001, 2012, 2015, 2024, 2025)}, "moved_2024_2025": sorted(moved, key=lambda r: -r[3]),
                                           "largest": {N[k]: sorted(([e, rnd(P25[e] / 1e6)] for (e, y), x in g.items() if y == 2025 and x == k and is_country(e, gc) and e in P25), key=lambda r: -r[1])[:8] for k in N},
                                           "since_2001": sorted([[e, N[int(g[(e, 2001)])], N[int(x)], rnd(P25.get(e, 0) / 1e6, 1)] for (e, y), x in g.items() if y == 2025 and is_country(e, gc) and (e, 2001) in g and (g[(e, 2001)] >= 2) != (x >= 2)], key=lambda r: -r[3])})

m, mg = one("military-spending-sipri"), one("military-expenditure-share-gdp")
save("military-spending-by-country-2025", {
    "since_2015_bn": [[e, rnd(z / 1e9, 1), rnd(x / 1e9, 1), rnd(y / 1e9, 1)] for e, z, x, y in change(m, c, 2015, 2025, d=0, keep=BIG)],
    "ratio_since_2015": [r for r in change(m, c, 2015, 2025, d=2, ratio=True, keep=BIG) if r[3] > 5e9],
    "one_year_bn": [[e, rnd(z / 1e9, 1), rnd(x / 1e9, 1), rnd(y / 1e9, 1)] for e, z, x, y in change(m, c, 2024, 2025, d=0, keep=BIG)],
    "per_person": sorted(([e, rnd(m[(e, 2025)] / P25[e])] for e in BIG if (e, 2025) in m), key=lambda r: -r[1])[:20], "world_per_person": rnd(m[(W, 2025)] / P25[W]),
    "world_bn": {y: rnd(m[(W, y)] / 1e9) for y in (1990, 1998, 2010, 2015, 2024, 2025) if (W, y) in m}})
two = lambda y: [sum(1 for e in BIG if mg.get((e, y), 0) >= 2), sum(1 for e in BIG if (e, y) in mg)]
save("military-spending-share-of-gdp-2025", {"since_2015": change(mg, c, 2015, 2025, keep=BIG), "at_2pct": {y: two(y) for y in (1990, 2000, 2015, 2025)}, "all": ranked(mg, c, 2025, 1, BIG),
                                             "eu_since_2015": [r for r in change(mg, c, 2015, 2025, keep=BIG) if r[0] in "Poland Lithuania Latvia Estonia Greece Denmark Germany Sweden Finland France Italy Spain Netherlands Romania Belgium Austria Ireland Portugal Czechia Slovakia Hungary Bulgaria Croatia Slovenia".split()],
                                             "world": {y: rnd(mg[(W, y)], 1) for y in (1990, 2000, 2015, 2025) if (W, y) in mg}})

L = one("yearly-number-of-objects-launched-into-outer-space")
per = lambda e, a1, b1: rnd(sum(x for (ee, y), x in L.items() if ee == e and a1 <= y <= b1))
names = {e for e, y in L if is_country(e, D["yearly-number-of-objects-launched-into-outer-space"][1])}
eras = [(1957, 1969), (1970, 1979), (1980, 1989), (1990, 1999), (2000, 2009), (2010, 2019), (2020, 2025)]
save("objects-in-space-1957-2025", {"by_decade": [[f"{a1}s" if a1 % 10 == 0 else f"{a1}–{b1}", per(W, a1, b1)] for a1, b1 in eras], "per_year": {y: rnd(L[(W, y)]) for y in range(1957, 2026) if (W, y) in L},
                                    "leaders": {f"{a1}-{b1}": sorted(([e, per(e, a1, b1)] for e in names), key=lambda r: -r[1])[:4] for a1, b1 in eras}})
save("objects-launched-into-space-2025", {"since_2015": sorted(([e, rnd(L.get((e, 2025), 0) - L.get((e, 2015), 0)), rnd(L.get((e, 2015), 0)), rnd(L.get((e, 2025), 0))] for e in names), key=lambda r: -r[1])[:15],
                                          "paths": {e: [rnd(L.get((e, y), 0)) for y in range(2015, 2026)] for e in (W, "United States", "China", "Russia")}, "us_share_pct": {y: rnd(100 * L.get(("United States", y), 0) / L[(W, y)]) for y in range(2010, 2026)},
                                          "n_countries": {y: sum(1 for e in names if L.get((e, y), 0) > 0) for y in range(2010, 2026)}, "without_us": {y: rnd(L[(W, y)] - L.get(("United States", y), 0)) for y in (2010, 2015, 2020, 2024, 2025)}})
