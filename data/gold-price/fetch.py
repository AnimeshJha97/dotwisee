"""Gold price in US dollars per troy ounce, 1976-2026: yearly averages of monthly prices, in the dollars of the day
and adjusted for US inflation. World Bank Commodity Markets ("Pink Sheet") prices and US BLS consumer prices (CPI-U),
both read from the open copies kept by DataHub on GitHub.

Run: python3 data/gold-price/fetch.py > data/gold-price/chart.json
"""
import csv
import io
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, rnd  # noqa: E402

RAW = "https://raw.githubusercontent.com/datasets/"
FIRST, LAST = 1976, 2026


def monthly(path, column):
    """{"YYYY-MM": value} for one column of a monthly CSV, skipping blanks."""
    rows = csv.DictReader(io.StringIO(fetch(RAW + path)))
    return {r["Date"][:7]: float(r[column]) for r in rows if r[column]}


def yearly(series, year):
    vals = [v for m, v in series.items() if m.startswith(f"{year}-")]
    return sum(vals) / len(vals)


gold = monthly("gold-prices/main/data/monthly.csv", "Price")
cpi = monthly("cpi-us/main/data/cpiai.csv", "Index")
gold = {m: v for m, v in gold.items() if FIRST <= int(m[:4]) <= LAST}
last = max(gold)
base = cpi[last]  # fails if the CPI has no figure for the newest gold month

years = list(range(FIRST, LAST + 1))
nominal = {y: yearly(gold, y) for y in years}
real = {y: nominal[y] * base / yearly(cpi, y) for y in years}
# Months without a published CPI (October 2025) are left out of the monthly inflation-adjusted series.
real_m = {m: v * base / cpi[m] for m, v in gold.items() if m in cpi}

change = {y: (nominal[y] / nominal[y - 1] - 1) * 100 for y in years[1:]}
peak = max(gold, key=gold.get)
peak80 = max((m for m in real_m if m < "2000"), key=real_m.get)
low_after = min((m for m in real_m if m > peak80), key=real_m.get)
beat = min(m for m in real_m if m > peak80 and real_m[m] > real_m[peak80])
best = sorted(change, key=lambda y: -change[y])

emit({
    "year": int(last[:4]),
    "last_month": last,
    "top_years": [[str(y), rnd(nominal[y])] for y in sorted(years, key=lambda y: -nominal[y])[:15]],
    "line": {"x": years, "series": [
        {"name": "After inflation", "values": [rnd(real[y]) for y in years]},
        {"name": "Price at the time", "values": [rnd(nominal[y]) for y in years]}]},
    "best_years": [[str(y), rnd(change[y], 1)] for y in best[:5]],
    "worst_years": [[str(y), rnd(change[y], 1)] for y in best[-5:]],
    "facts": {
        "months_in_last_year": sum(m.startswith(str(LAST)) for m in gold),
        "avg_first": rnd(nominal[FIRST]), "avg_last": rnd(nominal[LAST]),
        "times_nominal": rnd(nominal[LAST] / nominal[FIRST], 1), "times_real": rnd(real[LAST] / real[FIRST], 1),
        "change_last_pct": rnd(change[LAST], 1), "times_since_2015": rnd(nominal[LAST] / nominal[2015], 1),
        "peak": [peak, rnd(gold[peak])], "latest": [last, rnd(gold[last])],
        "latest_vs_peak_pct": rnd((gold[last] / gold[peak] - 1) * 100, 1),
        "peak_1980": [peak80, rnd(gold[peak80]), rnd(real_m[peak80])],
        "real_low": [low_after, rnd(gold[low_after]), rnd(real_m[low_after])],
        "real_fall_from_1980_pct": rnd((real_m[low_after] / real_m[peak80] - 1) * 100, 1),
        "first_month_above_1980_real": [beat, rnd(gold[beat]), rnd(real_m[beat])],
        "falling_years": sum(c < 0 for c in change.values()), "years_compared": len(change),
        "missing_months": [f"{y}-{m:02d}" for y in years for m in range(1, 13)
                           if f"{y}-{m:02d}" <= last and (f"{y}-{m:02d}" not in gold or f"{y}-{m:02d}" not in cpi)],
        "cpi_jan_1980": cpi["1980-01"],
    },
})
