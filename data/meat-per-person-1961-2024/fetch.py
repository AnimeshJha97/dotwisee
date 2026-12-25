"""Meat supply per person per year (kg), 1961 to the latest year, FAO food balances via OWID.

Run: python3 data/meat-per-person-1961-2024/fetch.py > data/meat-per-person-1961-2024/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, owid, owid_population, rnd  # noqa: E402

FIRST = 1961
TYPES = [("poultry", "Poultry"), ("pig", "Pork"), ("beef_and_buffalo", "Beef and buffalo"),
         ("sheep_and_goat", "Sheep and goat"), ("other", "Other meat")]
REGIONS = ["North America", "Oceania", "South America", "Europe", "World", "Asia", "Africa"]

data, codes = owid("meat-supply-per-person")
total = next(v for k, v in data.items() if k.startswith("meat__total"))
by_type, _ = owid("per-capita-meat-consumption-by-type-kilograms-per-year")
kinds = {name: next(v for k, v in by_type.items() if k.startswith(f"meat__{key}__")) for key, name in TYPES}

Y = max(y for (e, y) in total if e == "World")
years = list(range(FIRST, Y + 1))
pop = owid_population(Y)
# The 30 most populous countries that have a figure for the latest year.
ranked_pop = sorted((e for e in pop if is_country(e, codes)), key=lambda e: -pop[e])
big = [e for e in ranked_pop if (e, Y) in total][:30]
bar = [[e, rnd(total[(e, Y)], 1)] for e in sorted(big, key=lambda e: -total[(e, Y)])]
everyone = sorted((e for (e, y) in total if y == Y and is_country(e, codes)), key=lambda e: -total[(e, Y)])

world = {y: total[("World", y)] for y in years}
# The five kinds of meat must add up to the total, or one of the two charts is wrong.
for y in years:
    if abs(sum(k[("World", y)] for k in kinds.values()) - world[y]) > 0.2:
        raise SystemExit(f"meat types do not add up to the total in {y}")


def series(s, e):
    return [rnd(s[(e, y)], 1) for y in years]


def change(e, a=FIRST):
    return [e, rnd(total[(e, a)], 1), rnd(total[(e, Y)], 1)] if (e, a) in total else None


emit({
    "year": Y,
    "bar": bar,
    "types": {"x": years, "series": [{"name": n, "values": series(s, "World")} for n, s in kinds.items()]},
    "regions": {"x": years, "series": [{"name": r, "values": series(total, r)} for r in REGIONS]},
    "facts": {
        "world_first": rnd(world[FIRST], 1), "world_now": rnd(world[Y], 1), "world_times": rnd(world[Y] / world[FIRST], 2),
        "world_pct": rnd((world[Y] / world[FIRST] - 1) * 100, 1),
        "world_record_year": max(world, key=world.get), "world_prev": rnd(world[Y - 1], 1),
        "grams_a_day": rnd(world[Y] * 1000 / 365.25), "n_countries": len(everyone),
        "top_any": [[e, rnd(total[(e, Y)], 1), rnd(pop[e])] for e in everyone[:8]],
        "bottom_any": [[e, rnd(total[(e, Y)], 1)] for e in everyone[-5:]],
        "top_to_bottom": rnd(total[(bar[0][0], Y)] / total[(bar[-1][0], Y)], 1),
        "n_over_world": sum(1 for e in big if total[(e, Y)] > world[Y]),
        "missing_populous": [e for e in ranked_pop[:35] if (e, Y) not in total],
        "type_share_now": {n: rnd(s[("World", Y)] / world[Y] * 100, 1) for n, s in kinds.items()},
        "type_share_first": {n: rnd(s[("World", FIRST)] / world[FIRST] * 100, 1) for n, s in kinds.items()},
        "type_times": {n: rnd(s[("World", Y)] / s[("World", FIRST)], 1) for n, s in kinds.items()},
        "poultry_passed_pork": min(y for y in years if all(
            kinds["Poultry"][("World", t)] > kinds["Pork"][("World", t)] for t in years if t >= y)),
        "poultry_passed_beef": min(y for y in years if all(
            kinds["Poultry"][("World", t)] > kinds["Beef and buffalo"][("World", t)] for t in years if t >= y)),
        "since_first": [c for c in (change(e) for e in big) if c],
        "since_2000": [c for c in (change(e, 2000) for e in big) if c],
        "region_change": [change(r) for r in REGIONS],
    },
})
