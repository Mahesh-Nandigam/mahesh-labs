import "server-only";
import directory from "@/content/gsoc/organizations.json";
import orientation from "@/content/gsoc/starting.json";
import profiles from "@/content/gsoc/profiles.json";
import aiNotes from "@/content/gsoc/ai.json";
import sourceChecks from "@/content/gsoc/checks.json";
import discussions from "@/content/gsoc/discussions.json";
import guides from "@/content/gsoc/guides.json";
import setups from "@/content/gsoc/setup.json";
import repositories from "@/content/gsoc/repositories.json";
import projects from "@/content/gsoc/projects.json";
import activity from "@/content/gsoc/activity.json";
import additional from "@/content/gsoc/additional.json";

type GuideKind = "local" | "browser" | "orientation" | "archive";
type SetupTarget = "Website" | "Documentation";
type AdditionalGuide = {
  kind: GuideKind;
  target?: SetupTarget;
  legacy?: boolean;
  limit?: string;
  preview?: { url: string; steps: string[] };
  repo?: string;
  url: string;
  steps: string[];
};
export type ActivitySnapshot =
  | {
      verified: false;
      source: string;
      reason: "archived" | "stale" | "context" | "unconfirmed";
      note?: string;
    }
  | {
      verified: true;
      source: string;
      url: string;
      project: string;
      scope: string;
      archived: false;
      last: string;
      evidence: string;
      commits?: number;
      tracker?: boolean;
      sample?: {
        found: number;
        screened: number;
        prs: number[];
        replies: number[];
        merged: number[];
        issues: number;
        free: number[];
        linked: number[];
      };
    };
type OrganizationActivity = ActivitySnapshot & {
  choices?: Record<string, ActivitySnapshot>;
};
const snapshots = activity as Record<string, OrganizationActivity>;

export function activityFor(
  snapshot: OrganizationActivity,
  repo: string,
): ActivitySnapshot {
  return snapshot.choices?.[repo] ?? snapshot;
}

export const activityCoverage = {
  verified: Object.values(snapshots).filter((s) => s.verified).length,
  sampled: Object.values(snapshots).filter((s) => s.verified && s.sample)
    .length,
  total: Object.keys(snapshots).length,
  choices: Object.values(snapshots).reduce(
    (n, s) => n + Object.keys(s.choices ?? {}).length,
    0,
  ),
};
const alternatives: Record<string, AdditionalGuide> = additional as Record<
  string,
  AdditionalGuide
>;

type Profile = {
  description: string;
  website: string;
  contributorUrl: string;
  setupUrl: string;
  aiUrl: string;
  contactUrl: string;
  source: string;
  year: number;
  sourceCode: string;
  repo: string;
  logoUrl: string;
  topics: string[];
};
type Setup = {
  legacy?: boolean;
  repo: string;
  url: string;
  steps: string[];
  firstStep?: string;
  target?: string;
};
type Introduction = {
  legacy?: boolean;
  kind: string;
  target?: string;
  url: string;
  installUrl?: string;
  steps: string[];
  firstStep: string;
  repo?: string;
  contributionUrl?: string;
  aiUrl?: string;
  ai?: string;
};
type Project = { title: string; url: string; work: string; tags: string[] };
export type Research = {
  repo: string;
  stack: string;
  ai: string;
  note: string;
  rules: string;
  approach: string;
  reference: string;
  other: string;
  prs: number | null;
  replies: number | null;
  merged: number | null;
  sample: number | null;
  unassigned: number | null;
  linked: number | null;
  prUrl: string;
  issuesUrl: string;
  observed: string;
};
type Organization = (typeof directory)[number];
const introductions: Record<string, Introduction> = orientation;
const checks: Record<string, string[]> = sourceChecks;
const notesByName: Record<string, { url: string; text: string }> = discussions;
const policies: Record<string, string> = aiNotes;
const profilesByName: Record<string, Profile> = profiles;
const setupsByName: Record<string, Setup[]> = setups;
const reposBySlug: Record<string, Research[]> = repositories;
const projectsBySlug: Record<string, Project[]> = projects;
const guidesByName = new Map(
  guides.map((guide) => [guide.organization, guide]),
);
const statusNames: Record<string, string> = {
  Preparing: "Preparing",
  "Early signal": "Early planning",
  Uncertain: "Undecided",
  Caution: "Unconfirmed",
  "Core out": "Core opted out",
  "Opted out": "Opted out",
  "Invite only": "Invite only",
};
const techNames: Record<string, string> = {
  js: "JavaScript",
  javascript: "JavaScript",
  ts: "TypeScript",
  typescript: "TypeScript",
  go: "Go",
  golang: "Go",
  python: "Python",
  ai: "AI",
  "artificial intelligence": "AI",
  java: "Java",
  rust: "Rust",
  html: "HTML",
  css: "CSS",
  php: "PHP",
  c: "C",
  "c++": "C++",
  "c#": "C#",
  ml: "Machine learning",
  "machine learning": "Machine learning",
  sql: "SQL",
  mysql: "MySQL",
  sqlite: "SQLite",
  postgresql: "PostgreSQL",
  mongodb: "MongoDB",
  tensorflow: "TensorFlow",
  webgl: "WebGL",
  opencv: "OpenCV",
  "vue.js": "Vue.js",
  vuejs: "Vue.js",
  "next.js": "Next.js",
  nextjs: "Next.js",
  macos: "macOS",
  ios: "iOS",
  "node.js": "Node.js",
  nodejs: "Node.js",
  reactjs: "React",
  "react.js": "React",
  numpy: "NumPy",
  pytorch: "PyTorch",
  "google app engine": "Google App Engine",
  gtk: "GTK",
  ".net": ".NET",
  "ai/ml": "AI",
  node: "Node.js",
  cpp: "C++",
  "artificial-intelligence": "AI",
  "ci/cd": "CI/CD",
  ci: "CI",
  github: "GitHub",
  gitlab: "GitLab",
  "github actions": "GitHub Actions",
  aws: "AWS",
  gcp: "GCP",
  cli: "CLI",
  nlp: "NLP",
  gui: "GUI",
  iot: "IoT",
  gpu: "GPU",
  hpc: "HPC",
  cmake: "CMake",
  opengl: "OpenGL",
  cuda: "CUDA",
  graphql: "GraphQL",
  llvm: "LLVM",
  qt: "Qt",
  "ui/ux": "UI/UX",
  api: "API",
  gis: "GIS",
  llm: "LLM",
};
function technologies(values: string[]) {
  const unique = new Set<string>();
  for (const value of values) {
    const key = value.trim().toLowerCase().replace(/,+$/, "");
    if (key)
      unique.add(
        Object.hasOwn(techNames, key)
          ? techNames[key]
          : key[0].toUpperCase() + key.slice(1),
      );
  }
  return [...unique];
}

function summarize(org: Organization) {
  const profile = profilesByName[org.name];
  const guide = guidesByName.get(org.name);
  const repos = reposBySlug[org.slug] ?? [];
  const past = projectsBySlug[org.slug] ?? [];
  const topics = technologies([
    ...org.tags,
    ...org.matches,
    ...repos.flatMap((repo) => repo.stack.split(" / ")),
    ...(profile?.topics ?? []),
  ]);
  const intro = introductions[org.name];
  const alt = alternatives[org.name];
  const original = (guide?.kind || intro?.kind || "local") as GuideKind;
  const kind =
    alt?.kind === "orientation" && original !== "orientation"
      ? original
      : (alt?.kind ?? original);
  const hasSetup = kind === "local" || kind === "browser";
  const record = snapshots[org.slug];
  const snapshot = record.verified ? record : undefined;
  const sample = snapshot?.sample;
  const hasRules = !!(
    guide?.aiUrl ||
    (intro?.ai && intro.aiUrl) ||
    (profile.aiUrl && policies[org.name]) ||
    repos.some((r) => r.ai !== "Check")
  );
  return {
    name: org.name,
    slug: org.slug,
    years: org.years,
    category: org.category,
    logo: profile?.logoUrl || "",
    description: profile.description,
    status: statusNames[org.status] || "",
    topics,
    kind,
    original,
    legacy: Boolean(
      alt?.legacy ?? intro?.legacy ?? setupsByName[org.name]?.[0].legacy,
    ),
    setupLabel:
      alt?.target || intro?.target || setupsByName[org.name]?.[0].target,
    hasSetup,
    hasRules,
    count: past.length,
    examples: [
      ...new Set(
        [
          guide?.repo,
          intro?.repo,
          alt?.repo,
          snapshot?.project,
          ...(setupsByName[org.name]?.map((s) => s.repo) ?? []),
        ].filter(Boolean),
      ),
    ],
    repos: repos.map((repo) => repo.repo),
    // Send counts to the directory. The numbered evidence stays on the server.
    recent: snapshot
      ? {
          project: snapshot.project,
          last: snapshot.last,
          label: snapshot.scope,
          prs: sample?.prs.length,
          replies: sample?.replies.length,
          merged: sample?.merged.length,
          free: sample?.free.length,
          linked: sample?.linked.length,
        }
      : null,
    activity: repos.map((r) => [
      r.prs,
      r.replies,
      r.merged,
      r.unassigned,
      r.linked,
    ]),
  };
}

export type Summary = ReturnType<typeof summarize>;
export const organizations = directory.map(summarize);
const bySlug = new Map(
  directory.map((org, index) => [
    org.slug,
    { org, summary: organizations[index] },
  ]),
);

export function organization(slug: string) {
  const entry = bySlug.get(slug);
  if (!entry) return;
  const { org, summary } = entry;
  const guide = guidesByName.get(org.name);
  const profile = profilesByName[org.name];
  const intro = introductions[org.name];
  const repos = reposBySlug[slug] ?? [];
  const setups = setupsByName[org.name] ?? [];
  const paths = [
    ...new Set(
      [
        guide?.repo,
        intro?.repo,
        ...setups.map((item) => item.repo),
        ...repos.map((r) => r.repo),
      ].filter((name): name is string => !!name),
    ),
  ];
  return {
    org,
    summary,
    profile,
    guide,
    repos,
    setups,
    paths,
    intro,
    alternative: alternatives[org.name],
    snapshot: snapshots[org.slug],
    reviewed: checks[org.name],
    discussion: notesByName[org.name],
    aiNote: policies[org.name],
    projects: projectsBySlug[slug] ?? [],
  };
}
export type Details = NonNullable<ReturnType<typeof organization>>;
