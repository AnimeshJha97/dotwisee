"""Our own analysis for the people and health posts. Writes data/<slug>/insights.json for each one.

Run: python3 data/insights/people_health.py
"""
import json
from concurrent.futures import ThreadPoolExecutor

from common import change, is_country, million_plus, owid, owid_population, ranked, rnd, save

SLUGS = ["share-of-adults-defined-as-obese", "share-of-adults-who-smoke", "total-alcohol-consumption-per-capita-litres-of-pure-alcohol",
         "child-mortality", "global-vaccination-coverage", "reported-cases-of-measles", "annual-healthcare-expenditure-per-capita",
         "intentional-homicides-per-100000-people", "fertility-rate-with-projections", "population-growth-rate", "share-of-population-urban",
         "migrant-stock-total", "migrant-stock-share", "refugee-population-by-country-or-territory-of-origin",
         "refugee-population-by-country-or-territory-of-asylum", "life-expectancy", "total-healthcare-expenditure-gdp",
         "number-of-births-per-year", "median-age", "population-with-un-projections", "child-deaths-by-life-stage",
         "share-of-out-of-pocket-expenditure-on-healthcare", "population-regions-with-projections"]
with ThreadPoolExecutor(6) as ex:
    D = dict(zip(SLUGS, ex.map(owid, SLUGS)))
_codes = D["population-with-un-projections"][1]
BIG = {e for e in million_plus(2024) if is_country(e, _codes)}
P24, P25, P26 = (owid_population(y) for y in (2024, 2025, 2026))


def one(slug, i=0):
    return list(D[slug][0].values())[i], D[slug][1]


def both(slug):
    """UN series: estimates up to 2023 and the medium projection after that, in one dict."""
    a, b = list(D[slug][0].values())[:2]
    return {**b, **a}, D[slug][1]


def world(v, years, d=1):
    return {y: rnd(v[("World", y)], d) for y in years}


def groups(v, c, y, d=1):
    return {e: rnd(x, d) for (e, yy), x in v.items() if yy == y and not is_country(e, c)}


v, c = one("share-of-adults-defined-as-obese")
save("adult-obesity-1990-2024", {"since_1990": change(v, c, 1990, 2024, keep=BIG), "since_2010": change(v, c, 2010, 2024, keep=BIG), "world": world(v, (1990, 2000, 2010, 2024))})
v, c = one("share-of-adults-who-smoke")
save("smoking-rates-2000-2024", {"since_2000": change(v, c, 2000, 2024, keep=BIG), "world": world(v, (2000, 2005, 2010, 2015, 2020, 2024)),
                                 "n_up": sum(1 for r in change(v, c, 2000, 2024, keep=BIG) if r[1] > 0)})
v, c = one("total-alcohol-consumption-per-capita-litres-of-pure-alcohol")
save("alcohol-consumption-2000-2020", {"since_2000": change(v, c, 2000, 2020, keep=BIG), "all": ranked(v, c, 2020, keep=BIG), "groups": groups(v, c, 2020)})

v, c = one("child-mortality")
b, _ = both("number-of-births-per-year")
cut = [[e, rnd(100 * (1 - r), 0), x, y] for e, r, x, y in change(v, c, 1990, 2024, d=3, ratio=True, keep=BIG)]
stages = {k: v2 for k, v2 in D["child-deaths-by-life-stage"][0].items()}
save("child-mortality-1950-2024", {
    "cut_since_1990": [[e, n, rnd(x, 1), rnd(y, 1)] for e, n, x, y in sorted(cut, key=lambda r: -r[1])],
    "world": world(v, (1950, 1970, 1990, 2000, 2015, 2024)), "groups": groups(v, c, 2024),
    "later_peak": {e: max([rnd(v[(e, y)], 1), y] for y in range(1990, 2025)) for e in ("Zimbabwe", "Lesotho", "Eswatini", "Botswana")},
    "deaths_by_age_m": {k[29:55]: rnd(x[("World", 2024)] / 1e6, 2) for k, x in stages.items() if ("World", 2024) in x},
    "deaths_by_age_1990_m": {k[29:55]: rnd(x[("World", 1990)] / 1e6, 2) for k, x in stages.items() if ("World", 1990) in x}})

vac, c = D["global-vaccination-coverage"]
dtp, mcv = vac["coverage__antigen_dtpcv3"], vac["coverage__antigen_mcv1"]
save("childhood-vaccination-rates-2025", {
    "since_2019": change(dtp, c, 2019, 2025, d=0, keep=BIG), "since_2000": change(dtp, c, 2000, 2025, d=0, keep=BIG),
    "lowest": ranked(dtp, c, 2025, 0, BIG)[::-1][:20],
    "vaccines": {k[18:]: world(x, [y for y in (2010, 2019, 2021, 2025) if ("World", y) in x], 0) for k, x in vac.items()}})

v, c = one("reported-cases-of-measles")
r24 = [r for r in ranked(v, c, 2024, 0) if r[0] in BIG]
save("measles-cases-1980-2024", {
    "per_million": sorted(([e, rnd(x / P24[e] * 1e6)] for e, x in r24), key=lambda r: -r[1])[:20],
    "against_2017_2019": [[e, x, rnd(sum(v.get((e, y), 0) for y in (2017, 2018, 2019)) / 3)] for e, x in r24[:20]],
    "world": world(v, range(2016, 2025), 0), "zero_reported": sum(1 for (e, y), x in v.items() if y == 2024 and is_country(e, c) and x == 0),
    "n": sum(1 for (e, y) in v if y == 2024 and is_country(e, c)), "coverage_1st_dose_2024": {e: mcv[(e, 2024)] for e, _ in r24[:12] if (e, 2024) in mcv}})

v, c = one("annual-healthcare-expenditure-per-capita")
s, _ = one("total-healthcare-expenditure-gdp")
le, _ = one("life-expectancy")
oop, _ = one("share-of-out-of-pocket-expenditure-on-healthcare")
top = [r[0] for r in ranked(v, c, 2023, 0, BIG)]
save("healthcare-spending-per-person-2000-2023", {
    "spend_and_life": [[e, rnd(v[(e, 2023)]), rnd(le[(e, 2023)], 1)] for e in top if (e, 2023) in le][:40],
    "best_life_under_2000": sorted(([e, rnd(le[(e, 2023)], 1), rnd(v[(e, 2023)])] for e in top if (e, 2023) in le and v[(e, 2023)] < 2000), key=lambda r: -r[1])[:12],
    "share_of_gdp": ranked(s, c, 2023, 1, BIG)[:15], "out_of_pocket": ranked(oop, c, 2023, 1, BIG), "out_of_pocket_world": rnd(oop[("World", 2023)], 1) if ("World", 2023) in oop else None,
    "times_since_2000": change(v, c, 2000, 2023, ratio=True, keep=BIG)[:12]})

v, c = one("intentional-homicides-per-100000-people")
last = {}
for (e, y), x in v.items():
    if is_country(e, c) and y >= 2020 and y > last.get(e, (0, 0))[0]:
        last[e] = (y, x)
near = {}
for (e, y), x in v.items():
    if e in last and 2003 <= y <= 2007 and abs(y - 2005) < abs(near.get(e, (0, 0))[0] - 2005):
        near[e] = (y, x)
save("homicide-rates-2000-2024", {
    "since_2005": sorted(([e, rnd(last[e][1] - near[e][1], 1), rnd(near[e][1], 1), rnd(last[e][1], 1), near[e][0], last[e][0]] for e in last if e in near and e in BIG), key=lambda r: r[1]),
    "all": sorted(([e, rnd(x, 1), y] for e, (y, x) in last.items() if e in BIG), key=lambda r: -r[1]),
    "groups": {e: [y, rnd(x, 1)] for (e, y), x in sorted(v.items(), key=lambda t: t[0][1]) if not is_country(e, c)}, "world": world(v, (2000, 2010, 2024))})

f, c = both("fertility-rate-with-projections")


def below(e, level=2.1):
    """First year births per woman fell under `level` and stayed there to 2026."""
    y = 2026
    while y >= 1950 and f.get((e, y), 9) < level:
        y -= 1
    return y + 1 if y < 2026 else None


speed = []
for e in BIG:
    hi = [y for y in range(1950, 2027) if f.get((e, y), 0) >= 5]
    lo = [y for y in range(1950, 2027) if f.get((e, y), 9) < 2.1]
    if hi and lo and min(lo) > max(hi):
        speed.append([e, min(lo) - max(hi), max(hi), min(lo)])
save("births-per-woman-1950-2026", {"years_from_5_to_2_1": sorted(speed, key=lambda r: (r[1], r[0])), "world": world(f, (1950, 1965, 1980, 2000, 2026), 2),
                                    "path": {e: {y: rnd(f[(e, y)], 2) for y in (1950, 1965, 1980, 1990, 2000, 2026)} for e in ("Iran", "South Korea", "Brazil", "Nigeria", "France", "China")}})
save("births-per-woman-2026", {"below_since": sorted(([e, below(e), rnd(f[(e, 2026)], 2)] for e in BIG if below(e)), key=lambda r: r[1]),
                               "lowest": ranked(f, c, 2026, 2, BIG)[::-1][:20], "births_2026_m": sorted(([e, rnd(b[(e, 2026)] / 1e6, 1)] for e in BIG if (e, 2026) in b), key=lambda r: -r[1])[:15],
                               "n_below": sum(1 for e in BIG if f[(e, 2026)] < 2.1), "n": sum(1 for e in BIG if (e, 2026) in f), "world_2050": rnd(f[("World", 2050)], 2), "births_world_m": rnd(b[("World", 2026)] / 1e6, 1)})

g, c = one("population-growth-rate")
pop, _ = both("population-with-un-projections")
age, _ = both("median-age")
gr = ranked(g, c, 2026, 2, BIG)
added = sorted(([e, rnd((pop[(e, 2026)] - pop[(e, 2025)]) / 1e6, 1)] for e in BIG if (e, 2026) in pop), key=lambda r: -r[1])
save("fastest-growing-populations-2026", {"people_added_m": added[:15], "world_added_m": rnd((pop[("World", 2026)] - pop[("World", 2025)]) / 1e6, 1),
                                          "median_age": [[e, rnd(age[(e, 2026)], 1)] for e, _ in gr[:12]], "world_age": rnd(age[("World", 2026)], 1),
                                          "by_2050": sorted(([e, rnd(pop[(e, 2050)] / pop[(e, 2026)], 2), rnd(pop[(e, 2026)] / 1e6, 1), rnd(pop[(e, 2050)] / 1e6, 1)] for e, _ in gr[:30]), key=lambda r: -r[1])})
sh = [e for e, x in gr if x < 0]
save("shrinking-populations-2026", {"people_lost_m": added[::-1][:15], "median_age": [[e, rnd(age[(e, 2026)], 1)] for e in sh[::-1][:20]], "world_age": rnd(age[("World", 2026)], 1),
                                    "peak_year": sorted(([e, max(range(1950, 2027), key=lambda y: pop[(e, y)]), rnd(100 * (pop[(e, 2026)] / max(pop[(e, y)] for y in range(1950, 2027)) - 1), 1)] for e in sh), key=lambda r: r[2]),
                                    "by_2050": sorted(([e, rnd(100 * (pop[(e, 2050)] / pop[(e, 2026)] - 1), 1)] for e in sh), key=lambda r: r[1])[:15]})

v, c = one("share-of-population-urban")
save("urban-population-share-2025", {"since_1950": change(v, c, 1950, 2025, keep=BIG), "since_2000": change(v, c, 2000, 2025, keep=BIG), "least": ranked(v, c, 2025, 1, BIG)[::-1][:12],
                                     "urban_people_bn": {y: rnd(v[("World", y)] / 100 * pop[("World", y)] / 1e9, 2) for y in (1950, 2000, 2025)},
                                     "rural_people_bn": {y: rnd((1 - v[("World", y)] / 100) * pop[("World", y)] / 1e9, 2) for y in (1950, 2000, 2025)}})

reg = {**D["population-regions-with-projections"][0]}
keys = list(reg)
R = {}
for k in keys:
    for (e, y), x in reg[k].items():
        if isinstance(x, float):
            R.setdefault((e, y), x)
areas = ["Africa (UN)", "Asia (UN)", "Europe (UN)", "Latin America and the Caribbean (UN)", "Northern America (UN)", "Oceania (UN)", "World"]
save("world-population-by-region-1950-2100", {
    "median_age": {e: [rnd(age[(e, y)], 1) for y in (1950, 2026, 2100)] for e in areas if (e, 1950) in age},
    "largest_2100": [[e, rnd(pop[(e, 2100)] / 1e6), rnd(pop[(e, 2026)] / 1e6)] for e in sorted((e for e in BIG if (e, 2100) in pop), key=lambda e: -pop[(e, 2100)])[:12]],
    "change_to_2100_m": sorted(([e, rnd((pop[(e, 2100)] - pop[(e, 2026)]) / 1e6)] for e in BIG if (e, 2100) in pop), key=lambda r: -r[1]),
    "billions": {n: next(y for y in range(1950, 2101) if pop[("World", y)] >= n * 1e9) for n in (3, 4, 5, 6, 7, 8, 9, 10)}, "added_a_year_m": {y: rnd((pop[("World", y)] - pop[("World", y - 1)]) / 1e6) for y in (1960, 1975, 1990, 2010, 2026, 2050, 2080)}})

v, c = one("migrant-stock-total")
s, _ = one("migrant-stock-share")
save("where-migrants-live-1990-2024", {"share_change": change(s, c, 1990, 2024, keep=BIG), "added_m": [[e, rnd(a / 1e6, 1), rnd(x / 1e6, 1), rnd(y / 1e6, 1)] for e, a, x, y in change(v, c, 1990, 2024, d=0, keep=BIG)],
                                       "share_all": ranked(s, c, 2024, 1, BIG)})

v, c = one("refugee-population-by-country-or-territory-of-origin")
yrs = list(range(2010, 2026))
save("where-refugees-come-from-2025", {"paths_m": {"x": yrs, "series": [[e, [rnd(v.get((e, y), 0) / 1e6, 2) for y in yrs]] for e in ("Ukraine", "Syria", "Sudan", "Afghanistan", "South Sudan", "Venezuela", "Myanmar")]},
                                       "since_2024": [[e, rnd(a / 1e3), rnd(x / 1e3), rnd(y / 1e3)] for e, a, x, y in change(v, c, 2024, 2025, d=0)], "since_2015": [[e, rnd(a / 1e3), rnd(x / 1e3), rnd(y / 1e3)] for e, a, x, y in change(v, c, 2015, 2025, d=0)]})
v, c = one("refugee-population-by-country-or-territory-of-asylum")
r25 = ranked(v, c, 2025, 0)
gdp = owid("gdp-per-capita-worldbank")[0]["ny_gdp_pcap_pp_kd"]
save("countries-hosting-most-refugees-2025", {"per_1000": sorted(([e, rnd(x / P25[e] * 1000, 1)] for e, x in r25 if e in BIG), key=lambda r: -r[1])[:20],
                                              "since_2024": [[e, rnd(a / 1e3), rnd(x / 1e3), rnd(y / 1e3)] for e, a, x, y in change(v, c, 2024, 2025, d=0)], "since_2015": [[e, rnd(a / 1e3), rnd(x / 1e3), rnd(y / 1e3)] for e, a, x, y in change(v, c, 2015, 2025, d=0)],
                                              "share_in_countries_below_world_income": rnd(100 * sum(x for e, x in r25 if (e, 2025) in gdp and gdp[(e, 2025)] < gdp[("World", 2025)]) / sum(x for e, x in r25 if (e, 2025) in gdp)),
                                              "world_income": rnd(gdp[("World", 2025)], -2)})


def add(slug, **more):
    """Append counts worked out from the lists saved above."""
    path = f"data/{slug}/insights.json"
    d = json.load(open(path))
    save(slug, {**d, **{k: fn(d) for k, fn in more.items()}})


n = lambda rows, test: sum(1 for r in rows if test(r))
add("adult-obesity-1990-2024", counts=lambda d: {"n": len(d["since_1990"]), "doubled": n(d["since_1990"], lambda r: r[3] >= 2 * r[2]), "down_since_2010": n(d["since_2010"], lambda r: r[1] < 0), "over_30_in_1990": n(d["since_1990"], lambda r: r[2] >= 30), "over_30_in_2024": n(d["since_1990"], lambda r: r[3] >= 30)})
add("smoking-rates-2000-2024", counts=lambda d: {"n": len(d["since_2000"]), "halved": n(d["since_2000"], lambda r: r[3] <= r[2] / 2), "over_40_in_2000": n(d["since_2000"], lambda r: r[2] >= 40), "over_40_in_2024": n(d["since_2000"], lambda r: r[3] >= 40)})
add("alcohol-consumption-2000-2020", counts=lambda d: {"n": len(d["since_2000"]), "up_1": n(d["since_2000"], lambda r: r[1] >= 1), "down_1": n(d["since_2000"], lambda r: r[1] <= -1), "under_1_litre": n(d["all"], lambda r: r[1] < 1), "over_10": n(d["all"], lambda r: r[1] >= 10)})
add("child-mortality-1950-2024", counts=lambda d: {"n": len(d["cut_since_1990"]), "halved": n(d["cut_since_1990"], lambda r: r[1] >= 50), "cut_75": n(d["cut_since_1990"], lambda r: r[1] >= 75), "over_10_in_1990": n(d["cut_since_1990"], lambda r: r[2] >= 10), "over_10_in_2024": n(d["cut_since_1990"], lambda r: r[3] >= 10),
    "deaths_m": rnd(sum(d["deaths_by_age_m"].values()), 1), "deaths_1990_m": rnd(sum(d["deaths_by_age_1990_m"].values()), 1), "newborn_share": rnd(100 * d["deaths_by_age_m"]["neonatal_deaths__sex_total"] / sum(d["deaths_by_age_m"].values())), "newborn_share_1990": rnd(100 * d["deaths_by_age_1990_m"]["neonatal_deaths__sex_total"] / sum(d["deaths_by_age_1990_m"].values()))})
add("childhood-vaccination-rates-2025", counts=lambda d: {"n": len(d["since_2019"]), "down_5": n(d["since_2019"], lambda r: r[1] <= -5), "up_5": n(d["since_2019"], lambda r: r[1] >= 5), "below_2019": n(d["since_2019"], lambda r: r[1] < 0), "above_2019": n(d["since_2019"], lambda r: r[1] > 0)})
add("homicide-rates-2000-2024", counts=lambda d: {"n": len(d["since_2005"]), "down": n(d["since_2005"], lambda r: r[3] < r[2]), "halved": n(d["since_2005"], lambda r: r[3] <= r[2] / 2), "up": n(d["since_2005"], lambda r: r[3] > r[2]), "under_1": n(d["all"], lambda r: r[1] < 1), "over_20": n(d["all"], lambda r: r[1] >= 20), "n_all": len(d["all"])})
add("births-per-woman-2026", counts=lambda d: {"by_1980": n(d["below_since"], lambda r: r[1] <= 1980), "y1981_2000": n(d["below_since"], lambda r: 1981 <= r[1] <= 2000), "since_2001": n(d["below_since"], lambda r: r[1] > 2000), "share_births_top5": rnd(100 * sum(r[1] for r in d["births_2026_m"][:5]) / d["births_world_m"])})
add("fastest-growing-populations-2026", counts=lambda d: {"top5_added": rnd(sum(r[1] for r in d["people_added_m"][:5]), 1), "top5_share": rnd(100 * sum(r[1] for r in d["people_added_m"][:5]) / d["world_added_m"])})
add("shrinking-populations-2026", counts=lambda d: {"n": len(d["peak_year"]), "peak_before_2000": n(d["peak_year"], lambda r: r[1] < 2000), "peak_since_2010": n(d["peak_year"], lambda r: r[1] >= 2010), "down_20": n(d["peak_year"], lambda r: r[2] <= -20)})
add("urban-population-share-2025", counts=lambda d: {"n": len(d["since_1950"]), "majority_1950": n(d["since_1950"], lambda r: r[2] > 50), "majority_2025": n(d["since_1950"], lambda r: r[3] > 50), "down_since_2000": n(d["since_2000"], lambda r: r[1] < 0)})
add("world-population-by-region-1950-2100", counts=lambda d: {"up": n(d["change_to_2100_m"], lambda r: r[1] > 0), "down": n(d["change_to_2100_m"], lambda r: r[1] < 0)})
add("where-migrants-live-1990-2024", counts=lambda d: {"n": len(d["share_change"]), "share_up": n(d["share_change"], lambda r: r[1] > 0), "share_down": n(d["share_change"], lambda r: r[1] < 0), "over_25": n(d["share_all"], lambda r: r[1] >= 25), "under_1": n(d["share_all"], lambda r: r[1] < 1)})
