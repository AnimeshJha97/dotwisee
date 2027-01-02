"""Silver price in US dollars per troy ounce, 1976-2026: yearly averages of monthly prices, in the dollars of the day
and adjusted for US inflation, plus how many ounces of silver one ounce of gold buys. World Bank Commodity Markets
("Pink Sheet") prices and US BLS consumer prices (CPI-U), read from the open copies kept by DataHub on GitHub.

Run: python3 data/silver-price/fetch.py > data/silver-price/chart.json
"""
import csv
import io
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, rnd  # noqa: E402

RAW = "https://raw.githubusercontent.com/datasets/"
FIRST, LAST = 1976, 2026


def monthly(path, date_col, column):
    """{"YYYY-MM": value} for one column of a monthly CSV, skipping blanks."""
    rows = csv.DictReader(io.StringIO(fetch(RAW + path)))
    return {r[date_col][:7]: float(r[column]) for r in rows if r[column]}


def yearly(series, year):
    vals = [v for m, v in series.items() if m.startswith(f"{year}-")]
    return sum(vals) / len(vals)


silver = monthly("silver-prices/main/data/monthly.csv", "date", "price_usd_per_troy_ounce")
gold = monthly("gold-prices/main/data/monthly.csv", "Date", "Price")
cpi = monthly("cpi-us/main/data/cpiai.csv", "Date", "Index")
silver = {m: v for m, v in silver.items() if FIRST <= int(m[:4]) <= LAST}
last = max(silver)
base = cpi[last]  # fails if the CPI has no figure for the newest silver month

years = list(range(FIRST, LAST + 1))
nominal = {y: yearly(silver, y) for y in years}
real = {y: nominal[y] * base / yearly(cpi, y) for y in years}
# Months without a published CPI (October 2025) are left out of the monthly inflation-adjusted series.
real_m = {m: v * base / cpi[m] for m, v in silver.items() if m in cpi}
ratio_m = {m: gold[m] / v for m, v in silver.items()}
gold_y = {y: yearly({m: v for m, v in gold.items() if m in silver}, y) for y in years}
ratio = {y: gold_y[y] / nominal[y] for y in years}

change = {y: (nominal[y] / nominal[y - 1] - 1) * 100 for y in years[1:]}
peak = max(silver, key=silver.get)
peak80 = max((m for m in silver if m < "2000"), key=silver.get)
beat = min(m for m in silver if m > peak80 and silver[m] > silver[peak80])
low_after = min((m for m in real_m if m > peak80), key=real_m.get)
best = sorted(change, key=lambda y: -change[y])
real_rank = sorted(years, key=lambda y: -real[y])

emit({
    "year": int(last[:4]),
    "last_month": last,
    "top_years": [[str(y), rnd(nominal[y], 1)] for y in sorted(years, key=lambda y: -nominal[y])[:15]],
    "line": {"x": years, "series": [
        {"name": "After inflation", "values": [rnd(real[y], 1) for y in years]},
        {"name": "Price at the time", "values": [rnd(nominal[y], 1) for y in years]}]},
    "ratio": {"x": years, "values": [rnd(ratio[y], 1) for y in years]},
    "top_years_real": [[str(y), rnd(real[y], 1)] for y in real_rank[:5]],
    "best_years": [[str(y), rnd(change[y], 1)] for y in best[:5]],
    "worst_years": [[str(y), rnd(change[y], 1)] for y in best[-5:]],
    "facts": {
        "months_in_last_year": sum(m.startswith(str(LAST)) for m in silver),
        "avg_first": rnd(nominal[FIRST], 2), "avg_last": rnd(nominal[LAST], 2),
        "times_nominal": rnd(nominal[LAST] / nominal[FIRST], 1), "times_real": rnd(real[LAST] / real[FIRST], 1),
        "change_last_pct": rnd(change[LAST], 1),
        "peak": [peak, rnd(silver[peak], 1), rnd(real_m[peak], 1)], "latest": [last, rnd(silver[last], 1)],
        "latest_vs_peak_pct": rnd((silver[last] / silver[peak] - 1) * 100, 1),
        "peak_1980": [peak80, rnd(silver[peak80], 1), rnd(real_m[peak80], 1)],
        "months_above_1980_real": [m for m in real_m if m > peak80 and real_m[m] > real_m[peak80]],
        "first_month_above_1980_nominal": [beat, rnd(silver[beat], 1)],
        "peak_2011": max([m, silver[m]] for m in silver if silver[m] == max(v for k, v in silver.items() if k[:4] == "2011")),
        "next_month_above_2011": min(m for m in silver if m > "2011-12" and silver[m] > max(v for k, v in silver.items() if k[:4] == "2011")),
        "real_low": [low_after, rnd(silver[low_after], 1), rnd(real_m[low_after], 1)],
        "real_fall_from_1980_pct": rnd((real_m[low_after] / real_m[peak80] - 1) * 100, 1),
        "ratio_avg_all_years": rnd(sum(ratio.values()) / len(ratio), 1),
        "ratio_high_year": max([rnd(v, 1), y] for y, v in ratio.items()),
        "ratio_low_year": min([rnd(v, 1), y] for y, v in ratio.items()),
        "ratio_high_month": max([rnd(v, 1), m] for m, v in ratio_m.items()),
        "ratio_low_month": min([rnd(v, 1), m] for m, v in ratio_m.items()),
        "ratio_latest": rnd(ratio_m[last], 1),
        "missing_months": [f"{y}-{m:02d}" for y in years for m in range(1, 13)
                           if f"{y}-{m:02d}" <= last and any(f"{y}-{m:02d}" not in s for s in (silver, gold, cpi))],
    },
})
