"""
Convert catalog_raw.json → src/data/catalog_scraped.json
=========================================================
Run after scraper.py:
    python convert.py

The scraped items are saved as a separate JSON file.
catalog.ts automatically merges them with the hand-curated items,
so the curated data is never lost or overwritten.
"""

import json
import re
import sys
from pathlib import Path

raw_path = Path("catalog_raw.json")
if not raw_path.exists():
    print("ERROR: catalog_raw.json not found. Run scraper.py first.")
    sys.exit(1)

with open(raw_path, encoding="utf-8") as f:
    items = json.load(f)

print(f"Loaded {len(items)} scraped items")

# Deduplicate by name
seen_names = set()
deduped = []
for item in items:
    key = item["name"].lower().strip()
    if key not in seen_names and len(item.get("name", "")) > 2:
        seen_names.add(key)
        deduped.append(item)

print(f"After dedup: {len(deduped)} items")

# Ensure unique IDs
seen_ids: set[str] = set()
for item in deduped:
    base_id = item.get("id", f"item-{re.sub(r'[^a-z0-9]', '-', item['name'].lower())[:20]}")
    uid = base_id
    counter = 1
    while uid in seen_ids:
        uid = f"{base_id}-{counter}"
        counter += 1
    item["id"] = uid
    seen_ids.add(uid)

# Write to src/data/catalog_scraped.json
out_path = Path("src/data/catalog_scraped.json")
out_path.parent.mkdir(parents=True, exist_ok=True)
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(deduped, f, indent=2, ensure_ascii=False)

print(f"\nSaved → {out_path}")
print(f"Total scraped items: {len(deduped)}")
print("\nBreakdown by type:")
for t in ["material", "system", "surface"]:
    count = sum(1 for i in deduped if i.get("type") == t)
    print(f"  {t}: {count}")

print("\nDone! Restart npm start to see scraped items merged into the catalog.")
