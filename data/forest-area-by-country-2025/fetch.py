"""Forest cover by country, 2025, FAO Global Forest Resources Assessment 2025 via OWID.

Run: python3 data/forest-area-by-country-2025/fetch.py > data/forest-area-by-country-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, owid, rnd  # noqa: E402

FIRST = 1990
SHORT = {"Democratic Republic of Congo": "DR Congo", "Micronesia (country)": "Micronesia"}
# Territories that FAO reports separately; the ranking is of countries.
TERRITORIES = {
    "French Guiana", "Guadeloupe", "Martinique", "Reunion", "Mayotte", "New Caledonia", "French Polynesia",
    "Northern Mariana Islands", "American Samoa", "Guam", "Puerto Rico", "United States Virgin Islands",
    "British Virgin Islands", "Cayman Islands", "Turks and Caicos Islands", "Anguilla", "Montserrat", "Bermuda",
    "Falkland Islands", "Gibraltar", "Saint Helena", "Pitcairn", "Tokelau", "Niue", "Cook Islands",
    "Wallis and Futuna", "Saint Pierre and Miquelon", "Saint Martin (French part)", "Saint Barthelemy",
    "Sint Maarten (Dutch part)", "Curacao", "Aruba", "Bonaire Sint Eustatius and Saba", "Norfolk Island",
    "Isle of Man", "Jersey", "Guernsey", "Faroe Islands", "Greenland", "Svalbard and Jan Mayen",
    "Western Sahara", "Hong Kong", "Macao", "Vatican", "Christmas Island", "Cocos Islands", "South Georgia and the South Sandwich Islands",
}

share, codes = owid("forest-area-as-share-of-land-area")
share = share["forest_share"]
area, acodes = owid("forest-area-km")
area = area["_1a_forestarea"]  # hectares
Y = max(y for (_, y) in area)
assert Y == max(y for (_, y) in share)


def name(e):
    return SHORT.get(e, e)


def sh(e, y):
    return rnd(share[(e, y)], 1)


def mha(v, d=1):
    return rnd(v / 1e6, d)


cs = sorted(e for (e, y) in share if y == Y and is_country(e, codes) and e not in TERRITORIES)
ca = sorted(e for (e, y) in area if y == Y and is_country(e, acodes) and e not in TERRITORIES)
top = sorted(cs, key=lambda e: -share[(e, Y)])
low = top[::-1]
big = sorted(ca, key=lambda e: -area[(e, Y)])
world = area[("World", Y)]
both = [e for e in ca if (e, FIRST) in area]
chg = sorted(both, key=lambda e: area[(e, Y)] - area[(e, FIRST)])


def change_row(e):
    a, b = area[(e, FIRST)], area[(e, Y)]
    return [name(e), mha(b - a), rnd((b / a - 1) * 100, 1) if a else None]


emit({
    "year": Y,
    "top": [[name(e), sh(e, Y)] for e in top[:30]],
    "largest": [[name(e), mha(area[(e, Y)])] for e in big[:20]],
    "losses": [[name(e), rnd(-change_row(e)[1], 1)] for e in chg[:20]],
    "facts": {
        "n_countries_share": len(cs),
        "n_countries_area": len(ca),
        "next_after_top30": [[name(e), sh(e, Y)] for e in top[30:35]],
        "lowest": [[name(e), sh(e, Y)] for e in low[:20]],
        "n_over_half": sum(1 for e in cs if share[(e, Y)] > 50),
        "n_under_10": sum(1 for e in cs if share[(e, Y)] < 10),
        "n_under_1": sum(1 for e in cs if share[(e, Y)] < 1),
        "world_share": [[y, sh("World", y)] for y in (FIRST, 2000, 2010, 2015, Y)],
        "world_bn_ha": [[y, rnd(area[("World", y)] / 1e9, 2)] for y in (FIRST, Y)],
        "world_change_mha": mha(area[("World", Y)] - area[("World", FIRST)]),
        "world_change_pct": rnd((world / area[("World", FIRST)] - 1) * 100, 1),
        "world_decade_loss_per_year": [[a, b, mha((area[("World", b)] - area[("World", a)]) / (b - a))]
                                       for a, b in ((1990, 2000), (2000, 2015), (2015, Y))],
        "sum_top5_pct_of_world": rnd(sum(area[(e, Y)] for e in big[:5]) / world * 100, 1),
        "big_share_pct_of_world": [[name(e), rnd(area[(e, Y)] / world * 100, 1)] for e in big[:5]],
        "sum_countries_vs_world": rnd(sum(area[(e, Y)] for e in ca) / world, 4),
        "biggest_losses": [change_row(e) for e in chg[:8]],
        "biggest_gains": [change_row(e) for e in chg[::-1][:8]],
        "n_gained": sum(1 for e in both if area[(e, Y)] > area[(e, FIRST)]),
        "n_lost": sum(1 for e in both if area[(e, Y)] < area[(e, FIRST)]),
        "n_change": len(both),
        "biggest_share_drop": sorted(([name(e), sh(e, FIRST), sh(e, Y)] for e in cs if (e, FIRST) in share),
                                     key=lambda r: r[2] - r[1])[:6],
    },
})
