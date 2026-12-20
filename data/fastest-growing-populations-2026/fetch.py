"""Population growth rate in 2026 (UN medium projection), countries with at least 1 million people, UN WPP 2024 via OWID.

Run: python3 data/fastest-growing-populations-2026/fetch.py > data/fastest-growing-populations-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, codes = owid("population-growth-rate")
g = data["growth_rate"]
Y = 2026
pop = owid_population(Y)
ents = [e for (e, y) in g if y == Y and is_country(e, codes) and pop.get(e, 0) >= 1e6]
ranked = sorted(ents, key=lambda e: -g[(e, Y)])
bar = [[e, rnd(g[(e, Y)], 2)] for e in ranked[:30]]
africa = {"Niger", "Chad", "Angola", "Democratic Republic of Congo", "Mali", "Somalia", "Uganda", "Mozambique", "Tanzania",
          "Burundi", "Burkina Faso", "Zambia", "Central African Republic", "Cameroon", "Benin", "Madagascar", "Nigeria",
          "Ethiopia", "Sudan", "South Sudan", "Guinea", "Senegal", "Malawi", "Togo", "Cote d'Ivoire", "Gambia", "Congo",
          "Equatorial Guinea", "Mauritania", "Guinea-Bissau", "Liberia", "Sierra Leone", "Rwanda", "Kenya", "Gabon",
          "Ghana", "Zimbabwe", "Egypt", "Eritrea", "Namibia", "Botswana", "Lesotho", "Eswatini", "Algeria", "Morocco",
          "Libya", "Tunisia", "Djibouti", "Comoros", "Mauritius"}
emit({"year": Y, "bar": bar, "facts": {
    "top": bar[0], "second": bar[1], "third": bar[2], "number30": bar[-1], "world": rnd(g[("World", Y)], 2),
    "n_africa_top30": sum(1 for e, _ in bar if e in africa), "non_africa_top30": [e for e, _ in bar if e not in africa],
    "n_over_3": sum(1 for e in ranked if g[(e, Y)] >= 3),
    "doubling_years_top": rnd(70 / g[(ranked[0], Y)]),
    "names_needing_flags": [e for e, _ in bar],
}})
