"""Our own analysis for the six electricity posts. Writes data/<slug>/insights.json for each one.

Monthly figures are only compared with monthly figures, and yearly with yearly: the two sources differ.
Run: python3 data/insights/electricity.py
"""
import csv
import io

from common import is_country, million_plus, rnd, save
from dotdata import fetch
from ember import generation, label, latest, monthly, total

W = "World"
G, codes = generation()
T = G["total"]
DEM, _ = monthly("demand")
end = {e: latest(T, e) for e in codes}
ctry = [e for e in codes if is_country(e, codes) and end[e] and end[e] >= "2026" and total(T, e, end[e])]
big = sorted(ctry, key=lambda e: -total(T, e, end[e]))[:30]
gen = lambda s, e, back=0: total(G[s], e, end[e], back) or 0
sh = lambda s, e, back=0: 100 * gen(s, e, back) / total(T, e, end[e], back)
has = lambda e, back: total(T, e, end[e], back) is not None

rows = list(csv.DictReader(io.StringIO(fetch("https://raw.githubusercontent.com/owid/energy-data/master/owid-energy-data.csv"))))
Y = {(r["country"], int(r["year"])): r for r in rows if r["iso_code"] or r["country"] == W}
yr = lambda e, y, k: float(Y[(e, y)][k]) if (e, y) in Y and Y[(e, y)][k] else None
CB = [e for e in million_plus(2025) if (e, 2025) in Y or (e, 2024) in Y]


def rows5(s):
    """[country, change in points over 5 years, share then, share now, TWh now] for the big producers, on monthly data."""
    return sorted(([e, rnd(sh(s, e) - sh(s, e, 5), 1), rnd(sh(s, e, 5), 1), rnd(sh(s, e), 1), rnd(gen(s, e))] for e in big if has(e, 5)), key=lambda r: -r[1])


def top_twh(s, n=12):
    return sorted(([e, rnd(gen(s, e)), rnd(100 * gen(s, e) / gen(s, W), 1), rnd(gen(s, e) - gen(s, e, 1), 1)] for e in ctry if gen(s, e) > 0 and has(e, 1)), key=lambda r: -r[1])[:n]


def months(s, e, y=2025):
    return [rnd(100 * G[s].get((e, f"{y}-{m:02d}"), 0) / T[(e, f"{y}-{m:02d}")], 1) for m in range(1, 13)] if all((e, f"{y}-{m:02d}") in T for m in range(1, 13)) else None


def cross(s, lo, hi):
    """Years a country's yearly share took from first reaching lo% to first reaching hi%."""
    out = []
    for e in {e for e, _ in Y} - {W}:
        v = {y: yr(e, y, f"{s}_share_elec") for y in range(2000, 2026)}
        a = next((y for y in v if v[y] and v[y] >= lo), None)
        b = next((y for y in v if v[y] and v[y] >= hi), None)
        if a and b and e in CB and (yr(e, 2024, "electricity_generation") or 0) > 20:
            out.append([e, b - a, a, b])
    return sorted(out, key=lambda r: (r[1], r[0]))


save("solar-share-of-electricity-2025", {
    "five_years": rows5("solar"), "biggest_twh": top_twh("solar"), "months_2025": {e: months("solar", e) for e in (W, "Spain", "Germany", "Chile", "India", "China", "Netherlands", "Australia")},
    "from_2_to_10": cross("solar", 2, 10), "world_year": {y: yr(W, y, "solar_share_elec") for y in (2010, 2015, 2020, 2025)}, "peak_month": {e: max(((rnd(100 * G["solar"].get((e, m), 0) / t, 1), m) for (ee, m), t in T.items() if ee == e and t), default=None) for e in big},
    "china_share_of_growth_pct": rnd(100 * (gen("solar", "China") - gen("solar", "China", 1)) / (gen("solar", W) - gen("solar", W, 1)))})
c2000 = sorted(([e, rnd(yr(e, 2025, "coal_share_elec") - yr(e, 2000, "coal_share_elec"), 1), rnd(yr(e, 2000, "coal_share_elec"), 1), rnd(yr(e, 2025, "coal_share_elec"), 1)] for e in CB if None not in (yr(e, 2025, "coal_share_elec"), yr(e, 2000, "coal_share_elec"))), key=lambda r: r[1])
save("coal-power-share-2025", {"five_years": rows5("coal"), "biggest_twh": top_twh("coal"), "since_2000_yearly": c2000, "world_twh_yearly": {y: rnd(yr(W, y, "coal_electricity")) for y in (2000, 2005, 2010, 2015, 2020, 2024, 2025)},
                               "one_year_twh": sorted(([e, rnd(gen("coal", e) - gen("coal", e, 1), 1), rnd(gen("coal", e))] for e in ctry if has(e, 1)), key=lambda r: r[1]), "quit_since_2000": [r[0] for r in c2000 if r[2] >= 10 and r[3] < 1],
                               "year_under_1pct": {e: next((y for y in range(2000, 2026) if yr(e, y, "coal_share_elec") is not None and yr(e, y, "coal_share_elec") < 1), None) for e in ("United Kingdom", "Portugal", "Belgium", "Austria", "Ireland", "Greece", "Spain", "Denmark")}})
save("nuclear-power-share-2025", {"five_years": sorted(([e, rnd(sh("nuclear", e) - sh("nuclear", e, 5), 1), rnd(sh("nuclear", e, 5), 1), rnd(sh("nuclear", e), 1)] for e in ctry if has(e, 5) and (gen("nuclear", e) or gen("nuclear", e, 5))), key=lambda r: -r[1]), "biggest_twh": top_twh("nuclear", 15),
                                  "world_twh_yearly": {y: rnd(yr(W, y, "nuclear_electricity")) for y in (1985, 1990, 2000, 2006, 2010, 2012, 2020, 2024, 2025) if yr(W, y, "nuclear_electricity")}, "twh_since_2000_yearly": sorted(([e, rnd(yr(e, 2025, "nuclear_electricity") - yr(e, 2000, "nuclear_electricity")), rnd(yr(e, 2000, "nuclear_electricity")), rnd(yr(e, 2025, "nuclear_electricity"))] for e in CB if yr(e, 2025, "nuclear_electricity") is not None and yr(e, 2000, "nuclear_electricity") is not None and (yr(e, 2025, "nuclear_electricity") or yr(e, 2000, "nuclear_electricity"))), key=lambda r: -r[1]),
                                  "newcomers": [e for e in ctry if gen("nuclear", e) > 0 and not (yr(e, 2010, "nuclear_electricity") or 0)], "fr_low_carbon": rnd(100 - sh("coal", "France") - sh("gas", "France") - sh("oil", "France"), 1)})
ed = {e: latest(DEM, e) for e in codes}
dt = lambda e, b=0: total(DEM, e, ed[e], b) if ed[e] else None
dc = [e for e in codes if is_country(e, codes) and ed[e] and ed[e] >= "2026" and dt(e) and dt(e, 1)]
dbig = sorted(dc, key=lambda e: -dt(e))[:30]
save("electricity-demand-growth-2025", {"added_twh": sorted(([e, rnd(dt(e) - dt(e, 1), 1), rnd(dt(e))] for e in dc), key=lambda r: -r[1]), "world_added": rnd(dt(W) - dt(W, 1), 1),
                                        "five_years_pct": sorted(([e, rnd(100 * (dt(e) / dt(e, 5) - 1), 1)] for e in dbig if dt(e, 5)), key=lambda r: -r[1]), "clean_added_twh": rnd(sum(gen(s, W) - gen(s, W, 1) for s in ("solar", "wind", "hydro", "nuclear", "bioenergy", "other_renewables")), 1),
                                        "added_by_source": {s: rnd(gen(s, W) - gen(s, W, 1), 1) for s in G}, "yearly_growth": {y: rnd(100 * (yr(W, y, "electricity_demand") / yr(W, y - 1, "electricity_demand") - 1), 1) for y in range(2001, 2026)}, "ends": {e: label(ed[e]) for e in dbig}})
k = "electricity_demand_per_capita"
last = max(y for y in range(2020, 2026) if sum(1 for e in CB if yr(e, y, k)) > 0.85 * len(CB))
save("electricity-use-per-person-2025", {"broad_year": last, "all": sorted(([e, rnd(yr(e, last, k))] for e in CB if yr(e, last, k) is not None), key=lambda r: -r[1]), "n": sum(1 for e in CB if yr(e, last, k) is not None), "n_fell": sum(1 for e in CB if yr(e, last, k) and yr(e, 2000, k) and yr(e, last, k) < yr(e, 2000, k)), "n_under_500": sum(1 for e in CB if (yr(e, last, k) or 9e9) < 500), "world": {y: rnd(yr(W, y, k)) for y in (2000, 2010, 2020, last, 2025)},
                                         "since_2000": sorted(([e, rnd(yr(e, last, k) / yr(e, 2000, k), 1), rnd(yr(e, 2000, k)), rnd(yr(e, last, k))] for e in CB if yr(e, last, k) and yr(e, 2000, k)), key=lambda r: -r[1]), "falls": sorted(([e, rnd(100 * (yr(e, last, k) / yr(e, 2000, k) - 1)), rnd(yr(e, 2000, k)), rnd(yr(e, last, k))] for e in CB if yr(e, last, k) and yr(e, 2000, k)), key=lambda r: r[1])[:15]})
hist = {s: {y: rnd(yr(W, y, f"{s}_electricity")) for y in (2000, 2005, 2010, 2015, 2020, 2025)} for s in ("coal", "gas", "oil", "nuclear", "hydro", "wind", "solar")}
lead = {}
for e in ctry:
    lead.setdefault(max((s for s in G if s != "total"), key=lambda s: gen(s, e)), []).append(e)
save("world-electricity-mix-2000-2025", {"twh_yearly": hist, "total_yearly": {y: rnd(yr(W, y, "electricity_generation")) for y in (2000, 2010, 2015, 2025)}, "added_by_source_twh": {s: rnd(gen(s, W) - gen(s, W, 1), 1) for s in G}, "leading_source": {s: [len(v), sorted(v, key=lambda e: -gen("total", e))[:5]] for s, v in lead.items()}, "n": len(ctry),
                                         "wind_solar": sorted(([e, rnd(sh("wind", e) + sh("solar", e), 1), rnd(sh("wind", e), 1), rnd(sh("solar", e), 1)] for e in big), key=lambda r: -r[1]), "world_share_5y": {s: [rnd(sh(s, W, 5), 1), rnd(sh(s, W), 1)] for s in G if s != "total"}, "ws_beat_coal": sum(1 for e in big if sh("wind", e) + sh("solar", e) > sh("coal", e))})
