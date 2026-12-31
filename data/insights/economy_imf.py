"""Our own analysis for the ten IMF economy posts. Writes data/<slug>/insights.json for each one.

Everything is computed from the IMF World Economic Outlook (DataMapper API). Rows are [country, value, ...].

Run: python3 data/insights/economy_imf.py
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_lib"))
from dotdata import IMF_NAMES as N, imf, imf_countries, imf_largest, imf_population, rnd  # noqa: E402

Y = 2026
M = imf_countries()
POP, LP = imf_population(Y), imf("LP")
OK = [c for c in M if POP.get(c, 0) >= 1 and c in N]
BIG = imf_largest(Y)
G, PPPG, PC, PPP = imf("NGDPD"), imf("PPPGDP"), imf("NGDPDPC"), imf("PPPPC")
GR, INF, DEBT, BAL, CA, CAD = (imf(k) for k in ("NGDP_RPCH", "PCPIPCH", "GGXWDG_NGDP", "GGXCNL_NGDP", "BCA_NGDPD", "BCA"))
W = "WEOWORLD"


def table(cs, *fns, d=1, rev=True):
    """Rows of [name, f1(c), f2(c)...] for countries where every value exists, sorted by the first value."""
    rows = []
    for c in cs:
        try:
            rows.append([N[c]] + [rnd(f(c), d) for f in fns])
        except (KeyError, TypeError, ZeroDivisionError):
            pass
    return sorted(rows, key=lambda r: r[1], reverse=rev)


def ranks(d, y, cs):
    return {c: i + 1 for i, c in enumerate(sorted((c for c in cs if y in d.get(c, {})), key=lambda c: -d[c][y]))}


def chain(d, c, a, b):
    x = 1.0
    for y in range(a + 1, b + 1):
        x *= 1 + d[c][y] / 100
    return x


def real_pc(c, a, b):
    return chain(GR, c, a, b) / (LP[c][b] / LP[c][a])


def save(slug, obj):
    with open(os.path.join(HERE, "..", slug, "insights.json"), "w") as f:
        json.dump(obj, f, indent=1, ensure_ascii=False)
        f.write("\n")


r00, r26, rp = ranks(G, 2000, M), ranks(G, Y, M), ranks(PPPG, Y, M)
save("biggest-economies-2026", {
    "ppp_share": table(sorted(rp, key=rp.get)[:15], lambda c: 100 * PPPG[c][Y] / PPPG[W][Y], lambda c: rp[c], lambda c: r26[c]),
    "dollar_share": table(BIG, lambda c: 100 * G[c][Y] / G[W][Y], lambda c: 100 * G[c][2000] / G[W][2000]),
    "rank_change_since_2000": table([c for c in r26 if r26[c] <= 40], lambda c: r00[c] - r26[c], lambda c: r00[c], lambda c: r26[c], d=0),
    "trillion_club": {y: sum(1 for c in M if G.get(c, {}).get(y, 0) >= 1000) for y in (2000, 2010, 2016, 2026)},
    "added_2026_bn": table([c for c in M if c in N], lambda c: G[c][Y] - G[c][2025], lambda c: 100 * (G[c][Y] / G[c][2025] - 1), d=1)[:10],
    "japan_change_pct": rnd(100 * (G["JPN"][Y] / G["JPN"][2025] - 1), 1), "world_added_bn": rnd(G[W][Y] - G[W][2025])})

q00, q26 = ranks(PC, 2000, OK), ranks(PC, Y, OK)
tot = sum(POP[c] for c in q26)
save("richest-countries-gdp-per-person-2026", {
    "bands": [[k, sum(1 for c in q26 if PC[c][Y] >= k), rnd(100 * sum(POP[c] for c in q26 if PC[c][Y] >= k) / tot, 1)] for k in (50000, 20000, 10000, 5000, 2000, 1000)],
    "share_of_people_above_world_average": rnd(100 * sum(POP[c] for c in q26 if PC[c][Y] > PC[W][Y]) / tot),
    "rank_change_since_2000": table([c for c in q26 if c in q00], lambda c: q00[c] - q26[c], lambda c: q00[c], lambda c: q26[c], d=0),
    "growth_since_2016": table(OK, lambda c: 100 * (PC[c][Y] / PC[c][2016] - 1), lambda c: PC[c][2016], lambda c: PC[c][Y], d=0)})

qp = ranks(PPP, Y, OK)
save("richest-countries-ppp-2026", {
    "stretch": table(OK, lambda c: PPP[c][Y] / PC[c][Y], lambda c: PC[c][Y], lambda c: PPP[c][Y], d=2),
    "rank_change": table([c for c in qp if c in q26], lambda c: q26[c] - qp[c], lambda c: q26[c], lambda c: qp[c], d=0),
    "top_over_bottom_ppp": rnd(max(PPP[c][Y] for c in qp) / min(PPP[c][Y] for c in qp)),
    "top_over_bottom_usd": rnd(max(PC[c][Y] for c in q26) / min(PC[c][Y] for c in q26))})

save("fastest-growing-economies-2026", {
    "per_person": table(BIG, lambda c: 100 * ((1 + GR[c][Y] / 100) / (LP[c][Y] / LP[c][Y - 1]) - 1), lambda c: GR[c][Y]),
    "against_2015_2019": table(BIG, lambda c: GR[c][Y] - sum(GR[c][y] for y in range(2015, 2020)) / 5, lambda c: sum(GR[c][y] for y in range(2015, 2020)) / 5, lambda c: GR[c][Y]),
    "all_countries": table(OK, lambda c: GR[c][Y]), "next_year": table(BIG, lambda c: GR[c][Y + 1])})

save("inflation-by-country-2026", {
    "prices_since_2020": table(BIG, lambda c: 100 * (chain(INF, c, 2020, Y) - 1), lambda c: INF[c][Y], d=1),
    "groups_since_2020": {k: rnd(100 * (chain(INF, k, 2020, Y) - 1), 1) for k in (W, "ADVEC", "OEMDC")},
    "since_2022": table(BIG, lambda c: INF[c][Y] - INF[c][2022], lambda c: INF[c][2022], lambda c: INF[c][Y]),
    "faster_than_2025": [[N[c], INF[c][2025], INF[c][Y]] for c in BIG if INF[c][Y] > INF[c][2025]],
    "world": {y: INF[W][y] for y in range(2019, 2028)}})

save("government-debt-by-country-2026", {
    "since_2007": table(BIG, lambda c: DEBT[c][Y] - DEBT[c][2007], lambda c: DEBT[c][2007], lambda c: DEBT[c][Y]),
    "since_2019": table(BIG, lambda c: DEBT[c][Y] - DEBT[c][2019], lambda c: DEBT[c][2019], lambda c: DEBT[c][Y]),
    "per_person_usd": table(BIG, lambda c: DEBT[c][Y] / 100 * PC[c][Y], d=-2),
    "trillions": table(BIG, lambda c: DEBT[c][Y] / 100 * G[c][Y] / 1000), "all_countries": table(OK, lambda c: DEBT[c][Y])})

save("budget-deficits-2026", {
    "years_in_deficit": table(BIG, lambda c: sum(1 for y in range(2000, Y + 1) if BAL[c].get(y, 0) < 0), lambda c: sum(1 for y in range(2000, Y + 1) if y in BAL[c]), d=0),
    "against_2019": table(BIG, lambda c: BAL[c][2019] - BAL[c][Y], lambda c: -BAL[c][2019], lambda c: -BAL[c][Y]),
    "per_person_usd": table(BIG, lambda c: -BAL[c][Y] / 100 * PC[c][Y], d=-1), "all_countries": table(OK, lambda c: -BAL[c][Y])})

sur = sum(CAD[c][Y] for c in M if CAD.get(c, {}).get(Y, 0) > 0)
dfc = sum(CAD[c][Y] for c in M if CAD.get(c, {}).get(Y, 0) < 0)
save("trade-surpluses-deficits-2026", {
    "years_in_surplus": table(BIG, lambda c: sum(1 for y in range(2000, Y + 1) if CA[c].get(y, 0) > 0), d=0),
    "since_2016": table(BIG, lambda c: CA[c][Y] - CA[c][2016], lambda c: CA[c][2016], lambda c: CA[c][Y]),
    "all_countries": table(OK, lambda c: CA[c][Y]), "us_share_of_all_deficits": rnd(100 * CAD["USA"][Y] / dfc),
    "share_of_all_surpluses": table([c for c in M if c in N], lambda c: 100 * CAD[c][Y] / sur)[:5]})

B31 = imf_largest(2031)
save("biggest-economies-2031", {
    "share_of_growth": table(B31, lambda c: 100 * (G[c][2031] - G[c][Y]) / (G[W][2031] - G[W][Y]), lambda c: G[c][2031] - G[c][Y]),
    "real_vs_dollar": table(B31, lambda c: 100 * (chain(GR, c, Y, 2031) - 1), lambda c: 100 * (G[c][2031] / G[c][Y] - 1), d=0),
    "per_person": table(B31, lambda c: PC[c][2031], lambda c: PC[c][Y], lambda c: 100 * (PC[c][2031] / PC[c][Y] - 1), d=0)})

save("income-per-person-growth-since-2000", {
    "all_countries": table(OK, lambda c: 100 * (real_pc(c, 2000, Y) - 1), d=0),
    "yearly_2013_2026_and_2000_2013": table(BIG, lambda c: 100 * (real_pc(c, 2013, Y) ** (1 / 13) - 1), lambda c: 100 * (real_pc(c, 2000, 2013) ** (1 / 13) - 1))})
