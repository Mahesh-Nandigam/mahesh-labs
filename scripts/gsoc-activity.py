"""Prepare a candidate GSoC activity snapshot using an authenticated GitHub CLI.

Run from website with a new output path, for example
    python3 scripts/gsoc-activity.py candidate.json --slug api-dash beeware-project

Omit --slug to refresh all verified GitHub project samples, including repository
choices. Review mirrors, unverified entries and other hosts separately.
Commit and pull request windows are fixed. Open issues,
references, team affiliations and repository settings reflect the time of
the request. An open PR reference does not necessarily mean an issue is taken.
"""

import argparse
import json
import re
import subprocess
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

SNAPSHOT = Path(__file__).resolve().parents[1] / "content/gsoc/activity.json"
PROJECT = re.compile(r"https://github\.com/([\w-]+/[\w.-]+)/?", re.ASCII)
ACTIVE_FROM = "2026-09-21"
COMMITS_FROM = "2026-11-20T00:00:00Z"
COMMITS_UNTIL = "2026-12-19T23:59:59Z"
PRS_FROM, PRS_UNTIL = "2026-11-19", "2026-12-11"
TEAM = {"OWNER", "MEMBER", "COLLABORATOR"}
AUTOMATION = re.compile(
    r"bot$|\[bot\]$|^(?:rocketchat-github-ci|github-actions|copilot|dependabot|"
    r"renovate|claude|coveralls|claassistant|huggingfacedocbuilderdev|codecov|"
    r"cla-assistant|k8s-ci-robot|actions-user)$", re.I
)

# Never request comment text or issue titles. Logins are used in memory only.
FIELDS = """
fragment Activity on Repository {
  nameWithOwner visibility isArchived isDisabled hasIssuesEnabled
  defaultBranchRef { target { ... on Commit {
    newest: history(first: 1, until: $until) { nodes { committedDate url } }
    period: history(first: 1, since: $since, until: $until) { totalCount }
  } } }
  issues(first: 30, states: OPEN, orderBy: {field: CREATED_AT, direction: DESC}) {
    nodes {
      number assignees(first: 1) { totalCount }
      closedByPullRequestsReferences(first: 10) { nodes { ...Reference } }
      timelineItems(last: 25, itemTypes: [CROSS_REFERENCED_EVENT]) {
        nodes { ... on CrossReferencedEvent { source { ...Reference } } }
      }
    }
  }
}
fragment Reference on PullRequest { state repository { visibility } }
fragment Changes on PullRequest {
  number createdAt mergedAt authorAssociation author { login __typename }
  comments(first: 12) {
    nodes { createdAt authorAssociation author { login __typename } }
  }
  reviews(first: 10) {
    nodes { submittedAt state authorAssociation author { login __typename } }
  }
}
"""


def graphql(query, **variables):
    process = subprocess.run(
        ["gh", "api", "graphql", "--hostname", "github.com", "--input", "-"],
        input=json.dumps({"query": query, "variables": variables}),
        text=True, capture_output=True, timeout=65,
    )
    # Neither the raw response nor gh diagnostics belong in the public dataset.
    if process.returncode:
        raise RuntimeError("GitHub query failed. Check gh authentication and API availability.")
    result = json.loads(process.stdout)
    if result.get("errors") or not result.get("data"):
        raise RuntimeError("GitHub returned incomplete data.")
    if result["data"]["rateLimit"]["remaining"] < 200:
        raise RuntimeError("GitHub quota is low. Retry after the rate limit resets.")
    return result["data"]


def utc(stamp):
    return datetime.fromisoformat(stamp.replace("Z", "+00:00")).astimezone(timezone.utc)


def human(item):
    author = item["author"]
    return author and author["__typename"] == "User" and not AUTOMATION.search(author["login"])


def within_week(start, stamp):
    return stamp and timedelta(0) <= utc(stamp) - start <= timedelta(days=7)


def replied(pr, start):
    for event in pr["comments"]["nodes"] + pr["reviews"]["nodes"]:
        if (human(event) and event["authorAssociation"] in TEAM
                and event["author"]["login"] != pr["author"]["login"]
                and event.get("state") != "PENDING"
                and within_week(start, event.get("submittedAt", event.get("createdAt")))):
            return True
    return False


def linked(issue):
    references = issue["closedByPullRequestsReferences"]["nodes"]
    sources = [event["source"] for event in issue["timelineItems"]["nodes"] if event]
    return any(ref and ref.get("state") == "OPEN" and ref["repository"]["visibility"] == "PUBLIC"
               for ref in references + sources)


def measures(search, issues):
    prs, replies, merged = [], [], []
    for pr in search["nodes"]:
        start = utc(pr["createdAt"])
        if not PRS_FROM <= start.date().isoformat() <= PRS_UNTIL:
            raise ValueError("Pull request outside the study window.")
        if not human(pr) or pr["authorAssociation"] in TEAM:
            continue
        prs.append(pr["number"])
        if replied(pr, start):
            replies.append(pr["number"])
        if within_week(start, pr["mergedAt"]):
            merged.append(pr["number"])
    free = [issue for issue in issues if issue["assignees"]["totalCount"] == 0]
    return {
        "found": search["issueCount"], "screened": len(search["nodes"]),
        "prs": prs, "replies": replies, "merged": merged, "issues": len(issues),
        "free": [issue["number"] for issue in free],
        "linked": [issue["number"] for issue in free if linked(issue)],
    }


def check_public(repo, project):
    if not repo or repo["visibility"] != "PUBLIC" or repo["nameWithOwner"].lower() != project.lower():
        raise ValueError(f"Review missing, nonpublic or renamed repository {project}.")


def refresh_batch(projects):
    # Names come exclusively from full GitHub URLs matched by PROJECT.
    repos, searches = [], []
    for i, project in enumerate(projects):
        owner, name = project.split("/")
        repos.append(f'r{i}: repository(owner: "{owner}", name: "{name}")')
        term = f"repo:{project} is:public is:pr created:{PRS_FROM}..{PRS_UNTIL} sort:created-desc"
        searches.append(f'p{i}: search(query: "{term}", type: ISSUE, first: 40) '
                        '{ issueCount nodes { ...Changes } }')

    # Check visibility before sampling, even if the CLI can access private repos.
    check = " ".join(repo + " { nameWithOwner visibility }" for repo in repos)
    public = graphql("query { " + check + " rateLimit { remaining } }")
    for i, project in enumerate(projects):
        check_public(public[f"r{i}"], project)

    fields = " ".join(repo + " { ...Activity }" for repo in repos)
    data = graphql(
        "query($since: GitTimestamp!, $until: GitTimestamp!) { "
        + fields + " " + " ".join(searches) + " rateLimit { remaining } } " + FIELDS,
        since=COMMITS_FROM, until=COMMITS_UNTIL,
    )
    for i, project in enumerate(projects):
        repo = data[f"r{i}"]
        check_public(repo, project)
        branch = repo["defaultBranchRef"]
        if not branch or not branch["target"]["newest"]["nodes"]:
            raise ValueError(f"No default branch commit by the cutoff for {project}.")
        head = branch["target"]
        commit = head["newest"]["nodes"][0]
        last = utc(commit["committedDate"]).date().isoformat()
        if repo["isArchived"] or repo["isDisabled"] or last < ACTIVE_FROM:
            raise ValueError(f"Recheck {project} before publishing or mark it unverified.")
        yield project, {
            "archived": False,
            "last": last,
            "evidence": commit["url"], "commits": head["period"]["totalCount"],
            "tracker": repo["hasIssuesEnabled"],
            "sample": measures(data[f"p{i}"], repo["issues"]["nodes"]),
        }


def refresh(records, slugs):
    by_project = {}
    for slug in slugs:
        if slug not in records:
            raise ValueError(f"Unknown organization slug {slug}.")
        primary = records[slug]
        for record in [primary, *primary.get("choices", {}).values()]:
            if not record["verified"] or record["scope"] == "Mirror":
                continue
            match = PROJECT.fullmatch(record["url"])
            if not match:
                if record["url"].startswith("https://github.com/"):
                    raise ValueError(f"Expected a GitHub repository URL for {slug}.")
                continue
            if match[1] != record["project"]:
                raise ValueError(f"Repository name and URL disagree for {slug}.")
            by_project.setdefault(match[1], []).append(record)

    # Keep the nested GraphQL connections small and reuse shared samples.
    projects = list(by_project)
    for offset in range(0, len(projects), 3):
        if offset:
            time.sleep(0.4)
        batch = projects[offset:offset + 3]
        print(f"Refreshing {', '.join(batch)}", flush=True)
        for project, fields in refresh_batch(batch):
            for record in by_project[project]:
                record.update(fields)
    return len(projects)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("output", type=Path, help="New candidate JSON path")
    parser.add_argument("--slug", nargs="+", action="extend", help="Refresh only these slugs")
    args = parser.parse_args()
    if not args.output.parent.is_dir():
        parser.error("Choose an existing directory for the candidate.")
    if args.output.exists() or args.output.resolve() == SNAPSHOT.resolve():
        parser.error("Choose a new output file. Existing files cannot be overwritten.")
    try:
        records = json.loads(SNAPSHOT.read_text(encoding="utf-8"))
        count = refresh(records, args.slug or records.keys())
        # Create the candidate only after every requested sample succeeds.
        with args.output.open("x", encoding="utf-8") as output:
            json.dump(records, output, indent=2, ensure_ascii=False)
            output.write("\n")
    except (OSError, subprocess.TimeoutExpired, RuntimeError, KeyError, TypeError, ValueError) as exc:
        parser.exit(1, f"Activity refresh failed. {exc}\n")
    print(f"Refreshed {count} repositories. Review {args.output} before publication.")


if __name__ == "__main__":
    main()
