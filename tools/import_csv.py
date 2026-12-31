"""Validate the FileSure CSV and regenerate the browser dataset."""
import csv
import json
from datetime import date
from pathlib import Path

root = Path(__file__).resolve().parents[1]
with (root / "data/companies.csv").open(encoding="utf-8-sig", newline="") as stream:
    rows = list(csv.DictReader(stream))
required = {"name", "company_number", "state", "status", "incorporated", "paid_up_capital_inr", "old_name"}
if len(rows) != 600 or required - rows[0].keys():
    raise ValueError("Expected the seven assignment columns and 600 records")
if len({row["company_number"] for row in rows}) != len(rows):
    raise ValueError("Duplicate company number")
for row in rows:
    if any(not row[key].strip() for key in required - {"old_name"}):
        raise ValueError("Missing required value")
    date.fromisoformat(row["incorporated"])
    int(row["paid_up_capital_inr"])
output = root / "dist/data.js"
temp = output.with_suffix(".tmp")
temp.write_text("globalThis.companies = " + json.dumps(rows, ensure_ascii=True) + ";\n", encoding="utf-8")
temp.replace(output)
