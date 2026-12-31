"""How new is the data in an Our World in Data chart? Run this before choosing a source (docs/DAILY_TASK.md §2.0).

    python3 data/_lib/newest.py share-of-women-in-parliament annual-area-burnt-by-wildfires

For every column it prints the newest period up to today and how many countries have it. "OK" means at least 20
countries (or the world) have data for the current year.
"""
import csv
import io
import sys
from collections import defaultdict
from datetime import date

sys.dont_write_bytecode = True
from dotdata import fetch, owid_url  # noqa: E402

TIME_COLS = ("year", "month", "day", "date", "week", "quarter")
MIN_COUNTRIES = 20


def newest(slug, today=None):
    """[(column, newest period, countries with it, has world, reaches this year)] for one OWID chart."""
    today = today or date.today()
    rows = list(csv.DictReader(io.StringIO(fetch(f"{owid_url(slug)}.csv?v=1&csvType=full&useColumnShortNames=true", 2))))
    tcol = next((c for c in rows[0] if c.lower() in TIME_COLS), None)
    if tcol is None:
        raise ValueError(f"no time column in {list(rows[0])}")
    out = []
    for c in rows[0]:
        if c in ("entity", "code", tcol, "owid_region"):
            continue
        seen = defaultdict(set)
        for r in rows:
            # ISO text sorts by date, so cutting both sides to the same length drops future (projected) periods.
            if r[c] and r[tcol] <= today.isoformat()[: len(r[tcol])]:
                seen[r[tcol]].add(r["entity"] if len(r.get("code") or "") != 3 else "=" + r["entity"])
        if not seen:
            continue
        t = max(seen, key=lambda p: (int(p[:4]), p))
        n = sum(1 for e in seen[t] if e.startswith("="))
        world = "World" in seen[t]
        out.append((c, t, n, world, t[:4] == str(today.year) and (n >= MIN_COUNTRIES or world)))
    return out


if __name__ == "__main__":
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    for s in sys.argv[1:]:
        try:
            for col, t, n, world, ok in newest(s):
                print(f"{'OK     ' if ok else 'TOO OLD'} {s}: {col}: {t}, {n} countries{' + world' if world else ''}")
        except Exception as e:  # noqa: BLE001 - report and go on to the next chart
            print(f"ERROR   {s}: {e}")
