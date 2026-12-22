"use client";
import Link from "next/link";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Picker, Icon, GuideSearch } from "./controls";
import type { Summary } from "@/lib/gsoc";
import { Bookmark, Logo, Save, useSaved } from "./shared";
import {
  activityFilters,
  defaults,
  filterOrgs,
  guideKinds,
  setupOptions,
  parseFilters,
  query,
  statusOptions,
  statusGroup,
  shortDate,
  type Filters,
} from "./filters";
import s from "./guide.module.css";

const pageSize = 12;
// A cached directory can be restored with different filters after Back.
function subscribeToQuery(refresh: () => void) {
  window.addEventListener("popstate", refresh);
  window.addEventListener("gsoc-filters", refresh);
  return () => {
    window.removeEventListener("popstate", refresh);
    window.removeEventListener("gsoc-filters", refresh);
  };
}
function currentQuery() {
  return window.location.search;
}
const common = [
  "Python",
  "JavaScript",
  "TypeScript",
  "Go",
  "AI",
  "C++",
  "Java",
  "Rust",
];
function distinct(names: string[]) {
  return [...new Set(names)].sort((a, b) => a.localeCompare(b, "en"));
}

function setupName(o: Summary, setup: string) {
  if (setup === "browser") return guideKinds.browser;
  if (o.setupLabel)
    return `${o.legacy ? "Historical" : "Local"} · ${o.setupLabel.toLowerCase()}`;
  return o.legacy ? setupOptions.legacy : guideKinds[o.kind];
}

type ComparisonRow = {
  key: string;
  title: React.ReactNode;
  values: React.ReactNode[];
};

// On narrow screens, each row shows its own labels beside the values.
function ComparisonTable({
  label,
  columns,
  rows,
}: {
  label: string;
  columns: string[];
  rows: ComparisonRow[];
}) {
  return (
    <div className={s.scroller}>
      <table aria-label={label}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key}>
              <th scope="row">{row.title}</th>
              {row.values.map((value, i) => (
                <td key={columns[i + 1]}>
                  <span aria-hidden="true">{columns[i + 1]}</span>
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Compare({ orgs, filters }: { orgs: Summary[]; filters: Filters }) {
  if (!orgs.length) return null;
  const suffix = query(filters);
  const path = (o: Summary, repo?: string) =>
    `/academy/programs/google-summer-of-code/${o.slug}/${suffix}` +
    (repo ? `${suffix ? "&" : "?"}repo=${encodeURIComponent(repo)}` : "");
  const ratio = (n?: number | null, total?: number | null) =>
    total && n != null ? `${n} / ${total}` : "—";
  const earlier = orgs.flatMap((o) =>
    o.activity.map(([total, replies, merged, issues, refs], index) => {
      const repo = o.repos[index];
      return {
        key: o.slug + repo,
        title: (
          <Link prefetch={false} href={path(o, repo) + "#project"}>
            {repo}
          </Link>
        ),
        values: [
          ratio(replies, total),
          ratio(merged, total),
          ratio(refs, issues),
        ],
      };
    }),
  );
  return (
    <>
      <details className={s.compare} open>
        <summary>Compare saved organizations</summary>
        <ComparisonTable
          label="Saved organizations"
          columns={[
            "Organization",
            "2027 status",
            "Last GSoC",
            "Setup",
            "AI guidance",
          ]}
          rows={orgs.map((o) => ({
            key: o.slug,
            title: (
              <Link prefetch={false} href={path(o)}>
                {o.name}
              </Link>
            ),
            values: [
              o.status || "Unknown",
              o.years[0],
              <Link
                key="setup"
                prefetch={false}
                href={
                  path(o) +
                  (filters.setup === "browser" ? "#browser" : "#setup")
                }
              >
                {setupName(o, filters.setup)}
              </Link>,
              <Link key="rules" prefetch={false} href={path(o) + "#ai"}>
                {o.hasRules ? "Read guidance" : "Unverified"}
              </Link>,
            ],
          }))}
        />
      </details>
      <details className={s.compare} open>
        <summary>Repository activity · 20 Dec 2026</summary>
        <p>
          One active repository per organization where verified. Replies and
          merges are counted within seven days of an outside pull request (PR).
          PR reference counts unassigned issues that referenced an open PR. A
          dash means there’s no comparable sample.
        </p>
        <ComparisonTable
          label="Compare repository activity"
          columns={[
            "Repository",
            "Last commit",
            "Team reply",
            "Merged",
            "PR reference",
          ]}
          rows={orgs.map((o) => {
            const r = o.recent;
            return {
              key: o.slug,
              title: (
                <>
                  <Link
                    prefetch={false}
                    href={
                      path(o, o.repos.length > 1 ? r?.project : undefined) +
                      "#activity"
                    }
                  >
                    {r?.project ?? o.name}
                  </Link>
                  {r?.label !== "Project" && (
                    <small>{r?.label ?? "Repository unverified"}</small>
                  )}
                </>
              ),
              values: r
                ? [
                    shortDate(r.last),
                    ratio(r.replies, r.prs),
                    ratio(r.merged, r.prs),
                    ratio(r.linked, r.free),
                  ]
                : ["—", "—", "—", "—"],
            };
          })}
        />
        <p>
          PR references can be indirect. A repository may only be a mirror.{" "}
          <Link href="/academy/programs/google-summer-of-code/start/#methods">
            How to read these numbers
          </Link>
        </p>
      </details>
      {!!earlier.length && (
        <details className={s.compare}>
          <summary>
            Earlier study · {earlier.length}{" "}
            {earlier.length === 1 ? "repository" : "repositories"}
          </summary>
          <p>
            Team replies and merges within seven days of an outside pull request
            (PR). PR reference counts sampled unassigned issues with an open PR
            reference.
          </p>
          <ComparisonTable
            label="Earlier repository activity"
            columns={[
              "Sampled repository",
              "Team reply",
              "Merged",
              "PR reference",
            ]}
            rows={earlier}
          />
          <p>
            19 Dec 2026 · — means no sample. Activity cannot predict selection.{" "}
            <Link href="/academy/programs/google-summer-of-code/start/#methods">Sample and limits</Link>
          </p>
        </details>
      )}
    </>
  );
}

export default function Directory({
  orgs,
  initial,
}: {
  orgs: Summary[];
  initial: Filters;
}) {
  const search = useSyncExternalStore(subscribeToQuery, currentQuery, () =>
    query(initial),
  );
  const filters = useMemo(() => {
    const params = new URLSearchParams(search);
    return parseFilters(
      Object.fromEntries(
        [...params].filter(([key]) => params.getAll(key).length === 1),
      ),
    );
  }, [search]);
  const [show, setShow] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const { saved, temporary } = useSaved();
  const results = filterOrgs(orgs, filters, saved);
  const totalPages = Math.max(1, Math.ceil(results.length / pageSize));
  const page = Math.min(
    totalPages,
    Math.max(1, Math.trunc(Number(filters.page)) || 1),
  );
  const items = results.slice((page - 1) * pageSize, page * pageSize);
  const options = useMemo(() => {
    const tags = distinct(orgs.flatMap((org) => org.topics));
    return {
      tech: [
        ...common.filter((t) => tags.includes(t)),
        ...tags.filter((t) => !common.includes(t)),
      ],
      category: distinct(orgs.map((org) => org.category)),
      year: distinct(orgs.flatMap((org) => org.years.map(String))).reverse(),
      status: statusOptions,
    };
  }, [orgs]);
  const active = (
    ["tech", "category", "year", "status", "setup", "ai", "research"] as const
  )
    .filter((key) => filters[key])
    .map((key) => ({
      key,
      label:
        key === "setup"
          ? filters.setup === "1"
            ? "Local or browser"
            : setupOptions[filters.setup]
          : key === "ai"
            ? "AI guidance"
            : key === "research"
              ? activityFilters[filters.research]
              : filters[key],
    }));
  function update(patch: Partial<Filters>) {
    const next = { ...filters, page: "", ...patch };
    window.history.replaceState(
      null,
      "",
      window.location.pathname + query(next),
    );
    window.dispatchEvent(new Event("gsoc-filters"));
  }
  function move(n: number) {
    update({ page: n === 1 ? "" : String(n) });
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  }
  function select(key: keyof typeof options, title: string, all: string) {
    return (
      <Picker
        label={title}
        value={filters[key]}
        numeric={key === "year"}
        options={[
          { label: all, value: "" },
          ...options[key].map((label) => ({ label, value: label })),
        ]}
        onChange={(value) => update({ [key]: value })}
      />
    );
  }
  function checkbox(key: "ai", title: string) {
    return (
      <label className={s.check}>
        <input
          type="checkbox"
          checked={!!filters[key]}
          onChange={(e) => update({ [key]: e.target.checked ? "1" : "" })}
        />
        <span>
          <Icon name="check" size={15} />
        </span>
        {title}
      </label>
    );
  }
  return (
    <section className={s.directory} aria-label="Organization directory">
      <div className={s.tools}>
        <GuideSearch
          value={filters.q}
          matches={results}
          suffix={query(filters)}
          onChange={(q) => update({ q })}
        />
        <button
          className={s.mobileFilter}
          type="button"
          onClick={() => setShow(!show)}
          aria-expanded={show}
          aria-controls="org-filters"
        >
          <Icon name="filters" /> Filters{" "}
          {active.length > 0 && <span>{active.length}</span>}
          <Icon name="chevron" size={15} />
        </button>
        <button
          className={s.saved}
          type="button"
          aria-pressed={!!filters.saved}
          onClick={() => update({ saved: filters.saved ? "" : "1" })}
        >
          <Bookmark active={!!filters.saved} /> Saved <span>{saved.size}</span>
        </button>
      </div>
      {active.length > 0 && (
        <div className={s.applied} aria-label="Applied filters" role="group">
          {active.map(({ key, label }) => (
            <button
              type="button"
              key={key}
              onClick={(event) => {
                const sibling =
                  event.currentTarget.nextElementSibling ||
                  event.currentTarget.previousElementSibling;
                update({ [key]: "" });
                if (sibling instanceof HTMLElement) sibling.focus();
                else heading.current?.focus({ preventScroll: true });
              }}
              aria-label={`Remove ${label} filter`}
            >
              {label}
              <Icon name="close" size={14} />
            </button>
          ))}
        </div>
      )}
      <div className={s.layout}>
        <aside
          id="org-filters"
          className={`${s.filters} ${show ? s.open : ""}`}
        >
          <div className={s.filterHeading}>
            <h2>Filters</h2>
            <button
              type="button"
              disabled={!active.length && !filters.q && !filters.order}
              onClick={() => update({ ...defaults, saved: filters.saved })}
            >
              <Icon name="reset" size={14} /> Reset
            </button>
          </div>
          {select("tech", "Technology or topic", "All technologies")}
          {select("category", "Field", "All fields")}
          {select("year", "Participated in", "Any past year")}
          {select("status", "2027 status", "All updates")}
          <Picker
            label="How to start"
            value={filters.setup}
            onChange={(setup) => update({ setup })}
            options={[
              { value: "", label: "All guides" },
              { value: "1", label: "Local or browser" },
              ...Object.entries(setupOptions).map(([value, label]) => ({
                value,
                label,
              })),
            ]}
          />
          <Picker
            label="Repository activity"
            value={filters.research}
            onChange={(research) => update({ research })}
            options={[
              { value: "", label: "All repositories" },
              ...Object.entries(activityFilters).map(([value, label]) => ({
                value,
                label,
              })),
            ]}
          />
          <div className={s.checks}>
            {checkbox("ai", "Published AI guidance")}
          </div>
        </aside>
        <div className={s.results}>
          <div className={s.resultHead}>
            <h2 aria-live="polite" ref={heading} tabIndex={-1}>
              {results.length} {filters.saved ? "saved " : ""}
              {results.length === 1 ? "organization" : "organizations"}
              {totalPages > 1 && (
                <span className="sr-only">
                  , page {page} of {totalPages}
                </span>
              )}
            </h2>
            <Picker
              label="Sort"
              variant="sort"
              value={filters.order}
              onChange={(order) => update({ order })}
              options={[
                { value: "", label: "2027 updates" },
                { value: "name", label: "Name A–Z" },
                { value: "years", label: "Most years" },
                { value: "commit", label: "Latest commit" },
                { value: "projects", label: "Most projects in 2026" },
              ]}
            />
          </div>
          {!filters.saved && (
            <p className={s.note}>
              Updated 20 Dec 2026. Google announces accepted organizations on 18
              February 2027.
            </p>
          )}
          {filters.saved && items.length > 0 && (
            <p className={s.note}>
              {temporary
                ? "Saved in this tab until you reload."
                : "Saved on this device."}{" "}
              {totalPages > 1
                ? `Comparing page ${page} of ${totalPages}.`
                : "Compare setup, AI guidance and repository activity below."}
            </p>
          )}
          {!!filters.saved && <Compare orgs={items} filters={filters} />}
          {!items.length && (
            <div className={s.empty}>
              <h3>
                {filters.saved && !saved.size
                  ? "Save your first organization"
                  : "No matching organizations"}
              </h3>
              <p>
                {filters.saved && !saved.size
                  ? "Use the bookmark on a guide to add it here."
                  : "Try another term or remove a filter."}
              </p>
              <button
                className="button button-blue"
                type="button"
                onClick={() => update(defaults)}
              >
                Browse all organizations
              </button>
            </div>
          )}
          <div className={s.grid}>
            {items.map((o) => (
              <article key={o.slug} className={s.card}>
                <div className={s.cardTop}>
                  <Logo src={o.logo} name={o.name} />
                  <h3>
                    <Link
                      prefetch={false}
                      href={`/academy/programs/google-summer-of-code/${o.slug}/${query(filters)}`}
                    >
                      {o.name}
                    </Link>
                  </h3>
                  <Save
                    slug={o.slug}
                    name={o.name}
                    onRemove={
                      filters.saved ? () => heading.current?.focus() : undefined
                    }
                  />
                </div>
                <p>{o.description}</p>
                <div className={s.guideType}>
                  <span>
                    <Icon
                      name={filters.setup === "browser" ? "browser" : o.kind}
                      size={16}
                    />
                    {setupName(o, filters.setup)}
                  </span>
                  <span data-known={o.hasRules}>
                    <Icon name="guidance" size={15} />
                    {o.hasRules ? "AI guidance" : "AI rules unverified"}
                  </span>
                </div>
                <div className={s.tags}>
                  {(filters.tech
                    ? [
                        filters.tech,
                        ...o.topics.filter((t) => t !== filters.tech),
                      ]
                    : o.topics
                  )
                    .slice(0, 3)
                    .map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                </div>
                <small className={s.commitDate}>
                  {o.recent ? (
                    <>
                      {o.recent.label === "Mirror"
                        ? "Mirror · last commit "
                        : "Last commit · "}
                      {shortDate(o.recent.last)}
                    </>
                  ) : (
                    "Repository unverified"
                  )}
                </small>
                <div className={s.cardFoot}>
                  <span data-kind={statusGroup(o.status)}>
                    {o.status
                      ? `${o.status} · 2027`
                      : `Last seen in ${o.years[0]}`}
                  </span>
                  <Icon name="arrow" size={19} />
                </div>
              </article>
            ))}
          </div>
          {totalPages > 1 && (
            <div className={s.pages}>
              <button
                type="button"
                onClick={() => move(page - 1)}
                disabled={page === 1}
              >
                <Icon name="back" size={17} /> Previous
              </button>
              <div>
                Page{" "}
                <Picker
                  label="Go to page"
                  variant="page"
                  value={String(page)}
                  onChange={(v) => move(Number(v))}
                  options={Array.from({ length: totalPages }, (_, i) => ({
                    value: String(i + 1),
                    label: String(i + 1),
                  }))}
                />{" "}
                of {totalPages}
              </div>
              <button
                type="button"
                onClick={() => move(page + 1)}
                disabled={page === totalPages}
              >
                Next <Icon name="arrow" size={17} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
