"""Central bank policy interest rates, December 2026: the newest rate, the change on a year earlier, and year-end rates
since 2000 for four big central banks. Bank for International Settlements (BIS) central bank policy rates, read from
the open copy kept by DataHub on GitHub.

Run: python3 data/interest-rates-by-country-2026/fetch.py > data/interest-rates-by-country-2026/chart.json
"""
import csv
import io
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, rnd  # noqa: E402

RAW = "https://raw.githubusercontent.com/datasets/central-bank-policy-rates/main/data/"
NAMES = {"Hong Kong SAR": "Hong Kong", "Korea": "South Korea", "Türkiye": "Turkey"}
LINES = [("US", "United States"), ("XM", "Euro area"), ("GB", "United Kingdom"), ("JP", "Japan")]

rows = list(csv.DictReader(io.StringIO(fetch(RAW + "latest.csv"))))
monthly = {(r["country_code"], r["date"][:7]): float(r["rate"])
           for r in csv.DictReader(io.StringIO(fetch(RAW + "monthly.csv"))) if r["rate"]}
newest = max(r["date"] for r in rows)
month, year = newest[:7], int(newest[:4])
stale = {NAMES.get(r["country"], r["country"]): r["date"] for r in rows if r["date"][:7] != month}
rows = [r for r in rows if r["date"][:7] == month]

rate = {NAMES.get(r["country"], r["country"]): float(r["rate"]) for r in rows}
before = {NAMES.get(r["country"], r["country"]): float(r["rate_year_earlier"]) for r in rows}
moved = {c: rnd(rate[c] - before[c], 3) for c in rate}
order = sorted(rate, key=lambda c: (-rate[c], c))


def year_end(code, name, y):
    """December rate of year y (the newest daily rate this year); None where the BIS has none (Japan had no target)."""
    return rate[name] if y == year else monthly.get((code, f"{y}-12"))


years = list(range(2000, year + 1))
ups = sorted((c for c in moved if moved[c] > 0), key=lambda c: (-moved[c], c))
downs = sorted((c for c in moved if moved[c] < 0), key=lambda c: (moved[c], c))
vals = sorted(rate.values())

emit({
    "year": year,
    "newest_day": newest,
    "ranking": [[c, rate[c]] for c in order],
    "not_reported_this_month": stale,
    "rises": [[c, moved[c]] for c in ups[:12]],
    "cuts": [[c, moved[c]] for c in downs],
    "line": {"x": years, "series": [{"name": n, "values": [year_end(k, n, y) for y in years]} for k, n in LINES]},
    "facts": {
        "banks": len(rate), "raised": len(ups), "cut": len(downs), "same": sorted(c for c in moved if not moved[c]),
        "median": vals[len(vals) // 2] if len(vals) % 2 else (vals[len(vals) // 2 - 1] + vals[len(vals) // 2]) / 2,
        "ten_or_more": [c for c in order if rate[c] >= 10], "two_or_less": [c for c in order if rate[c] <= 2],
        "year_earlier": {c: before[c] for c in order},
        "last_change": {NAMES.get(r["country"], r["country"]): r["last_change"] for r in rows},
        "japan_months_at_or_above_now": max((m for (c, m), v in monthly.items() if c == "JP" and v >= rate["Japan"] and m < f"{year}-01"), default=None),
    },
})
