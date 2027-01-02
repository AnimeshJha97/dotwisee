"""Ember's monthly electricity data via Our World in Data, as rolling 12-month totals.

Yearly electricity data stops at the last full year. Monthly data reaches this year, but one month can't be ranked
fairly (sun, wind and heating are seasonal), so these helpers add up the latest 12 months of each country.
"""
import csv
import io
from concurrent.futures import ThreadPoolExecutor

from dotdata import fetch

SOURCES = ["total", "coal", "gas", "oil", "nuclear", "hydro", "wind", "solar", "bioenergy", "other_renewables"]
URL = "https://ourworldindata.org/grapher/electricity-mix.csv?v=1&csvType=full&useColumnShortNames=true&frequency=monthly"


def monthly(metric, source="total"):
    """({(entity, "YYYY-MM"): value}, {entity: code}) for one metric (generation, demand, demand_per_capita)."""
    rows = list(csv.DictReader(io.StringIO(fetch(f"{URL}&metric={metric}&source={source}"))))
    col = next(c for c in rows[0] if c not in ("entity", "code", "month"))
    return {(r["entity"], r["month"]): float(r[col]) for r in rows if r[col]}, {r["entity"]: r["code"] for r in rows}


def generation(sources=SOURCES):
    """{source: monthly series in TWh}, {entity: code}."""
    with ThreadPoolExecutor(4) as p:
        got = dict(zip(sources, p.map(lambda s: monthly("generation", s), sources)))
    return {s: v for s, (v, _) in got.items()}, got[sources[0]][1]


def window(end, back=0):
    """The 12 months ending `end` ("YYYY-MM"), or the same 12 months `back` years earlier."""
    y, m = int(end[:4]) - back, int(end[5:])
    n = y * 12 + m - 1
    return [f"{k // 12}-{k % 12 + 1:02d}" for k in range(n - 11, n + 1)]


def latest(series, entity):
    """The newest month with a value for `entity`, or None."""
    return max((m for (e, m) in series if e == entity), default=None)


def total(series, entity, end, back=0):
    """Sum over the 12 months ending `end`; None if any month is missing."""
    vals = [series.get((entity, m)) for m in window(end, back)]
    return None if None in vals else sum(vals)


def label(month):
    """"2026-05" -> "May 2026"."""
    names = "January February March April May June July August September October November December".split()
    return f"{names[int(month[5:]) - 1]} {month[:4]}"


def newest_year(end, codes, least=30):
    """The newest year ("2026") in which at least `least` countries have a month of data. In January no country has the new year yet."""
    from dotdata import is_country
    years = [m[:4] for e, m in end.items() if m and is_country(e, codes)]
    return max(y for y in set(years) if sum(1 for x in years if x >= y) >= least)


def share_report(source, only_users=False):
    """Everything a "<source>'s share of electricity, by country" post needs.

    Countries: the latest 12 months each has, if they end in the newest year that at least 30 countries have reached. World and EU: their own latest 12 months, with the
    same 12 months a year earlier. `history` is the yearly world share, for full years only (Ember's yearly data).
    """
    from dotdata import is_country, rnd

    g, codes = generation(["total", source])
    tot, src = g["total"], g[source]
    end = {e: latest(tot, e) for e in codes}
    year = newest_year(end, codes)
    now = {}
    for e in codes:
        if end[e] and end[e][:4] == year and total(tot, e, end[e]):
            now[e] = 100 * (total(src, e, end[e]) or 0) / total(tot, e, end[e])
    ctry = sorted((e for e in now if is_country(e, codes)), key=lambda e: -now[e])
    big = sorted(ctry, key=lambda e: -total(tot, e, end[e]))[:30]
    pick = [e for e in ctry if (now[e] > 0 if only_users else e in big)]
    w = end["World"]
    rows = list(csv.DictReader(io.StringIO(fetch("https://raw.githubusercontent.com/owid/energy-data/master/owid-energy-data.csv"))))
    hist = {int(r["year"]): float(r[f"{source}_share_elec"]) for r in rows
            if r["country"] == "World" and r[f"{source}_share_elec"] and int(r["year"]) >= 2000}
    eu = "EU (Ember)"
    ends = sorted({end[e] for e in pick})
    return {
        "year": int(year), "world_to": label(w), "ends": [label(ends[0]), label(ends[-1])],
        "bar": [[e, rnd(now[e], 1)] for e in pick],
        "line": {"x": sorted(hist), "series": [{"name": "World", "values": [rnd(hist[y], 1) for y in sorted(hist)]}]},
        "facts": {
            "world": rnd(now["World"], 1), "world_year_before": rnd(100 * total(src, "World", w, 1) / total(tot, "World", w, 1), 1),
            "world_twh": rnd(total(src, "World", w)), "world_twh_change_pct": rnd(100 * (total(src, "World", w) / total(src, "World", w, 1) - 1), 1),
            "eu": rnd(now[eu], 1), "eu_to": label(end[eu]), "n": len(pick), "n_countries": len(ctry),
            "n_over_world": sum(1 for e in pick if now[e] > now["World"]), "n_zero": sum(1 for e in pick if rnd(now[e], 1) == 0),
            "n_quarter": sum(1 for e in ctry if now[e] >= 25), "top_any": [[e, rnd(now[e], 1)] for e in ctry[:6]],
            "end": {e: label(end[e]) for e in pick},
        },
    }
