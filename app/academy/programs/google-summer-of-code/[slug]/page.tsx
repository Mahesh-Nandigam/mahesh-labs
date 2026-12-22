import { External, GuideNav } from "../guide-links";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  activityFor,
  organization,
  type Details,
  type Research,
} from "@/lib/gsoc";
import { guideKinds, parseFilters, query, type Params } from "../filters";
import { GsocTitle } from "@/components/gsoc-title";
import { Logo, Save } from "../shared";
import { Snapshot } from "../activity";
import s from "../guide.module.css";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Params>;
};
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = organization((await params).slug);
  if (!entry) return { title: "Organization not found" };
  return {
    title: `${entry.org.name} · GSoC 2027 beginner guide`,
    description: entry.summary.description,
    alternates: { canonical: `/academy/programs/google-summer-of-code/${entry.org.slug}/` },
    openGraph: {
      title: `${entry.org.name} · GSoC 2027 | MaheshLabs`,
      description: entry.summary.description,
      url: `/academy/programs/google-summer-of-code/${entry.org.slug}/`,
      type: "article",
      images: [entry.summary.logo],
    },
    twitter: {
      card: "summary",
      title: `${entry.org.name} · GSoC 2027`,
      description: entry.summary.description,
      images: [entry.summary.logo],
    },
  };
}
function inlineCode(text: string) {
  return text
    .split("`")
    .map((part, n) => (n % 2 ? <code key={n}>{part}</code> : part));
}

function Steps({ steps }: { steps: string[] }) {
  return (
    <ol className={s.steps}>
      {steps.map((text, index) => (
        <li key={index}>{inlineCode(text)}</li>
      ))}
    </ol>
  );
}

function Activity({ repo }: { repo: Research }) {
  const { prs, replies, merged, unassigned, linked } = repo;
  return (
    <section className={s.section}>
      <p className="eyebrow">Earlier study · 19 Dec 2026</p>
      <h3 className={s.subhead}>{repo.repo}</h3>
      {prs ? (
        <>
          <p>
            Of {prs} pull requests from outside contributors to{" "}
            <strong>{repo.repo}</strong>, these received a team reply or were
            merged within seven days.
          </p>
          <div className={s.metrics}>
            {(
              [
                ["Team reply", replies],
                ["Merged", merged],
              ] as const
            ).map(([label, count]) => (
              <div key={label}>
                <div>
                  {label}{" "}
                  <strong>
                    {count} / {prs}
                  </strong>
                </div>
                <div className={s.track}>
                  <span style={{ width: `${(100 * (count ?? 0)) / prs}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className={s.note}>
            19 Nov–11 Dec 2026 UTC. A reply can be a rejection. Counts overlap
            and say nothing about selection odds.
          </p>
        </>
      ) : (
        <p>No eligible pull requests in this sample.</p>
      )}
      {unassigned ? (
        <p>
          Of {unassigned} unassigned issues in a sample of {repo.sample},{" "}
          <strong>{linked} referenced an open pull request</strong>. Links can
          be indirect. Check the latest comments, closed work and current code
          before offering help.
        </p>
      ) : (
        <p>
          {repo.sample
            ? "All sampled issues had an assignee."
            : "No issue sample available for this repository."}
        </p>
      )}
      <div className={s.links}>
        <External href={repo.prUrl}>All pull requests · 19 Nov–18 Dec</External>
        <Link href="/academy/programs/google-summer-of-code/start/#methods">How we counted</Link>
      </div>
    </section>
  );
}

function PastProjects({ projects }: Pick<Details, "projects">) {
  if (!projects.length) return null;
  const list = (items: typeof projects) => (
    <ul className={s.projects}>
      {items.map((project) => (
        <li key={project.url}>
          <External href={project.url}>{project.title}</External>
          <small>{project.tags.join(" · ")}</small>
          <External href={project.work}>Contributor’s work</External>
        </li>
      ))}
    </ul>
  );
  return (
    <section id="past" className={s.section}>
      <p className="eyebrow">2026 archive · {projects.length} passed</p>
      <h2>What did contributors build?</h2>
      <p>
        Read a finished project to see how much work it covered. This year’s
        ideas can differ.
      </p>
      {list(projects.slice(0, 3))}
      {projects.length > 3 && (
        <details>
          <summary>View {projects.length - 3} more</summary>
          {list(projects.slice(3))}
        </details>
      )}
    </section>
  );
}

function GettingStarted({ entry, repo }: { entry: Details; repo: string }) {
  const { org, guide, profile, repos, setups, intro, reviewed } = entry;
  const alternative =
    entry.paths.length > 1 && entry.alternative?.repo !== repo
      ? undefined
      : entry.alternative;
  const research = repos.find((r) => r.repo === repo);
  const custom = guide?.repo === repo ? guide : undefined;
  const setup = setups.find((item) => item.repo === repo);
  const git = repo && `https://github.com/${repo}`;
  const kind = alternative
    ? entry.summary.kind
    : custom?.kind || intro?.kind || "local";
  const archive = kind === "archive";
  const official =
    custom?.contributionUrl ||
    intro?.contributionUrl ||
    profile.contributorUrl ||
    org.contribute;
  const practiceUrl = custom?.setupUrl || setup?.url || intro?.url;
  const practice = custom?.setup || setup?.steps || intro?.steps;
  const primary =
    alternative && alternative.kind === kind ? alternative : undefined;
  const setupUrl = primary?.url || practiceUrl;
  const steps = primary?.steps || practice;
  const exercise = custom?.firstStep || setup?.firstStep || intro?.firstStep;
  const contact = custom?.contactUrl || profile.contactUrl;
  const tracker = research?.sample ? research.issuesUrl : "";
  const source = [
    [git, "Open repository"],
    [profile.sourceCode, "Find source code"],
    [profile.website, "Visit website"],
    [profile.source, "Archive entry"],
  ].find(([url]) => url && url !== setupUrl && url !== official);
  const closed = ["Opted out", "Invite only", "Core out"].includes(org.status);
  const historical = primary?.legacy ?? intro?.legacy ?? setup?.legacy;
  const practiceOnly =
    archive || closed || historical || !entry.snapshot.verified;
  const repoRules = research && research.ai !== "Check" ? research : undefined;
  const rules =
    custom?.aiUrl ||
    (entry.aiNote && profile.aiUrl) ||
    repoRules?.rules ||
    intro?.aiUrl;
  const policy = custom?.ai || entry.aiNote || repoRules?.note || intro?.ai;
  const otherRules = !policy && repos.find((r) => r.ai !== "Check");
  const target = primary?.target || intro?.target || setup?.target;
  const example = primary?.repo || repo;
  const activityProject = entry.snapshot.verified
    ? entry.snapshot.project
    : undefined;
  const separateActivity =
    activityProject &&
    example &&
    example.toLowerCase() !== activityProject.toLowerCase();
  const title =
    target === "Website"
      ? "Preview the website locally"
      : target === "Documentation"
        ? "Preview the documentation locally"
        : kind === "browser"
          ? "Try it in your browser"
          : kind === "local"
            ? "Set up on your device"
            : archive
              ? "Explore the archive"
              : "Get to know the project";
  return (
    <>
      <section className={s.section} id="setup">
        <p className="eyebrow">01 · {guideKinds[kind]}</p>
        <h2>{title}</h2>
        {historical && (
          <p className={s.note}>
            <strong>Historical setup.</strong> This example may need older
            tools. Use a separate practice environment and check which version
            the team supports today.
          </p>
        )}
        {!entry.snapshot.verified && !archive && !historical && (
          <p className={s.note}>
            Use this exercise for practice. Check with the community before
            working on a change. The{" "}
            <a href="#activity">active repository is unverified</a>.
          </p>
        )}
        {separateActivity && !archive && (
          <p className={s.note}>
            The setup steps below are for <strong>{example}</strong>. For recent
            work, see <a href="#activity">{activityProject}</a>.
          </p>
        )}
        {intro?.installUrl ? (
          <p>
            <External href={intro.installUrl}>Installation guide</External>
            {" · "}
            <External href={setupUrl}>Exercise instructions</External>
          </p>
        ) : (
          kind === "local" && (
            <p>
              Check the tool versions and prerequisites in the linked
              instructions first.{" "}
              <Link href="/academy/programs/google-summer-of-code/start/#setup">New to Git?</Link>
            </p>
          )
        )}
        {archive && (
          <p>
            Use this as a reading exercise. We haven’t verified a current
            development setup or a team accepting contributions under this name.
          </p>
        )}
        {alternative?.limit && <p>{alternative.limit}</p>}
        {kind === "orientation" && !alternative?.limit && (
          <p>
            Start with this walkthrough. We couldn’t verify a complete local
            build for this project.
          </p>
        )}
        {kind === "local" &&
          /docker|compose up|demo account|default password/i.test(
            steps?.join(" ") ?? "",
          ) && (
            <p className={s.note}>
              Use sample data in an isolated test environment. Keep demo
              accounts and services private. Bind published ports to{" "}
              <code>127.0.0.1</code> on your machine.
            </p>
          )}
        {steps && <Steps steps={steps} />}
        <div className={s.links}>
          <External href={intro?.installUrl ? undefined : setupUrl}>
            {kind === "local"
              ? "Setup source"
              : archive
                ? "Historical source"
                : "Open walkthrough"}
          </External>
          {primary?.repo && primary.repo !== repo && (
            <External href={`https://github.com/${primary.repo}`}>
              {primary.repo}
            </External>
          )}
          {!archive && source && (!primary?.repo || primary.repo === repo) && (
            <External href={source[0]}>{source[1]}</External>
          )}
          {intro &&
            repo &&
            profile.repo.toLowerCase() === repo.toLowerCase() &&
            profile.setupUrl &&
            profile.setupUrl !== setupUrl &&
            profile.setupUrl !== official && (
              <External href={profile.setupUrl}>
                Developer instructions
              </External>
            )}
        </div>
        {alternative?.preview && (
          <details className={s.references}>
            <summary>Optional local document preview</summary>
            <p>
              This exercise renders a document. It won’t install the project.
            </p>
            <Steps steps={alternative.preview.steps} />
            <External href={alternative.preview.url}>Document source</External>
          </details>
        )}
        {alternative && !primary && (
          <details className={s.references}>
            <summary>Background and setup limits</summary>
            <Steps steps={alternative.steps} />
            <External href={alternative.url}>
              Source for this walkthrough
            </External>
          </details>
        )}
        {custom && setup && setup.url !== setupUrl && (
          <details className={s.references}>
            <summary>Developer setup for {repo}</summary>
            <Steps steps={setup.steps} />
            <div className={s.links}>
              <External href={setup.url}>Development instructions</External>
            </div>
          </details>
        )}
      </section>
      <section className={s.section} id="ai">
        <p className="eyebrow">
          02 · AI rules · {policy ? "Published guidance" : "Unverified"}
        </p>
        <h2>Can I use AI?</h2>
        <p>
          {policy ? (
            inlineCode(policy)
          ) : archive ? (
            "We couldn’t verify current AI rules for this historical listing. If the project has moved, check its successor’s guidance before contributing."
          ) : (
            <>
              We couldn’t verify an explicit AI policy for{" "}
              <strong>{primary?.repo || repo || org.name}</strong> in the
              sources below. Ask the team before using AI for learning, code,
              messages or your proposal.
            </>
          )}
        </p>
        {!policy && entry.discussion && (
          <p>
            {inlineCode(entry.discussion.text)}{" "}
            <External href={entry.discussion.url}>Read the source</External>
          </p>
        )}
        {entry.aiNote && entry.aiNote !== policy && profile.aiUrl !== rules && (
          <p>
            {inlineCode(entry.aiNote)}{" "}
            <External href={profile.aiUrl}>Additional guidance</External>
          </p>
        )}
        {intro?.ai && intro.aiUrl !== rules && (
          <p>
            {inlineCode(intro.ai)}{" "}
            <External href={intro.aiUrl}>Project policy</External>
          </p>
        )}
        {repoRules &&
          repoRules.rules !== rules &&
          repoRules.note !== policy && (
            <p>
              <strong>For {repo}</strong> · {inlineCode(repoRules.note)}
            </p>
          )}
        {otherRules && (
          <p>
            There is separate guidance for{" "}
            <External href={otherRules.rules}>{otherRules.repo}</External>.
            Check with this team before applying it here.
          </p>
        )}
        {!policy && !archive && !closed && (
          <p className={s.note}>
            Ask the team in its public contributor channel. “May I use an AI
            tool to explain code, suggest edits or help draft my proposal? What
            should I disclose?”
          </p>
        )}
        {policy && (
          <p className={s.note}>
            {separateActivity && "Check which repository the guidance covers. "}
            Rules can change between projects and years. Check the 2027
            organization listing and the current contribution guide before using
            a tool.
          </p>
        )}
        <div className={s.links}>
          {!policy && !archive && !closed && (
            <External href={contact || official || profile.website}>
              {contact ? "Contact the community" : "Find the team"}
            </External>
          )}
          <External href={rules}>Read the guidance</External>
          {repoRules && repoRules.rules !== rules && (
            <External href={repoRules.rules}>Repository rules</External>
          )}
          <External href="https://developers.google.com/open-source/gsoc/resources/ai_guidance">
            Google’s AI guidance
          </External>
        </div>
        <details
          className={s.references}
          open={!policy && reviewed.length <= 5}
        >
          <summary>Sources checked · 20 Dec 2026 ({reviewed.length})</summary>
          <ul>
            {reviewed.map((url) => {
              const link = new URL(url);
              const parts = link.pathname.split("/").filter(Boolean);
              const label =
                url === entry.discussion?.url
                  ? "Related discussion or guidance"
                  : url === alternative?.preview?.url
                    ? "Document source"
                    : url === profile.source
                      ? `${profile.year} Google archive`
                      : url === profile.aiUrl || url === rules
                        ? "AI guidance"
                        : url === official
                          ? "Contributor information"
                          : url === org.ideas
                            ? "Earlier project ideas"
                            : url === intro?.installUrl
                              ? "Installation guide"
                              : url === setupUrl
                                ? "Getting started"
                                : url === profile.website
                                  ? "Organization website"
                                  : url === profile.sourceCode
                                    ? "Source code"
                                    : link.hostname === "github.com" &&
                                        parts[2] === "blob"
                                      ? `${parts[0]}/${parts[1]} · ${parts.slice(4).join("/")}`
                                      : parts.at(-1) || "Project documentation";
              return (
                <li key={url}>
                  <External href={url}>
                    {label} · {link.hostname.replace(/^www\./, "")}
                  </External>
                </li>
              );
            })}
          </ul>
        </details>
        {!archive && (
          <div className={s.wiki}>
            <h3>Find your way around the code</h3>
            <p>
              Start with the README. Pick one feature and follow its name from a
              tutorial to the source files and tests.
            </p>
            <details>
              <summary>Using Google Code Wiki</summary>
              <p>
                Only use it if the project permits AI for learning. Try
                searching for a feature in a public repository and verify the
                explanation against the code. Coverage varies by repository.
              </p>
              <div className={s.links}>
                <External
                  href={
                    example
                      ? `https://codewiki.google/github.com/${example}`
                      : "https://codewiki.google/"
                  }
                >
                  {example
                    ? `Look up ${example} in Code Wiki`
                    : "Search Code Wiki"}
                </External>
              </div>
            </details>
          </div>
        )}
      </section>
      <section className={s.section} id="contribute">
        <p className="eyebrow">
          03 · {practiceOnly ? "Practice" : "Contributing"}
        </p>
        <h2>
          {practiceOnly ? "Try a practice exercise" : "Your first contribution"}
        </h2>
        {closed && (
          <p>
            <strong>{org.update}</strong> Check the announcement before starting
            work. Use this guide for practice or choose another community for
            GSoC.
          </p>
        )}
        {primary && practice && (
          <details
            className={s.references}
            id={entry.summary.original === "browser" ? "browser" : undefined}
            open={
              primary.kind === "local" && entry.summary.original === "browser"
            }
          >
            <summary>
              {entry.summary.original === "browser"
                ? "Try the browser exercise"
                : "Prepare for this exercise"}
            </summary>
            <Steps steps={practice} />
            <External href={practiceUrl}>Exercise instructions</External>
          </details>
        )}
        {exercise && <p>{inlineCode(exercise)}</p>}
        {!practiceOnly && (
          <>
            <p>
              Before sharing a change, read the discussion, search open and
              closed pull requests and check the current code. Ask whether the
              change is wanted and follow the team’s assignment process.
            </p>
            {custom?.contact && <p>{custom.contact}</p>}
          </>
        )}
        <div className={s.links}>
          {!archive && (
            <External href={official}>Contributor information</External>
          )}
          {!archive && <External href={contact}>Community</External>}
          {!archive && !custom && (
            <External href={research?.reference}>Research example</External>
          )}
          {!practiceOnly && (
            <External href={tracker}>Browse unassigned issues</External>
          )}
          {practiceOnly && entry.snapshot.verified && !closed && !archive ? (
            <External href={entry.snapshot.url}>
              Explore {entry.snapshot.project}
            </External>
          ) : practiceOnly ? (
            <Link href="/academy/programs/google-summer-of-code/?setup=1">Explore hands-on guides →</Link>
          ) : (
            <Link href="/academy/programs/google-summer-of-code/start/#check">
              Check for existing work →
            </Link>
          )}
        </div>
      </section>
      <Snapshot data={entry.snapshot} />
      {research && (
        <details className={s.references}>
          <summary>Earlier activity study for {research.repo}</summary>
          <Activity repo={research} />
        </details>
      )}
    </>
  );
}

export default async function OrgPage({ params, searchParams }: Props) {
  const entry = organization((await params).slug);
  if (!entry) notFound();
  const { org, profile, summary, paths, projects } = entry;
  const paramsIn = await searchParams;
  const suffix = query(parseFilters(paramsIn));
  const language =
    paramsIn.tech === "TypeScript"
      ? "TS"
      : paramsIn.tech === "JavaScript"
        ? "JS"
        : paramsIn.tech;
  const match = entry.repos.find(
    (r) =>
      typeof language === "string" && r.stack.split(" / ").includes(language),
  );
  const fromSearch =
    typeof paramsIn.q === "string" ? paramsIn.q.trim().toLowerCase() : "";
  const specific =
    fromSearch &&
    (paths.find((path) => path.toLowerCase() === fromSearch) ||
      (fromSearch.includes("/") &&
        paths.find((path) => path.toLowerCase().includes(fromSearch))));
  const withRules =
    paramsIn.ai === "1" && !entry.guide && !entry.aiNote
      ? entry.repos.find((r) => r.ai !== "Check")?.repo
      : undefined;
  const repo =
    paths.find((r) => r === paramsIn.repo) ||
    (paramsIn.setup === "browser" &&
      entry.guide?.kind === "browser" &&
      entry.guide.repo) ||
    specific ||
    withRules ||
    match?.repo ||
    paths[0] ||
    "";
  const snapshot = activityFor(entry.snapshot, repo);
  const browserExercise =
    summary.original === "browser" &&
    (!entry.guide || entry.guide.repo === repo);
  return (
    <main id="main" className={`wrap ${s.page} ${s.detail}`}>
      <div className={s.breadcrumb}>
        <Link href={`/academy/programs/google-summer-of-code/${suffix}`}>← GSoC 2027 directory</Link>
        <Save name={org.name} slug={org.slug} label />
      </div>
      <div className={s.identity}>
        <Logo src={summary.logo} name={org.name} />
        <div>
          <p className={`eyebrow ${s.kicker}`}>{org.category}</p>
          <h1 data-long={org.name.length > 48 || /\S{17}/.test(org.name)}>
            {org.name}
          </h1>
          <p className={s.intro}>
            {entry.guide?.description || summary.description}
          </p>
          <div className={s.tags}>
            {summary.topics.slice(0, 8).map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <GuideNav
            links={{
              setup: summary.hasSetup ? "Setup" : "Guide",
              ai: "AI rules",
              ...(browserExercise
                ? { browser: "Exercise" }
                : { contribute: "First steps" }),
              activity: "Activity",
            }}
          />
        </div>
      </div>
      <div className={s.detailLayout}>
        <aside className={s.sidebar} aria-label="Organization overview">
          <h2>
            <GsocTitle />
          </h2>
          <strong>{summary.status || "Participation unknown"}</strong>
          <p>
            {org.update ||
              "This snapshot has no 2027 update for the organization. Past participation alone doesn’t confirm a return."}
          </p>
          <div className={s.links}>
            <External href={org.evidence}>Read the update</External>
            <External href="https://developers.google.com/open-source/gsoc/timeline">
              Google’s timeline
            </External>
          </div>
          <small>
            {org.evidence
              ? "Reviewed 20 Dec 2026"
              : "Snapshot from 19 Dec 2026"}{" "}
            · Google announces its list on 18 Feb 2027.
          </small>
          <h3>Past participation</h3>
          <p>
            {org.years.length} {org.years.length === 1 ? "edition" : "editions"}{" "}
            since 2016
            {projects.length > 0 && (
              <>
                {" "}
                ·{" "}
                <a href="#past">
                  {projects.length} passed{" "}
                  {projects.length === 1 ? "project" : "projects"} in
                  2026&nbsp;↓
                </a>
              </>
            )}
          </p>
          <p>{org.years.join(" · ")}</p>
          <h3>Repository activity</h3>
          <div className={s.links}>
            <a href="#activity">
              {snapshot.verified
                ? snapshot.project
                : "Active repository unverified"}
              &nbsp;↓
            </a>
          </div>
          <div className={s.sources}>
            <External href={profile.source}>
              {profile.year} Google archive
            </External>
            <External href={org.ideas}>2026 ideas</External>
            <External href={org.directory}>Participation history</External>
            {profile.website !== entry.intro?.url && (
              <External href={profile.website}>Organization website</External>
            )}
            {profile.sourceCode &&
              profile.sourceCode !== `https://github.com/${repo}` && (
                <External href={profile.sourceCode}>Source code</External>
              )}
          </div>
        </aside>
        <div className={s.reading}>
          {(paths.length > 0 ||
            (entry.alternative?.repo && summary.kind === "local")) && (
            <div className={s.chooser} id="project">
              <p className="eyebrow">
                {paths.length > 1
                  ? "Choose a repository"
                  : summary.legacy
                    ? "Historical setup example"
                    : "Setup example"}
              </p>
              {paths.length > 1 ? (
                <div>
                  {paths.map((r) => (
                    <Link
                      key={r}
                      href={`/academy/programs/google-summer-of-code/${org.slug}/${suffix}${suffix ? "&" : "?"}repo=${encodeURIComponent(r)}#project`}
                      aria-current={r === repo ? "true" : undefined}
                    >
                      {r}
                    </Link>
                  ))}
                </div>
              ) : (
                <strong>{entry.alternative?.repo || repo}</strong>
              )}
              <small>
                Setup and contribution rules can vary between projects. These
                examples don’t confirm a 2027 opening.
              </small>
            </div>
          )}
          <GettingStarted entry={{ ...entry, snapshot }} repo={repo} />
          <PastProjects projects={projects} />
        </div>
      </div>
    </main>
  );
}
