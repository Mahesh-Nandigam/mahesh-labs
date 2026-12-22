import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { runInThisContext } from "node:vm";
import ts from "typescript";

const require = createRequire(import.meta.url);
// Load the same server-only join and browser filters on all supported Node versions.
function load(path) {
  const source = readFileSync(new URL("../" + path, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  });
  const exports = {};
  runInThisContext(`(function (exports, require) { ${outputText}\n})`, {
    filename: path,
  })(exports, (name) => {
    if (name === "server-only") return {};
    assert.match(name, /^@\/content\/gsoc\/[a-z]+\.json$/);
    return require("../" + name.slice(2));
  });
  return exports;
}
const { organizations, organization, activityFor, activityCoverage } =
  load("lib/gsoc.ts");
const {
  filterOrgs,
  query,
  parseFilters,
  defaults,
  guideKinds,
  matchingChoices,
} = load("app/academy/programs/google-summer-of-code/filters.ts");
const choices = (labels) => labels.map((label) => ({ value: label, label }));
const pages = choices(Array.from({ length: 44 }, (_, i) => String(i + 1)));
assert.deepEqual(
  matchingChoices(pages, " 3 ", true),
  choices(["3", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39"]),
);
assert.deepEqual(matchingChoices(pages, "44", true), choices(["44"]));
assert.deepEqual(matchingChoices(pages, "45", true), []);
assert.deepEqual(
  matchingChoices(choices(["2026", "2025", "2024"]), "25"),
  choices(["2025"]),
);
assert.deepEqual(
  matchingChoices(choices(["Node.js", "JavaScript", "Java"]), "JS"),
  choices(["JavaScript", "Node.js"]),
);
assert.deepEqual(
  matchingChoices(choices(["Team reply within 7 days", "Mirror"]), "REPLY"),
  choices(["Team reply within 7 days"]),
);
const slugs = new Set(organizations.map((o) => o.slug));
const names = new Set(organizations.map((o) => o.name));
assert.equal(organizations.length, 519);
assert.equal(slugs.size, 519);
assert.equal(names.size, 519);
assert(!slugs.has("start"));
assert(!organization("not-an-organization"));
assert(!organization("constructor"));
for (const file of [
  "setup",
  "additional",
  "discussions",
  "activity",
  "starting",
  "ai",
  "checks",
  "profiles",
  "projects",
  "repositories",
  "guides",
  "organizations",
]) {
  const data = require("../content/gsoc/" + file + ".json");
  const text = JSON.stringify(data);
  assert.doesNotMatch(
    text,
    /(?:(?<![a-zA-Z0-9])\/Users\/|file:\/\/|\/private\/|CLAUDE-HANDOFF|\.env\.local|http:\/\/|https:\/\/(?:camicroscope\.github\.io|localhost|127\.0\.0\.1)\b)/,
  );
  for (const key of Array.isArray(data)
    ? data.map((v) => v.organization || v.name)
    : Object.keys(data)) {
    assert.ok(
      (["projects", "repositories", "activity"].includes(file)
        ? slugs
        : names
      ).has(key),
      `Orphan ${file} entry: ${key}`,
    );
  }
  function checkLinks(value) {
    if (typeof value === "string" && value.startsWith("https://")) {
      const url = new URL(value);
      assert(
        url.hostname.includes(".") &&
          !url.username &&
          !url.password &&
          !/\s/.test(value),
        value,
      );
    } else if (value && typeof value === "object")
      Object.values(value).forEach(checkLinks);
  }
  checkLinks(data);
}
let count = 0;
let github = 0;
let followups = 0;
const revisions = new Set();
const exercises = new Set();
for (const item of organizations) {
  const {
    summary,
    profile,
    org,
    projects,
    repos,
    paths,
    guide,
    intro,
    setups,
    aiNote,
    discussion,
    reviewed,
    snapshot,
    alternative,
  } = organization(item.slug);
  assert.match(org.slug, /^[a-z0-9-]+$/);
  assert.equal(profile.year, org.years[0]);
  assert(
    profile.description &&
      summary.topics.length &&
      profile.source &&
      profile.logoUrl,
  );
  assert.equal(Boolean(summary.status), Boolean(org.evidence));
  assert.equal(Boolean(org.update), Boolean(org.evidence));
  assert(!summary.status.includes("Accepted"));
  if (summary.status === "Preparing")
    assert(
      (guide?.setup.length && guide.ai && guide.aiUrl && guide.contactUrl) ||
        (profile.contributorUrl && profile.aiUrl && aiNote),
      org.name,
    );
  if (profile.year === 2026) {
    assert(
      projects.length &&
        profile.contributorUrl &&
        profile.sourceCode &&
        profile.website,
      org.name,
    );
  }
  assert(Object.hasOwn(guideKinds, summary.kind), org.name);
  assert.equal(summary.hasSetup, ["local", "browser"].includes(summary.kind));
  assert(
    reviewed?.length && reviewed.every((url) => url.startsWith("https://")),
    org.name,
  );
  assert.equal(reviewed.length, new Set(reviewed).size, org.name);
  if (discussion) {
    assert(!summary.hasRules, org.name);
    assert(
      reviewed.includes(discussion.url) && discussion.text.length > 15,
      org.name,
    );
  }
  assert.equal(Boolean(alternative), summary.original !== "local", org.name);
  if (alternative) {
    followups++;
    assert(Object.hasOwn(guideKinds, alternative.kind), org.name);
    assert(reviewed.includes(alternative.url), org.name);
    if (alternative.preview || alternative.limit)
      assert(!summary.hasSetup, org.name);
    if (alternative.preview) {
      assert(reviewed.includes(alternative.preview.url), org.name);
      assert(alternative.preview.steps.length >= 3, org.name);
      for (const step of alternative.preview.steps)
        assert(
          step.trim().length > 10 && step.split("`").length % 2 === 1,
          step,
        );
    }
    assert(alternative.steps.length >= 2, org.name);
    assert.equal(
      new Set(alternative.steps).size,
      alternative.steps.length,
      org.name,
    );
    if (alternative.repo)
      assert.match(alternative.repo, /^[a-z0-9_.-]+\/[a-z0-9_.-]+$/i);
    for (const step of alternative.steps)
      assert(step.trim().length > 10 && step.split("`").length % 2 === 1, step);
  }
  if (summary.setupLabel) {
    assert.equal(summary.kind, "local", org.name);
    assert(["Website", "Documentation"].includes(summary.setupLabel), org.name);
  }
  if (profile.aiUrl) assert(reviewed.includes(profile.aiUrl), org.name);
  if (summary.legacy) assert.equal(summary.kind, "local", org.name);
  const choices = Object.keys(snapshot.choices ?? {});
  assert.equal(choices.length, Math.max(0, paths.length - 1), org.name);
  if (paths.length > 1) {
    for (const repo of paths) {
      const selected = activityFor(snapshot, repo);
      assert.equal(selected.project.toLowerCase(), repo.toLowerCase(), repo);
    }
  }
  for (const record of [snapshot, ...Object.values(snapshot.choices ?? {})]) {
    checkActivity(record, record === snapshot);
  }
  function checkActivity(snapshot, primary) {
    assert.equal(typeof snapshot.verified, "boolean", org.name);
    assert(snapshot.source.startsWith("https://"), org.name);
    if (!snapshot.verified) {
      assert(
        ["stale", "context", "archived", "unconfirmed"].includes(
          snapshot.reason,
        ),
        org.name,
      );
      assert(
        Object.keys(snapshot).every((key) =>
          ["verified", "reason", "source", "note", "choices"].includes(key),
        ),
        org.name,
      );
      if (primary) assert.equal(summary.recent, null, org.name);
      return;
    }
    assert(
      snapshot.project && snapshot.scope && snapshot.url.startsWith("https://"),
      org.name,
    );
    assert.match(
      snapshot.evidence,
      /^https:\/\/.+(?:\/commits?\/(?:\?id=)?|\/\+\/|;a=commit;h=)[a-f0-9]{7,64}$|^https:\/\/svn\.r-project\.org\/R\/trunk\/\?p=\d+$|^https:\/\/review\.coreboot\.org\/c\/coreboot\/\+\/\d+$/i,
    );
    const host = new URL(snapshot.url).host;
    assert.equal(
      new URL(snapshot.evidence).host,
      host === "git.libreoffice.org" ? "gerrit.libreoffice.org" : host,
      org.name,
    );
    if (
      snapshot.url.includes("/gitweb/") ||
      snapshot.url.includes("?p=samba.git")
    ) {
      assert(
        snapshot.evidence.startsWith(
          snapshot.url.replace("a=summary", "a=commit;h="),
        ),
        org.name,
      );
    } else if (
      ![
        "git.libreoffice.org",
        "gerrit.openafs.org",
        "review.coreboot.org",
      ].includes(host)
    ) {
      assert(
        snapshot.evidence.startsWith(snapshot.url.replace(/\/$/, "") + "/"),
        org.name,
      );
    }
    assert.equal(
      new Date(snapshot.last).toISOString().slice(0, 10),
      snapshot.last,
      org.name,
    );
    assert(
      snapshot.last >= "2026-09-21" && snapshot.last <= "2026-12-19",
      org.name,
    );
    assert.equal(snapshot.archived, false, org.name);
    assert(
      !/past|unofficial|archive|program materials|website|documentation/i.test(
        snapshot.scope,
      ),
      org.name,
    );
    if (primary) {
      assert.equal(summary.recent.last, snapshot.last, org.name);
      assert.equal(summary.recent.project, snapshot.project, org.name);
      revisions.add(snapshot.url);
    }
    const sample = snapshot.sample;
    if (snapshot.url.startsWith("https://github.com/")) {
      if (primary) github++;
      assert.equal(
        snapshot.url,
        "https://github.com/" + snapshot.project,
        org.name,
      );
      assert(snapshot.evidence.startsWith(snapshot.url + "/commit/"), org.name);
      assert(
        Number.isSafeInteger(snapshot.commits) && snapshot.commits >= 0,
        org.name,
      );
      assert.equal(
        snapshot.commits > 0,
        snapshot.last >= "2026-11-20",
        org.name,
      );
    }
    if (host === "github.com" && snapshot.scope !== "Mirror") {
      assert.equal(typeof snapshot.tracker, "boolean", org.name);
      assert.equal(sample.screened, Math.min(40, sample.found), org.name);
      assert(
        sample.prs.length <= sample.screened &&
          sample.free.length <= sample.issues &&
          sample.issues <= 30,
        org.name,
      );
      for (const ids of [
        sample.prs,
        sample.replies,
        sample.merged,
        sample.free,
        sample.linked,
      ]) {
        assert.equal(new Set(ids).size, ids.length, org.name);
        assert(
          ids.every((id) => Number.isSafeInteger(id) && id > 0),
          org.name,
        );
      }
      assert(
        [...sample.replies, ...sample.merged].every((id) =>
          sample.prs.includes(id),
        ),
        org.name,
      );
      assert(
        sample.linked.every((id) => sample.free.includes(id)),
        org.name,
      );
      if (primary) {
        assert.equal(summary.recent.prs, sample.prs.length, org.name);
        assert.equal(summary.recent.linked, sample.linked.length, org.name);
      }
    } else {
      assert.equal(sample, undefined, org.name);
      if (primary) assert.equal(summary.recent.prs, undefined, org.name);
    }
  }
  assert.equal(
    summary.hasRules,
    Boolean(
      guide?.aiUrl ||
      (intro?.aiUrl && intro.ai) ||
      (profile.aiUrl && aiNote) ||
      repos.some((r) => r.ai !== "Check" && r.rules),
    ),
    org.name,
  );
  if (intro) {
    assert(!setups.length && !guide, org.name);
    assert.equal(Boolean(intro.aiUrl), Boolean(intro.ai), org.name);
    if (intro.aiUrl) assert(reviewed.includes(intro.aiUrl), org.name);
    if (intro.installUrl) {
      assert.equal(intro.kind, "local", org.name);
      assert.notEqual(intro.installUrl, intro.url, org.name);
      assert(
        reviewed.includes(intro.installUrl) && intro.steps.length >= 3,
        org.name,
      );
    }
  }
  if (summary.kind === "archive") assert.equal(paths.length, 0, org.name);
  for (const repo of paths.length ? paths : [""]) {
    const custom = guide?.repo === repo ? guide : undefined;
    const setup = setups.find((row) => row.repo === repo);
    const steps = custom?.setup || setup?.steps || intro?.steps;
    const url = custom?.setupUrl || setup?.url || intro?.url;
    const exercise = custom?.firstStep || setup?.firstStep || intro?.firstStep;
    assert(
      steps?.length >= 2 &&
        new Set(steps).size === steps.length &&
        url?.startsWith("https://"),
      org.name,
    );
    assert(exercise?.length > 20 && !exercises.has(exercise), org.name);
    exercises.add(exercise);
    for (const line of [...steps, exercise]) {
      assert(line.trim().length > 10 && line.split("`").length % 2 === 1, line);
    }
  }
  if (aiNote) assert(profile.aiUrl && aiNote.length > 15);
  for (const path of paths) assert.match(path, /^[a-z0-9_.-]+\/[a-z0-9_.-]+$/i);
  for (const project of projects)
    assert(
      project.url.startsWith(
        "https://summerofcode.withgoogle.com/archive/2026/projects/",
      ),
    );
  for (const repo of repos) {
    assert(paths.includes(repo.repo));
    assert(
      guide?.repo === repo.repo ||
        setups.some((s) => s.repo === repo.repo && s.steps.length && s.url),
      repo.repo,
    );
    assert(repo.merged <= repo.prs && repo.replies <= repo.prs);
    assert(repo.linked <= repo.unassigned && repo.unassigned <= repo.sample);
    count++;
  }
}
assert.equal(count, 49);
assert.deepEqual(activityCoverage, {
  total: 519,
  verified: 448,
  sampled: 379,
  choices: 11,
});
assert.equal(github, 393);
assert.equal(followups, 234);
assert.equal(revisions.size, 438);
assert.equal(
  organizations.reduce((sum, org) => sum + org.count, 0),
  1096,
);
const filter = (args, saved = []) =>
  filterOrgs(organizations, { ...defaults, ...args }, new Set(saved));
assert.equal(filter({ year: "2026" }).length, 183);
assert.equal(filter({ research: "1" }).length, 38);
assert.equal(filter({ research: "recent" }).length, 411);
assert.equal(filter({ research: "sampled" }).length, 319);
assert(filter({ research: "replies" }).every((o) => o.recent.replies > 0));
assert.equal(filter({ research: "verified" }).length, 448);
assert.equal(filter({ research: "unverified" }).length, 71);
assert.equal(filter({ research: "mirror" }).length, 14);
assert(filter({ research: "unverified" }).every((o) => !o.recent));
assert(filter({ research: "verified" }).every((o) => o.recent));
for (const research of ["verified", "unverified"]) {
  assert.equal(parseFilters({ research }).research, research);
}
const galaxy = organization("liquid-galaxy-project");
assert.equal(galaxy.summary.legacy, true);
assert.equal(galaxy.snapshot.verified, false);
assert.equal(organization("fossasia").summary.legacy, true);
assert.equal(organization("fossasia").snapshot.project, "fossasia/eventyay");
assert.equal(organization("alaska").snapshot.project, "KathiraveluLab/Mojito");
assert.equal(
  organization("project-mesa").snapshot.url,
  "https://github.com/mesa/mesa",
);
assert(
  filter({ research: "mirror" }).every((o) =>
    o.recent.label.toLowerCase().includes("mirror"),
  ),
);
const sorted = filter({ order: "commit" }).map((o) => o.recent?.last ?? "");
assert.deepEqual(sorted, [...sorted].sort().reverse());
const coverage = Object.fromEntries(
  Object.keys(guideKinds).map((setup) => {
    const found = filter({ setup });
    const primary = organizations.filter((o) => o.kind === setup);
    assert(found.length);
    assert.deepEqual(
      new Set(found),
      new Set(
        organizations.filter(
          (o) =>
            o.kind === setup ||
            (setup === "browser" && o.original === "browser"),
        ),
      ),
    );
    return [setup, primary.length];
  }),
);
assert.equal(
  Object.values(coverage).reduce((a, b) => a + b, 0),
  names.size,
);
assert.equal(filter({ setup: "1" }).length, coverage.local + coverage.browser);
assert(
  coverage.local > 285 &&
    filter({ setup: "browser" }).length > coverage.browser,
);
assert.equal(coverage.local, 513);
const localGroups = ["software", "website", "docs"].flatMap((setup) =>
  filter({ setup }),
);
assert.equal(localGroups.length, coverage.local);
assert.deepEqual(new Set(localGroups), new Set(filter({ setup: "local" })));
assert.equal(filter({ setup: "legacy" }).length, 79);
assert.equal(filter({ ai: "1" }).length, 279);
assert.equal(
  filter({ ai: "1" }).length,
  organizations.filter((o) => o.hasRules).length,
);
assert(filter({ ai: "1" }).length < names.size);
assert.equal(
  organization("camicroscope").profile.website,
  "https://github.com/camicroscope",
);
assert.equal(organization("kde-community").aiNote.includes("proposal"), true);
assert.equal(filter({ status: "No update" }).length, 498);
assert.equal(filter({ status: "Preparing" }).length, 12);
assert.equal(
  filter({
    q: "  SuGaR  LABS ",
    tech: "TypeScript",
    setup: "1",
    ai: "1",
    status: "Preparing",
  })[0].slug,
  "sugar-labs",
);
assert.deepEqual(
  filter({ saved: "1" }, ["opencv", "stale"]).map((o) => o.slug),
  ["opencv"],
);
assert.equal(filter({ q: "no such community zzebra520" }).length, 0);
assert(filter({ q: "js" }).some((o) => o.topics.includes("JavaScript")));
assert(filter({ q: "su" }).some((o) => o.slug === "sugar-labs"));
assert(filter({ tech: "TypeScript" }).some((o) => o.name === "Meshery"));
assert(filter({ tech: "Python" }).some((o) => o.name === "Kornia"));
const filters = { ...defaults, tech: "C++", q: "AI & research", page: "2" };
assert.deepEqual(
  parseFilters(Object.fromEntries(new URLSearchParams(query(filters)))),
  filters,
);
assert.deepEqual(parseFilters({ q: ["foo", "bar"], repo: "../../" }), defaults);
assert.deepEqual(
  parseFilters({
    setup: "unknown",
    research: "other",
    status: "other",
    ai: "0",
    saved: "0",
  }),
  defaults,
);
assert.equal(parseFilters({ setup: "browser" }).setup, "browser");
assert.equal(parseFilters({ setup: "1" }).setup, "1");
console.log(
  `GSoC: ${slugs.size} profiles, ${exercises.size} exercises, ${JSON.stringify(coverage)}, ${filter({ ai: "1" }).length} with AI guidance, ${activityCoverage.verified} verified, ${activityCoverage.total - activityCoverage.verified} unverified, ${activityCoverage.choices} extra selections, ${github} GitHub entries, ${revisions.size} distinct repositories, ${count} earlier samples. Filters passed.`,
);
