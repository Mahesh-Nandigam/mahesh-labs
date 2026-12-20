import type { Summary } from "@/lib/gsoc";

export type Params = Record<string, string | string[] | undefined>;
export const defaults = {
  q: "",
  tech: "",
  category: "",
  year: "",
  status: "",
  order: "",
  setup: "",
  ai: "",
  research: "",
  saved: "",
  page: "",
};
export type Filters = typeof defaults;
export const guideKinds: Record<string, string> = {
  local: "Local setup",
  browser: "Browser exercise",
  orientation: "Project walkthrough",
  archive: "Archive only",
};
export const setupOptions: Record<string, string> = {
  local: guideKinds.local,
  software: "Software setup",
  website: "Website preview",
  docs: "Documentation preview",
  legacy: "Historical setup",
  browser: guideKinds.browser,
  orientation: guideKinds.orientation,
  archive: guideKinds.archive,
};
function matchesSetup(o: Summary, choice: string) {
  switch (choice) {
    case "":
      return true;
    case "1":
      return o.hasSetup;
    case "software":
      return o.kind === "local" && !o.setupLabel;
    case "website":
      return o.setupLabel === "Website";
    case "docs":
      return o.setupLabel === "Documentation";
    case "legacy":
      return o.legacy;
    case "browser":
      return o.kind === "browser" || o.original === "browser";
    default:
      return o.kind === choice;
  }
}
export const activityFilters: Record<string, string> = {
  verified: "Verified active repository",
  unverified: "Repository unverified",
  recent: "Commits · 20 Nov–19 Dec",
  replies: "Team reply within 7 days",
  sampled: "Outside PR sample",
  mirror: "Mirror",
  "1": "Original 49 repositories",
};
export function shortDate(iso: string) {
  const [year, month, day] = iso.split("-");
  return `${Number(day)} ${"Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[Number(month) - 1]} ${year}`;
}
export function parseFilters(params: Params) {
  const result = { ...defaults };
  for (const key of Object.keys(defaults) as (keyof Filters)[]) {
    const value = params[key];
    if (typeof value === "string") result[key] = value.slice(0, 100);
  }
  if (result.setup !== "1" && !Object.hasOwn(setupOptions, result.setup))
    result.setup = "";
  if (!Object.hasOwn(activityFilters, result.research)) result.research = "";
  if (!statusOptions.includes(result.status)) result.status = "";
  if (result.ai !== "1") result.ai = "";
  if (result.saved !== "1") result.saved = "";
  return result;
}
export function query(filters: Filters) {
  const values = new URLSearchParams();
  for (const [key, value] of Object.entries(filters))
    if (value) values.set(key, value);
  return values.size ? "?" + values.toString() : "";
}

export const statusOptions = [
  "Preparing",
  "Other updates",
  "No update",
  "Restricted",
  "Opted out",
];
const restricted = ["Core opted out", "Invite only"];
const aliases: Record<string, string> = {
  js: "javascript",
  ts: "typescript",
  golang: "go",
  ml: "machine learning",
};
export function searchTerm(token: string) {
  return Object.hasOwn(aliases, token) ? aliases[token] : token;
}

export type Choice = { label: string; value: string };

export function matchingChoices(
  options: Choice[],
  draft: string,
  page = false,
) {
  const term = draft.trim().toLowerCase();
  if (!term) return options;
  const expanded = searchTerm(term);
  const groups: Choice[][] = [[], [], []];
  for (const choice of options) {
    if (!choice.value) continue;
    const label = choice.label.toLowerCase();
    if (label === term || label === expanded) groups[0].push(choice);
    else if (label.startsWith(term) || label.startsWith(expanded))
      groups[1].push(choice);
    else if (!page && (label.includes(term) || label.includes(expanded)))
      groups[2].push(choice);
  }
  return groups.flat();
}
export function statusGroup(status: string) {
  if (!status) return "No update";
  if (restricted.includes(status)) return "Restricted";
  if (["Preparing", "Opted out"].includes(status)) return status;
  return "Other updates";
}
export function filterOrgs(
  orgs: Summary[],
  filters: Filters,
  saved: Set<string>,
) {
  const f = filters;
  const tokens = f.q
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(searchTerm);
  const matches = orgs.filter((o) => {
    if (f.saved && !saved.has(o.slug)) return false;
    if (f.category && o.category !== f.category) return false;
    if (f.tech && !o.topics.includes(f.tech)) return false;
    if (f.status && statusGroup(o.status) !== f.status) return false;
    if (f.year && !o.years.includes(Number(f.year))) return false;
    if (
      !matchesSetup(o, f.setup) ||
      (f.ai && !o.hasRules) ||
      (f.research === "1" && !o.repos.length) ||
      (f.research === "verified" && !o.recent) ||
      (f.research === "unverified" && !!o.recent) ||
      (f.research === "recent" &&
        (!o.recent || o.recent.last < "2026-11-20")) ||
      (f.research === "sampled" && !o.recent?.prs) ||
      (f.research === "replies" && !o.recent?.replies) ||
      (f.research === "mirror" && o.recent?.label !== "Mirror")
    )
      return false;
    if (!tokens.length) return true;
    const words = [
      o.name,
      o.description,
      o.category,
      ...o.topics,
      ...o.repos,
      ...o.examples,
    ]
      .join(" ")
      .toLowerCase();
    return tokens.every((t) =>
      t.length <= 2
        ? words.split(/[^\p{L}\p{N}+#]+/u).includes(t) ||
          (!["ai", "go", "c", "r"].includes(t) &&
            o.name.toLowerCase().startsWith(t))
        : words.includes(t),
    );
  });
  const rank = (org: Summary) => {
    if (org.status === "Preparing") return 0;
    if (org.status === "Early planning") return 1;
    if (statusGroup(org.status) === "Other updates") return 2;
    if (org.status) return 3;
    return 4;
  };
  const starts = (org: Summary) =>
    Number(org.name.toLowerCase().startsWith(f.q.trim().toLowerCase()));
  return matches.sort((a, b) => {
    const alpha = a.name.localeCompare(b.name, "en");
    if (f.order === "name") return alpha;
    if (f.order === "years") return b.years.length - a.years.length || alpha;
    if (f.order === "projects") return b.count - a.count || alpha;
    if (f.order === "commit")
      return (
        (b.recent?.last ?? "").localeCompare(a.recent?.last ?? "") || alpha
      );
    return (
      starts(b) - starts(a) ||
      rank(a) - rank(b) ||
      b.years[0] - a.years[0] ||
      Number(b.hasSetup) - Number(a.hasSetup) ||
      alpha
    );
  });
}
