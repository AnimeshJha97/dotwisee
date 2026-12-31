"""Shared helpers for the data/<slug>/fetch.py scripts (Python 3, standard library only).

Every fetch.py downloads its raw data with these helpers, computes the chart rows and facts, and prints them as
JSON. Usage inside a fetch.py:

    import os, sys
    sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
    from dotdata import owid, imf, emit
"""
import csv
import io
import json
import time
import urllib.request

UA = {"User-Agent": "Mozilla/5.0 (dotwisee data scripts; +https://dotwisee.com)"}


def fetch(url, tries=4):
    """GET a URL and return the body as text, retrying on transient errors."""
    last = None
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=180) as r:
                return r.read().decode("utf-8")
        except Exception as e:  # noqa: BLE001 - retry any network error
            last = e
            time.sleep(3 * (i + 1))
    raise last


# ---------------------------------------------------------------- Our World in Data grapher CSVs

def owid_url(slug):
    return f"https://ourworldindata.org/grapher/{slug}"


def owid(slug, time_col="year"):
    """Download an OWID grapher chart as {column: {(entity, time): value}} plus {entity: code}.

    Time is an int for yearly charts and a "YYYY-MM" string for monthly ones.
    """
    text = fetch(f"{owid_url(slug)}.csv?v=1&csvType=full&useColumnShortNames=true")
    rows = list(csv.DictReader(io.StringIO(text)))
    cols = [c for c in rows[0] if c not in ("entity", "code", time_col)]
    out = {c: {} for c in cols}
    codes = {}
    for r in rows:
        t = r[time_col]
        t = int(t) if time_col == "year" else t
        codes[r["entity"]] = r.get("code", "")
        for c in cols:
            v = r[c]
            if v not in ("", None):
                try:
                    out[c][(r["entity"], t)] = float(v)
                except ValueError:
                    out[c][(r["entity"], t)] = v
    return out, codes


def is_country(entity, codes):
    """OWID countries have a 3-letter ISO code; regions and groups have none or an OWID_ code."""
    code = codes.get(entity, "")
    return len(code) == 3 and not code.startswith("OWID")


def owid_population(year):
    """UN population (estimates, then the medium projection) for every entity in `year`."""
    data, _ = owid("population-with-un-projections")
    est = data["population__sex_all__age_all__variant_estimates"]
    proj = data["population__sex_all__age_all__variant_medium__projected"]
    out = {}
    for (e, y), v in list(est.items()) + list(proj.items()):
        if y == year and e not in out:
            out[e] = v
    return out


def latest_year(series, entities, min_count):
    """The newest year in which at least `min_count` of `entities` have a value."""
    years = sorted({y for (_, y) in series}, reverse=True)
    for y in years:
        if sum(1 for e in entities if (e, y) in series) >= min_count:
            return y
    raise SystemExit("no year with enough data")


# ---------------------------------------------------------------- IMF World Economic Outlook (DataMapper API)

IMF_API = "https://www.imf.org/external/datamapper/api/v1/"

# Plain English names for IMF country codes (IMF labels such as "China, People's Republic of" are too long).
IMF_NAMES = {
    "USA": "United States", "CHN": "China", "DEU": "Germany", "JPN": "Japan", "IND": "India", "GBR": "United Kingdom",
    "FRA": "France", "ITA": "Italy", "CAN": "Canada", "BRA": "Brazil", "RUS": "Russia", "ESP": "Spain",
    "KOR": "South Korea", "AUS": "Australia", "MEX": "Mexico", "TUR": "Turkey", "IDN": "Indonesia",
    "NLD": "Netherlands", "SAU": "Saudi Arabia", "POL": "Poland", "CHE": "Switzerland", "TWN": "Taiwan",
    "BEL": "Belgium", "ARG": "Argentina", "SWE": "Sweden", "IRL": "Ireland", "ISR": "Israel", "SGP": "Singapore",
    "ARE": "United Arab Emirates", "THA": "Thailand", "AUT": "Austria", "NOR": "Norway", "PHL": "Philippines",
    "VNM": "Vietnam", "BGD": "Bangladesh", "IRN": "Iran", "MYS": "Malaysia", "DNK": "Denmark", "COL": "Colombia",
    "HKG": "Hong Kong", "ZAF": "South Africa", "EGY": "Egypt", "NGA": "Nigeria", "PAK": "Pakistan", "CHL": "Chile",
    "FIN": "Finland", "ROU": "Romania", "CZE": "Czechia", "PRT": "Portugal", "NZL": "New Zealand", "PER": "Peru",
    "GRC": "Greece", "IRQ": "Iraq", "QAT": "Qatar", "KAZ": "Kazakhstan", "HUN": "Hungary", "UKR": "Ukraine",
    "KWT": "Kuwait", "MAR": "Morocco", "ETH": "Ethiopia", "DZA": "Algeria", "KEN": "Kenya", "LUX": "Luxembourg",
    "MAC": "Macao", "ISL": "Iceland", "BRN": "Brunei", "SVK": "Slovakia", "SVN": "Slovenia", "LTU": "Lithuania",
    "EST": "Estonia", "LVA": "Latvia", "HRV": "Croatia", "BGR": "Bulgaria", "SRB": "Serbia", "MLT": "Malta",
    "CYP": "Cyprus", "SYC": "Seychelles", "BHR": "Bahrain", "OMN": "Oman", "PAN": "Panama", "URY": "Uruguay",
    "GUY": "Guyana", "PRI": "Puerto Rico", "SMR": "San Marino", "AND": "Andorra", "BHS": "Bahamas",
    "VEN": "Venezuela", "SDN": "Sudan", "ZWE": "Zimbabwe", "TUN": "Tunisia", "LKA": "Sri Lanka", "MMR": "Myanmar",
    "GHA": "Ghana", "AGO": "Angola", "TZA": "Tanzania", "UGA": "Uganda", "CIV": "Cote d'Ivoire",
    "COD": "DR Congo", "ECU": "Ecuador", "DOM": "Dominican Republic", "GTM": "Guatemala", "CRI": "Costa Rica",
    "BOL": "Bolivia", "PRY": "Paraguay", "UZB": "Uzbekistan", "AZE": "Azerbaijan", "JOR": "Jordan",
    "LBN": "Lebanon", "LBY": "Libya", "SSD": "South Sudan", "YEM": "Yemen", "HTI": "Haiti", "MDV": "Maldives",
    "ERI": "Eritrea", "JAM": "Jamaica", "MOZ": "Mozambique", "SEN": "Senegal", "CMR": "Cameroon", "NPL": "Nepal",
    "BLR": "Belarus", "TKM": "Turkmenistan", "SLE": "Sierra Leone", "MWI": "Malawi", "BDI": "Burundi",
    "CAF": "Central African Republic", "NER": "Niger", "MDG": "Madagascar", "AFG": "Afghanistan", "SOM": "Somalia",
    "GIN": "Guinea", "RWA": "Rwanda", "ZMB": "Zambia", "BFA": "Burkina Faso", "MLI": "Mali", "TCD": "Chad",
    "LAO": "Laos", "KHM": "Cambodia", "MNG": "Mongolia", "GEO": "Georgia", "ARM": "Armenia", "ALB": "Albania",
    "MKD": "North Macedonia", "BIH": "Bosnia and Herzegovina", "MNE": "Montenegro", "MDA": "Moldova",
    "KGZ": "Kyrgyzstan", "TJK": "Tajikistan", "BWA": "Botswana", "NAM": "Namibia", "GAB": "Gabon",
    "TTO": "Trinidad and Tobago", "SLV": "El Salvador", "HND": "Honduras", "NIC": "Nicaragua", "CUB": "Cuba",
    "PNG": "Papua New Guinea", "FJI": "Fiji", "BTN": "Bhutan", "TLS": "Timor-Leste", "COG": "Congo",
    "GNQ": "Equatorial Guinea", "BEN": "Benin", "TGO": "Togo", "LBR": "Liberia", "MRT": "Mauritania",
    "SYR": "Syria", "PSE": "Palestine", "KOS": "Kosovo", "UVK": "Kosovo", "SUR": "Suriname", "BLZ": "Belize",
    "MUS": "Mauritius", "CPV": "Cape Verde", "SWZ": "Eswatini", "LSO": "Lesotho", "GMB": "Gambia",
    "GNB": "Guinea-Bissau", "COM": "Comoros", "DJI": "Djibouti", "STP": "Sao Tome and Principe",
    "ABW": "Aruba", "BRB": "Barbados", "LCA": "Saint Lucia", "GRD": "Grenada", "DMA": "Dominica",
    "ATG": "Antigua and Barbuda", "KNA": "Saint Kitts and Nevis", "VCT": "Saint Vincent and the Grenadines",
    "VUT": "Vanuatu", "WSM": "Samoa", "TON": "Tonga", "SLB": "Solomon Islands", "KIR": "Kiribati", "TUV": "Tuvalu",
    "NRU": "Nauru", "PLW": "Palau", "FSM": "Micronesia", "MHL": "Marshall Islands",
}

_imf_cache = {}


def imf(indicator):
    """{country or group code: {year (int): value}} for one WEO indicator."""
    if indicator not in _imf_cache:
        raw = json.loads(fetch(IMF_API + indicator))["values"][indicator]
        _imf_cache[indicator] = {c: {int(y): v for y, v in ys.items() if v is not None} for c, ys in raw.items()}
    return _imf_cache[indicator]


def imf_countries():
    """Codes of IMF member economies (not regional groups)."""
    return set(json.loads(fetch(IMF_API + "countries"))["countries"])


def imf_url(indicator):
    return f"https://www.imf.org/external/datamapper/{indicator}@WEO"


def imf_name(code):
    if code not in IMF_NAMES:
        raise SystemExit(f"add a name for IMF code {code} to data/_lib/dotdata.py")
    return IMF_NAMES[code]


def imf_largest(year, n=30, min_pop_m=None):
    """The `n` largest economies in `year` by GDP in current US dollars (countries only)."""
    gdp = imf("NGDPD")
    members = imf_countries()
    ranked = sorted((c for c in gdp if c in members and year in gdp[c]), key=lambda c: -gdp[c][year])
    return ranked[:n]


def imf_population(year):
    """Population in millions (IMF LP)."""
    lp = imf("LP")
    return {c: v[year] for c, v in lp.items() if year in v}


# ---------------------------------------------------------------- output

def rnd(v, d=0):
    """Round half away from zero; return an int when d == 0."""
    r = round(v + (1e-9 if v >= 0 else -1e-9), d) + 0.0  # + 0.0 turns -0.0 into 0.0
    return int(r) if d == 0 else r


def emit(obj):
    print(json.dumps(obj, indent=1, ensure_ascii=False))
