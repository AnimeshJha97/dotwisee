"""Global average surface temperature, January to November of every year since 1940, Copernicus ERA5 via OWID.

Run: python3 data/hottest-years-2026/fetch.py > data/hottest-years-2026/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

data, _ = owid("monthly-temperature-anomalies", time_col="month")
s = {t: v for (e, t), v in data["temperature_anomaly"].items() if e == "World"}  # °C vs 1991-2020
last = max(s)                        # e.g. "2026-11"
Y, M = int(last[:4]), int(last[5:])
years = sorted({int(t[:4]) for t in s})
# Compare like with like: the average of January..M for every year (2026 is not over yet).
ytd = {y: sum(s[f"{y}-{m:02d}"] for m in range(1, M + 1)) / M for y in years if all(f"{y}-{m:02d}" in s for m in range(1, M + 1))}
full = {y: sum(s[f"{y}-{m:02d}"] for m in range(1, 13)) / 12 for y in years if all(f"{y}-{m:02d}" in s for m in range(1, 13))}
ranked = sorted(ytd, key=lambda y: -ytd[y])
bar = [[str(y), rnd(ytd[y], 2)] for y in ranked[:10]]
line_years = [y for y in years if y in full] + ([Y] if Y not in full else [])
line = {"x": line_years, "series": [{"name": "World", "values": [rnd(full.get(y, ytd.get(y)), 2) for y in line_years]}]}
months = {f"{m:02d}": [rnd(s[f"{Y}-{m:02d}"], 2)] for m in range(1, M + 1)}
emit({"year": Y, "months_covered": M, "bar": bar, "line": line, "facts": {
    "rank_2026": ranked.index(Y) + 1, "ytd_2026": rnd(ytd[Y], 2), "warmest_year": bar[0],
    "top10_years": [y for y, _ in bar], "n_years": len(ytd),
    "ytd_2024": rnd(ytd[2024], 2), "ytd_2025": rnd(ytd[2025], 2), "ytd_2023": rnd(ytd[2023], 2),
    "ytd_1940s_avg": rnd(sum(ytd[y] for y in range(1940, 1950)) / 10, 2),
    "warming_vs_1940s": rnd(ytd[Y] - sum(ytd[y] for y in range(1940, 1950)) / 10, 2),
    "last_month": last, "last_month_anomaly": rnd(s[last], 2),
    "all_top10_since_2015": all(int(y) >= 2015 for y, _ in bar),
}})
