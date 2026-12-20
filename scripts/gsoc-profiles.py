"""Build organization profiles from official Google Summer of Code listings.

Run with the directory CSV as the only argument. Optional --program-dir reads
public program API exports named YEAR.json instead of refetching those feeds.
Google's pre-2022 archive has no structured contributor or code fields.
Short edited descriptions and reviewed links in profiles.json are retained
only for the same organization and archive year. Review changes before release.
"""

import argparse
import csv
import html
import json
import re
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import urlopen

BASE = "https://summerofcode.withgoogle.com"
OUTPUT = Path(__file__).resolve().parents[1] / "content/gsoc/profiles.json"
# The directory sometimes uses an earlier name for a renamed Google profile.
ALIASES = {
    (2021, "CiviCRM"): "CiviCRM LLC",
    (2022, "Semi Technologies"): "Weaviate",
    (2022, "Center for Research in Open Source Software (CROSS)"): "UC OSPO",
}


def fetch(url):
    with urlopen(url, timeout=40) as response:
        return json.load(response)


def official_records(year, program_dir):
    archive = fetch(f"{BASE}/api/archive/programs/{year}/organizations/")
    program = []
    if year >= 2022:
        local = program_dir / f"{year}.json" if program_dir else None
        if local and local.is_file():
            program = json.loads(local.read_text(encoding="utf-8"))
        else:
            program = fetch(f"{BASE}/api/program/{year}/organizations/")
    return ({a["slug"]: a for a in archive}, {p["slug"]: p for p in program})


def https(value):
    """Allow public HTTPS links, excluding email, personal credentials and local URLs."""
    value = (value or "").strip()
    if not value.startswith("https://") or re.search(r'[\s<>\\"]|https?://', value[8:]):
        return ""
    url = urlsplit(value)
    if not re.fullmatch(r"(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}", url.netloc):
        return ""
    if url.netloc.lower().endswith((".internal", ".localhost", ".test", ".local")):
        return ""
    return value


def clean(text):
    return " ".join(html.unescape(re.sub(r"<[^>]+>", " ", text or "")).split())


def summary(record):
    text = clean(record["description_html"])
    first = re.split(r"(?<=[.!?])\s+", text, maxsplit=1)[0]
    if (7 <= len(first.split()) <= 22 and len(first) <= 165
            and not re.search(r"[/#@\[\]*]|^(?:We|Our|I)\b", first)):
        return first
    return clean(record["tagline"])


def github_project(url):
    match = re.fullmatch(r"https://(?:www\.)?github\.com/([\w-]+/[\w.-]+)/?", url)
    if not match:
        return ""
    name = match[1].removesuffix(".git")
    if name.split("/")[1].lower() in {"gsoc", ".github", ".", ".."}:
        return ""
    return name


def public_contact(record):
    for channel in ("mailinglist", "chat", "irc"):
        for link in record["contact_links"]:
            url = https(link.get("value") or link.get("url"))
            if url and link["name"].lower().replace(" ", "") == channel:
                return url
    return ""


def profile(row, year, records, previous):
    archive, program = records
    name = row["organization"]
    if row["google_archive"]:
        slug = row["google_archive"].rstrip("/").split("/")[-1]
    else:
        expected = ALIASES.get((year, name), name)
        slug, = (slug for slug, entry in archive.items() if entry["name"] == expected)
    record = archive[slug]
    more = program.get(slug, {})
    source = f"{BASE}/archive/{year}/organizations/{slug}"
    if previous.get("source") != source:
        previous = {}

    logo = https(record["logo_url"])
    if not (logo.startswith(BASE + "/media/")
            or urlsplit(logo).netloc.endswith(".googleusercontent.com")):
        logo = ""
    topics = [clean(tag) for tag in record["tech_tags"] + record["topic_tags"]]
    # Some original archive links now lead to unrelated sites. Keep reviewed
    # replacements for this particular organization and year.
    code = https(previous.get("sourceCode")) or https(more.get("source_code"))
    return {
        "description": previous.get("description") or summary(record),
        "website": https(previous.get("website")) or https(record["website_url"]),
        "contributorUrl": (
            https(previous.get("contributorUrl")) or https(more.get("contributor_guidance_url"))
        ),
        "setupUrl": https(previous.get("setupUrl")),
        "aiUrl": https(previous.get("aiUrl")) or https(more.get("ai_policy_url")),
        "contactUrl": https(previous.get("contactUrl")) or public_contact(record),
        "source": source,
        "year": year,
        "logoUrl": logo,
        "sourceCode": code,
        "repo": github_project(code),
        "topics": list(dict.fromkeys(tag for tag in topics if tag)),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory_csv", type=Path)
    parser.add_argument("--program-dir", type=Path)
    args = parser.parse_args()
    with args.directory_csv.open(encoding="utf-8-sig", newline="") as reader:
        rows = list(csv.DictReader(reader))
    latest = {r["organization"]: max(map(int, r["participation"].split("/"))) for r in rows}
    if not rows or len(latest) != len(rows):
        raise ValueError("Expected one directory entry per organization")
    with ThreadPoolExecutor(max_workers=3) as pool:
        jobs = {y: pool.submit(official_records, y, args.program_dir) for y in set(latest.values())}
        years = {year: response.result() for year, response in jobs.items()}
    previous = json.loads(OUTPUT.read_text(encoding="utf-8")) if OUTPUT.exists() else {}
    result = {}
    for row in rows:
        name = row["organization"]
        year = latest[name]
        result[name] = profile(row, year, years[year], previous.get(name, {}))
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(json.dumps(result, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print("Profiles", len(result))
    for key in next(iter(result.values())):
        print(key, sum(bool(entry[key]) for entry in result.values()))


if __name__ == "__main__":
    main()
