"""Real GDP growth in 2026 for the world's 30 largest economies, from the IMF World Economic Outlook (DataMapper API).

Run: python3 data/fastest-growing-economies-2026/fetch.py > data/fastest-growing-economies-2026/chart.json
"""
import json
import urllib.request

API = "https://www.imf.org/external/datamapper/api/v1/"
YEAR = 2026
LINE = [("IND", "India"), ("CHN", "China"), ("USA", "United States"), ("WEOWORLD", "World")]
LINE_YEARS = list(range(2015, YEAR + 1))

# Plain English names for IMF codes (IMF labels such as "China, People's Republic of" are too long for charts).
NAMES = {
    "USA": "United States", "CHN": "China", "DEU": "Germany", "JPN": "Japan", "IND": "India", "GBR": "United Kingdom",
    "FRA": "France", "ITA": "Italy", "CAN": "Canada", "BRA": "Brazil", "RUS": "Russia", "ESP": "Spain",
    "KOR": "South Korea", "AUS": "Australia", "MEX": "Mexico", "TUR": "Turkey", "IDN": "Indonesia",
    "NLD": "Netherlands", "SAU": "Saudi Arabia", "POL": "Poland", "CHE": "Switzerland", "TWN": "Taiwan",
    "BEL": "Belgium", "ARG": "Argentina", "SWE": "Sweden", "IRL": "Ireland", "ISR": "Israel", "SGP": "Singapore",
    "ARE": "United Arab Emirates", "THA": "Thailand", "AUT": "Austria", "NOR": "Norway", "PHL": "Philippines",
    "VNM": "Vietnam", "BGD": "Bangladesh", "IRN": "Iran", "MYS": "Malaysia", "DNK": "Denmark", "COL": "Colombia",
    "HKG": "Hong Kong", "ZAF": "South Africa", "EGY": "Egypt", "NGA": "Nigeria", "PAK": "Pakistan", "CHL": "Chile",
}


def get(indicator):
    with urllib.request.urlopen(API + indicator, timeout=120) as r:
        return json.load(r)["values"][indicator]


growth = get("NGDP_RPCH")   # real GDP growth, annual % change
gdp = get("NGDPD")          # GDP, current prices, billions of US dollars
countries = set(json.load(urllib.request.urlopen(API + "countries", timeout=120))["countries"])

y = str(YEAR)
# The 30 largest economies in YEAR by nominal GDP in US dollars (countries only, not regional groups),
# keeping only those with a growth figure for YEAR.
ranked = sorted((c for c in gdp if c in countries and y in gdp[c] and y in growth.get(c, {})),
                key=lambda c: -gdp[c][y])
top = ranked[:30]
missing = [c for c in top if c not in NAMES]
assert not missing, f"add names for {missing}"
assert "IND" in top

bar = sorted(([NAMES[c], round(growth[c][y], 1)] for c in top), key=lambda r: -r[1])
series = [{"name": n, "values": [round(growth[c][str(t)], 1) if str(t) in growth.get(c, {}) else None
                                 for t in LINE_YEARS]} for c, n in LINE]

names = [r[0] for r in bar]
ind = growth["IND"][y]
usa = growth["USA"][y]
world = growth["WEOWORLD"][y]
india_gdp_rank = top.index("IND") + 1
# Years since 2015 (excluding YEAR) in which India grew faster than China.
india_beat_china = [t for t in range(2015, YEAR + 1) if growth["IND"][str(t)] > growth["CHN"][str(t)]]
out = {
    "year": YEAR,
    "bar": bar,
    "line": {"x": LINE_YEARS, "series": series},
    "facts": {
        "n": len(bar),
        "top": bar[0],
        "bottom": bar[-1],
        "india": round(ind, 1),
        "india_rank": names.index("India") + 1,
        "india_gdp_rank_by_size": india_gdp_rank,
        "india_gdp_bn_usd": round(gdp["IND"][y]),
        "usa": round(usa, 1),
        "china": round(growth["CHN"][y], 1),
        "uk": round(growth["GBR"][y], 1),
        "world": round(world, 1),
        "india_over_world": round(ind / world, 1),
        "count_above_world": sum(1 for _, v in bar if v > round(world, 1)),
        "count_below_1pct": sum(1 for _, v in bar if v < 1),
        "years_india_beat_china_since_2015": india_beat_china,
        "india_2020": round(growth["IND"]["2020"], 1),
    },
}
print(json.dumps(out, indent=1))
