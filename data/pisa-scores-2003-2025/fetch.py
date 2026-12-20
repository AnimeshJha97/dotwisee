"""PISA scores in maths and reading for 15-year-olds, 2003 to 2025, OECD PISA via OWID.

Run: python3 data/pisa-scores-2003-2025/fetch.py > data/pisa-scores-2003-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit, fetch, is_country, latest_year, owid, owid_population, rnd  # noqa: E402

md, codes = owid("pisa-test-score-mean-performance-on-the-mathematics-scale")
m = md[list(md)[0]]
rd, _ = owid("pisa-test-score-mean-performance-on-the-reading-scale")
r = rd[list(rd)[0]]
Y = max(y for (e, y) in m)
ranked = sorted((e for (e, y) in m if y == Y and is_country(e, codes)), key=lambda e: -m[(e, Y)])
bar = [[e, rnd(m[(e, Y)])] for e in ranked[:30]]
rr = sorted((e for (e, y) in r if y == Y and is_country(e, codes)), key=lambda e: -r[(e, Y)])
read = [[e, rnd(r[(e, Y)])] for e in rr[:15]]
OE = "OECD countries"
yrs = sorted({y for (e, y) in m if e == OE} | {y for (e, y) in r if e == OE})
line = {"x": yrs, "series": [{"name": "Maths, OECD average", "values": [rnd(m[(OE, y)]) if (OE, y) in m else None for y in yrs]},
                             {"name": "Reading, OECD average", "values": [rnd(r[(OE, y)]) if (OE, y) in r else None for y in yrs]}]}
emit({"year": Y, "bar": bar, "read": read, "line": line, "facts": {
    "n_countries": len(ranked), "top": bar[0], "second": bar[1], "third": bar[2], "last": [ranked[-1], rnd(m[(ranked[-1], Y)])],
    "oecd_m": rnd(m[(OE, Y)]) if (OE, Y) in m else None, "oecd_m_2018": rnd(m[(OE, 2018)]) if (OE, 2018) in m else None,
    "oecd_m_2012": rnd(m[(OE, 2012)]) if (OE, 2012) in m else None, "oecd_r": rnd(r[(OE, Y)]) if (OE, Y) in r else None,
    "oecd_r_2018": rnd(r[(OE, 2018)]) if (OE, 2018) in r else None, "read_top": read[:3],
    "n_east_asia_top6": sum(1 for e, _ in bar[:6] if e in ("Singapore", "Japan", "South Korea", "Taiwan", "Hong Kong", "Macao", "China")),
    "oecd_years": yrs,
}})
