"""Large-scale AI models by country, from Epoch AI's own CSV (CC BY 4.0).

Download the large-scale models CSV from https://epoch.ai/data/ai-models, then run:
  python3 data/ai-models-by-country/count.py path/to/large_scale_ai_models.csv 2026-12-17 \
    > data/ai-models-by-country/chart.json

A model built jointly by several countries counts once for each of them.
Epoch AI also uses "Multinational" as a country; it is not one, so it is left out.
"""
import csv
import json
import sys
from collections import Counter

path, cutoff = sys.argv[1], sys.argv[2]
last = int(cutoff[:4])
NAMES = {
    "United States of America": "United States",
    "Korea (Republic of)": "South Korea",
    "United Kingdom of Great Britain and Northern Ireland": "United Kingdom",
    "Russian Federation": "Russia",
}

models = []
with open(path, encoding="utf-8-sig", newline="") as f:
    for row in csv.DictReader(f):
        date = (row["Publication date"] or "").strip()
        countries = {c.strip() for c in (row["Country (of organization)"] or "").split(",")} - {"", "Multinational"}
        if date and date <= cutoff:
            models.append((date, {NAMES.get(c, c) for c in countries}))


def counts(until):
    return Counter(c for d, cs in models if d <= until for c in cs)


now = counts(cutoff)
top = [c for c, _ in now.most_common(4)]
years = list(range(2019, last + 1))
ends = [cutoff if y == last else f"{y}-12-31" for y in years]
known = [cs for _, cs in models if cs]
json.dump({
    "asOf": cutoff,
    "year": last,
    "bar": sorted(([c, n] for c, n in now.items()), key=lambda r: (-r[1], r[0])),
    "line": {"x": years, "series": [{"name": c, "values": [counts(e)[c] for e in ends]} for c in top]},
    "facts": {
        "models": len(models),
        "withCountry": len(known),
        "usOrChina": sum(1 for cs in known if cs & {"United States", "China"}),
        "usAndChina": sum(1 for cs in known if {"United States", "China"} <= cs),
        "joint": sum(1 for cs in known if len(cs) > 1),
    },
}, sys.stdout, indent=1, ensure_ascii=False)
