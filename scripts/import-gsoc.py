"""Rebuild the public directory from the four CSV tables of the Dec 19 snapshot.

Run with python3 scripts/import-gsoc.py <snapshot-directory>. Only the selected
public fields below belong in the build. No directories are copied or served.
"""
import csv
import json
import re
import sys
from pathlib import Path
from urllib.parse import urlsplit
from unicodedata import normalize

source = Path(sys.argv[1])
target = Path(__file__).resolve().parents[1] / 'content' / 'gsoc'
target.mkdir(exist_ok=True)


def rows(file):
    with (source / file).open(encoding="utf-8-sig") as stream:
        yield from csv.DictReader(stream)


def write(file, data):
    (target / (file + '.json')).write_text(json.dumps(
        data, ensure_ascii=False, indent=2) + '\n')


def link(value):
    url = urlsplit(value.strip())
    if url.scheme != 'https' or not url.hostname or url.username:
        return ''
    return url.geturl()


def slugify(directory):
    name = urlsplit(directory).path.strip('/').split('/')[-1].lower()
    name = normalize("NFKD", name).encode("ascii", "ignore").decode()
    return re.sub('[^a-z0-9]+', '-', name.replace('+', 'plus').replace('#', 'sharp')).strip('-')


def split(text):
    return [x.strip() for x in text.split(' / ') if x.strip()]


# Keep historical links for attribution. Use the current locations publicly.
moved = {
    "https://github.com/sugarlabs/GSoC/blob/master/Ideas-2026.md":
        "https://github.com/sugarlabs/GSoC/blob/master/archives/Ideas-2026.md",
    "https://github.com/AOSSIE-Org/Info/blob/main/GSoC-Ideas/2026/index.md":
        "https://github.com/AOSSIE-Org/Info/blob/main/Programs/GoogleSummerOfCode/2026/Ideas.md",
    "https://github.com/AOSSIE-Org/Info/blob/main/GoogleSummerOfCode.md":
        "https://github.com/AOSSIE-Org/Info/blob/main/Programs/GoogleSummerOfCode/GoogleSummerOfCode.md"
}

orgs = {}
for row in rows('organizations.csv'):
    slug = slugify(row['directory'])
    orgs[row['organization']] = {
        'slug': slug, 'name': row['organization'],
        'years': [int(y) for y in split(row['participation'])],
        'category': row['category'], 'tags': split(row['tags']),
        'matches': split(row['stack_matches']),
        'status': row['signal'] if row['source_2027'] else '',
        'update': row['signal_context'] if row['source_2027'] else '',
        'evidence': link(row['source_2027']),
        **{key: link(moved.get(row[col], row[col])) for key, col in [
            ('archive', 'google_archive'), ('directory', 'directory'),
            ('ideas', 'ideas_2026'), ('contribute', 'contributor_link_2026')]}
    }
# Rechecked 20 Dec against the organizations' public announcements.
orgs['Alaska'].update(
    status='Preparing',
    update='Alaska has published 2027 plans and a contributor guide. Check the ideas and mentor information for your chosen project.',
    evidence='https://github.com/uaanchorage/GSoC')
orgs['Processing Foundation'].update(
    status='Preparing',
    update='The foundation is preparing an application. Check the AI rules for each project and keep review requests in public channels.',
    evidence='https://discourse.processing.org/t/gsoc-2027-application-in-progress/50118')
assert len({o['slug'] for o in orgs.values()}) == len(orgs) == 519
assert all(o['slug'] and o['directory'] for o in orgs.values())
write('organizations', list(orgs.values()))

projects = {}
for row in rows('projects-2026.csv'):
    key = orgs[row['organization']]['slug']
    projects.setdefault(key, []).append({
        'title': row['project'], 'url': link(row['archive']),
        'work': link(row['work_product']), 'tags': split(row['technology'])[:6]})
assert sum(map(len, projects.values())) == 1096
write('projects', projects)

repos = {}
for row in rows('repositories.csv'):
    if row['organization_context'] not in orgs:
        continue  # Do not promote practice-only repos to GSoC organizations.
    key = orgs[row['organization_context']]['slug']
    def count(col):
        return int(row[col]) if row[col] else None
    repos.setdefault(key, []).append({
        'repo': row['repository'], 'stack': row['stack'], 'ai': row['ai_status'],
        'note': row['ai_note'], 'rules': link(row['policy_or_start_here']),
        'approach': row['lead'], 'reference': link(row['lead_source']),
        'other': link(row['other_reference']),
        'prs': count('outside_prs_eligible'), 'replies': count('team_reply_7d'),
        'merged': count('merged_7d'), 'sample': count('issues_sample'),
        'unassigned': count('unassigned'), 'linked': count('unassigned_with_open_pr_reference'),
        'prUrl': link(row['prs']), 'issuesUrl': link(row['issues']),
        'observed': row['observed_utc']
    })
write('repositories', repos)

issues = list(rows('evidence/issue-checks.csv'))
unassigned = [i for i in issues if i['assigned'] == '0']
assert (len(issues), len(unassigned), sum(bool(i['open_pr_refs']) for i in unassigned)) == (1739, 1469, 818)
print(len(orgs), 'entries,', len(projects), 'organizations with passed projects,',
      sum(map(len, repos.values())), 'repositories from', len(repos), 'directory entries')
