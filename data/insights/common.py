"""Small helpers shared by the analysis scripts in this folder."""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_lib"))
from dotdata import is_country, owid, owid_population, rnd  # noqa: E402,F401


def col(slug, i=0):
    """First data column of an OWID chart, plus the entity codes."""
    data, codes = owid(slug)
    return list(data.values())[i], codes


def ranked(v, codes, year, d=1, keep=None):
    """[[country, value]...] for one year, highest first."""
    return sorted(([e, rnd(x, d)] for (e, y), x in v.items() if y == year and is_country(e, codes) and (keep is None or e in keep)), key=lambda r: -r[1])


def change(v, codes, a, b, d=1, ratio=False, keep=None):
    """[[country, change, value in a, value in b]...], biggest rise first. ratio=True divides instead of subtracting."""
    rows = []
    for (e, y), x in v.items():
        if y == b and is_country(e, codes) and (e, a) in v and (keep is None or e in keep):
            w = v[(e, a)]
            if ratio and not w:
                continue
            rows.append([e, rnd(x / w if ratio else x - w, d), rnd(w, d), rnd(x, d)])
    return sorted(rows, key=lambda r: -r[1])


def million_plus(year):
    """Countries with at least a million people."""
    return {e for e, p in owid_population(year).items() if p >= 1e6}


def save(slug, obj):
    with open(os.path.join(HERE, "..", slug, "insights.json"), "w") as f:
        json.dump(obj, f, indent=1, ensure_ascii=False)
        f.write("\n")
