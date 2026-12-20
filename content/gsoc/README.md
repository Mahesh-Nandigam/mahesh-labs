# Maintaining the GSoC directory

The page uses a reviewed snapshot. It makes no live GitHub or Google API calls. Organization logos load from the public archive and saved lists stay in the browser.

## Updating the snapshot

Run these commands from the website directory with a public snapshot folder containing the three directory CSVs and the issue evidence CSV.

```sh
python3 scripts/import-gsoc.py "$SNAPSHOT"
python3 scripts/gsoc-profiles.py "$SNAPSHOT/organizations.csv"
npm run check
npm run build
```

Keep the input folder outside the website. The first importer selects public fields and checks the expected counts for December 19, 2026. It also applies the dated Processing Foundation and Alaska corrections. The second importer uses the latest matching Google archive year and preserves editorial summaries and reviewed links for the same record. Its optional `--program-dir` takes a directory of public programs named by year.

Review the diff. The public inputs can include stale URLs, historical program rules and organizations that changed names. Preserve the distinction between plans, restrictions, uncertain participation and official acceptance. When Google publishes the list, check each organization against it and update statuses, dates, UI copy and snapshot assertions together.

## Editorial content

- `guides.json` contains project-specific preparation, development, AI and contact notes. Make each repository match the corresponding setup or activity record.
- `starting.json` covers a single starting point, source, steps and first exercise. If an exercise assumes a tool is installed, include its preparation in the steps and link separate installation instructions in `installUrl`. Where relevant, include the example repository, its contribution guide and any narrower project policy. Keep the organization-wide rules separate.
- `kind` on each guide or starting point controls the directory label and filter. Use `local` for setup on the reader’s device, `browser` for a web exercise, `orientation` for a guided introduction and `archive` for a historical walkthrough. Only the first two count as hands-on setup. An archive label describes the available guide, without implying the organization has closed.
- `setup.json` identifies repositories, local setup steps and documentation. Give each repository a distinct `firstStep` exercise unless the same repository has a full guide. Check commands against the active branch. Use backticks for inline commands.
- `additional.json` records the second review of all 234 entries that originally lacked a local setup. Keep existing exercises and their source links. Mark local website previews and documentation builds with `target`. For restricted access, unavailable builds and retired projects, describe the limitation and give a public exercise. Browser exercises can also be available on a local setup page.
- Mark historical setup examples in `additional.json` with `legacy`. Where no complete setup was verified, use `limit` to explain the gap or `preview` for an optional document exercise. Neither counts toward local setup coverage.
- `ai.json` summarizes guidance linked through the matching profile’s `aiUrl`. Specify the host, project, activity and year when guidance is limited in scope. Keep proposal rules separate from code and communication policies.
- `discussions.json` preserves useful context for unverified entries. Include the source in `checks.json`. Remove the discussion note when a confirmed rule replaces it.
- `checks.json` records public sources reviewed for each entry on December 20, 2026. Include verified policy pages and the sources you checked when guidance was unavailable. A source in this file alone never enables the AI guidance filter. Check the linked material for changed ownership, moved projects and rules scoped to a single program year before updating the review date.
- `repositories.json` contains directly matched samples. `projects.json` links to work from 2026. Sample definitions and source links appear on the beginner page.
- `activity.json` holds the December 20 review of one public repository per entry. Some entries share a project. Keep mirrors, community tools, sites, historical projects and program archives labeled. The example can differ from the beginner exercise. A commit URL records the observed revision. For GitHub, retain the sampled public PR and issue numbers so readers can inspect individual examples.

## Refreshing repository activity

Use an authenticated GitHub CLI with public read access. Choose a new output file outside the website and review the candidate before replacing the published snapshot.

```sh
python3 scripts/gsoc-activity.py "$OUTPUT"
```

For a smaller review append `--slug api-dash beeware-project`. The script keeps the existing project choices, scope labels and other hosts. Check those manually against current project links and commit histories. It uses fixed UTC windows for commits and PRs. Issues, references, repository state and team labels reflect the day the query runs. Keep the two studies separate. Update dates, windows, sample sizes, tests and the beginner page together for the next snapshot. A missing sample supplies no response rate.

Use the exact organization name for editorial records, and the directory slug for project and activity tables. Run `node scripts/test-gsoc.mjs` for a focused check. Manually verify a filter, a saved comparison, a multi-repository guide and a historical entry on desktop and mobile.
