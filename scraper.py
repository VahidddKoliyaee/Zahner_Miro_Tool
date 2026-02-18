"""
Zahner.com Focused Scraper
===========================
Scrapes ONLY:
  - azahner.com/materials  (and all sub-pages)
  - azahner.com/products   (and all sub-pages)
  - azahner.com/capabilities (and all sub-pages)

Usage:
    pip install requests beautifulsoup4 lxml
    python scraper.py

Output: catalog_raw.json
Then run: python convert.py  →  src/data/catalog.ts
"""

import requests
from bs4 import BeautifulSoup
import json
import time
import re
from urllib.parse import urljoin, urlparse

BASE_URL = "https://www.azahner.com"

# ONLY crawl these 3 sections
ALLOWED_PREFIXES = [
    "/materials",
    "/products",
    "/capabilities",
]

session = requests.Session()
session.headers.update({
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
    "Accept-Language": "en-US,en;q=0.9",
})

# ─── Helpers ──────────────────────────────────────────────────────────────────

def get_soup(url: str) -> BeautifulSoup | None:
    try:
        r = session.get(url, timeout=10)
        if r.status_code == 200:
            return BeautifulSoup(r.text, "lxml")
        print(f"  [{r.status_code}] {url}")
        return None
    except Exception as e:
        print(f"  [ERR] {url} — {e}")
        return None


def is_allowed(url: str) -> bool:
    """Only allow URLs under our 3 target sections."""
    path = urlparse(url).path.rstrip("/")
    return any(path.startswith(p) for p in ALLOWED_PREFIXES)


def is_product_page(url: str) -> bool:
    """Only scrape pages that are at least 2 levels deep, e.g. /materials/copper."""
    segments = [s for s in urlparse(url).path.split("/") if s]
    return len(segments) >= 2


def find_links(soup: BeautifulSoup, current_url: str) -> list[str]:
    links = []
    for a in soup.find_all("a", href=True):
        href = a["href"].split("?")[0].split("#")[0]
        if href.startswith("/"):
            href = BASE_URL + href
        elif href.startswith("http") and "azahner.com" not in href:
            continue
        elif not href.startswith("http"):
            href = urljoin(current_url, href)

        if "azahner.com" in href and is_allowed(href):
            links.append(href)
    return list(set(links))


def extract_keywords(text: str) -> list[str]:
    terms = [
        # Materials
        "aluminum", "aluminium", "copper", "stainless steel", "zinc", "brass",
        "bronze", "titanium", "corten", "cor-ten", "weathering steel", "composite",
        # Finishes
        "mirror", "polished", "brushed", "anodized", "pvdf", "powder coat",
        "patina", "verdigris", "bead blast", "perforated", "embossed", "textured",
        "angel hair", "repousse",
        # Applications
        "facade", "cladding", "roofing", "wall", "ceiling", "canopy", "panel",
        "screen", "louver", "railing", "interior", "exterior",
        # Geometry
        "curved", "curvature", "double curvature", "complex geometry", "freeform",
        "parametric", "sculptural", "flat", "profiled",
        # Properties
        "lightweight", "durable", "corrosion resistant", "antimicrobial",
        "recyclable", "low maintenance", "self-healing", "coastal", "marine",
        # Systems
        "zepps", "imagewall", "mesh", "wire mesh", "expanded metal",
        "tensile", "rainscreen", "louver",
    ]
    lower = text.lower()
    return list({t for t in terms if t in lower})


def classify_type(url: str) -> str:
    path = url.lower()
    if "/systems" in path or "zepps" in path or "imagewall" in path:
        return "system"
    if "/surfaces" in path or "/finishes" in path or "/patina" in path:
        return "surface"
    if "/capabilities" in path:
        return "system"
    return "material"


def scrape_page(url: str) -> dict | None:
    soup = get_soup(url)
    if not soup:
        return None

    # Remove nav/footer noise
    for tag in soup(["script", "style", "nav", "footer", "header"]):
        tag.decompose()

    # Name
    name = ""
    for sel in ["h1", ".page-title", ".hero-title", "h2"]:
        el = soup.select_one(sel)
        if el:
            name = el.get_text(strip=True)
            if name:
                break
    if not name or len(name) < 2 or len(name) > 100:
        return None

    # Description — meta first, then first real paragraph
    description = ""
    meta = soup.find("meta", attrs={"name": "description"})
    if meta and meta.get("content"):
        description = meta["content"].strip()
    if len(description) < 60:
        for p in soup.find_all("p"):
            t = p.get_text(strip=True)
            if len(t) > 80:
                description = t
                break
    description = description[:500]

    if len(description) < 30:
        return None

    # Tagline
    tagline = description.split(".")[0].strip()[:120]

    # Keywords from full page text
    full_text = soup.get_text(separator=" ", strip=True)
    keywords = extract_keywords(f"{name} {description} {full_text}")
    name_words = re.findall(r'\b[a-z]{3,}\b', name.lower())
    keywords = list(set(keywords + name_words))

    # Tags (short subset)
    tags = keywords[:5]

    item_id = f"{classify_type(url)[:3]}-{re.sub(r'[^a-z0-9]', '-', name.lower())[:30].strip('-')}"

    return {
        "id": item_id,
        "type": classify_type(url),
        "name": name,
        "tagline": tagline,
        "description": description,
        "url": url,
        "keywords": keywords,
        "tags": tags,
    }


# ─── Main ─────────────────────────────────────────────────────────────────────

def main():
    print("=" * 55)
    print("Zahner Focused Scraper (materials / products / capabilities)")
    print("=" * 55)

    # Seed with the 3 section index pages
    seeds = [BASE_URL + p for p in ALLOWED_PREFIXES]
    to_visit = seeds[:]
    visited = set()
    items = []

    while to_visit:
        url = to_visit.pop(0)
        if url in visited:
            continue
        visited.add(url)

        print(f"\n→ {url}")
        soup = get_soup(url)
        if not soup:
            continue

        # Discover more links within allowed sections
        for link in find_links(soup, url):
            if link not in visited and link not in to_visit:
                to_visit.append(link)

        # Scrape as product if deep enough
        if is_product_page(url):
            item = scrape_page(url)
            if item:
                # No duplicates
                if not any(i["url"] == item["url"] for i in items):
                    items.append(item)
                    print(f"  ✓ {item['name']} ({item['type']})")

        time.sleep(0.5)  # polite delay

    print(f"\n{'=' * 55}")
    print(f"Done — {len(items)} items scraped")

    # Save
    with open("catalog_raw.json", "w", encoding="utf-8") as f:
        json.dump(items, f, indent=2, ensure_ascii=False)
    print("Saved → catalog_raw.json")
    print("Next:  python convert.py")


if __name__ == "__main__":
    main()
