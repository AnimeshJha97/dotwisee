"""Solar power's share of electricity by country over the latest 12 months, Ember monthly data via OWID.

Run: python3 data/solar-share-of-electricity-2025/fetch.py > data/solar-share-of-electricity-2025/chart.json
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "_lib"))
from dotdata import emit  # noqa: E402
from ember import share_report  # noqa: E402

emit(share_report("solar", only_users=False))
