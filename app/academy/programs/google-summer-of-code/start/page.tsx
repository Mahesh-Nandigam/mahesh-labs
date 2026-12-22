import { activityCoverage } from "@/lib/gsoc";
import { External, GuideNav } from "../guide-links";
import Link from "next/link";
import type { Metadata } from "next";
import s from "../guide.module.css";
export const metadata: Metadata = {
  title: "Your first open source contribution · GSoC 2027",
  openGraph: {
    title: "Your first open source contribution | MaheshLabs",
    url: "/academy/programs/google-summer-of-code/start/",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "Your first open source contribution | MaheshLabs",
  },
  description:
    "From choosing a community to checking an issue and submitting a first pull request.",
};
export default function Start() {
  return (
    <main id="main" className={`wrap ${s.page} ${s.article}`}>
      <div className={s.breadcrumb}>
        <Link href="/academy/programs/google-summer-of-code/">← GSoC 2027 directory</Link>
      </div>
      <p className={`eyebrow ${s.kicker}`}>A first contribution</p>
      <h1>
        Where do I <em>start?</em>
      </h1>
      <p className={s.intro}>
        Google Summer of Code pairs new open source contributors with mentors.
        You can start learning how a project works before you apply.
      </p>
      <GuideNav
        links={{
          setup: "Setup",
          check: "Issues",
          share: "Share",
          methods: "Sources",
        }}
      />
      <section className={s.section}>
        <h2>1. Choose a community</h2>
        <p>
          Check{" "}
          <a href="https://developers.google.com/open-source/gsoc/faq">
            eligibility
          </a>{" "}
          and the{" "}
          <a href="https://developers.google.com/open-source/gsoc/timeline">
            2027 dates
          </a>
          . Pick a tool you’ve used or a problem you’d like to solve. Save two
          organizations in the directory and compare their guides, AI rules and
          recent activity.
        </p>
        <p>
          A single organization can host several independent projects. Look for
          a specific repository, the shared home of its code, documentation and
          development history.
        </p>
        <p>
          Choose a browser exercise to try something without installing
          software. Under How to start, choose Software setup to work on an app
          or package. Website and documentation previews let you practice
          editing a project’s public pages. A project walkthrough helps you
          choose a team or read an example. Use archive entries to learn about
          past work.
        </p>
        <div className={s.links}>
          <Link href="/academy/programs/google-summer-of-code/?setup=browser">Try a browser exercise →</Link>
          <Link href="/academy/programs/google-summer-of-code/?setup=local">Find local setups →</Link>
          <Link href="/episodes/?topic=GSoC">
            Hear from past contributors →
          </Link>
        </div>
      </section>
      <section className={s.section} id="setup">
        <h2>2. Get one example running</h2>
        <p>
          Start with the README and CONTRIBUTING files. These explain what the
          project does and how it accepts changes.
        </p>
        <ol className={s.steps}>
          <li>
            On GitHub, a <strong>fork</strong> is a copy under your account. If
            the guide asks for one, use the Fork button on the repository page.
          </li>
          <li>
            To <strong>clone</strong> is to download a working copy with Git.
            From your fork, choose Code and copy the HTTPS address. In a
            terminal, type <code>git clone</code>, a space and the address, then
            press Enter.
          </li>
          <li>
            Open the new folder. Follow the setup guide, then run one test or
            example. This gives you a working result to compare against when you
            make a change.
          </li>
        </ol>
        <p>
          Read the{" "}
          <a href="https://developers.google.com/open-source/gsoc/resources/ai_guidance">
            AI guidance
          </a>{" "}
          and the project’s own policy first. Where allowed,{" "}
          <a href="https://codewiki.google/">Google Code Wiki</a> can help you
          locate important files. Verify its suggestions against the source and
          keep private material out of prompts.
        </p>
      </section>
      <section id="check" className={s.section}>
        <h2>3. Check if the work is still needed</h2>
        <p>
          An issue is a report or request. A pull request (PR) proposes a
          change. In our 19 December 2026 sample,{" "}
          <strong>818 of 1,469 unassigned issues</strong> referenced an open PR.
          Some references were indirect. Missing links don’t mean the task is
          free.
        </p>
        <ol className={s.steps}>
          <li>
            Read the full thread for volunteers, linked changes and the latest
            maintainer decision.
          </li>
          <li>
            Search open, merged and closed PRs by issue number, keywords and
            file name. A similar fix might already exist or have been declined.
          </li>
          <li>
            Try to reproduce the problem on current code. Write down the
            version, the smallest steps and the result you expected.
          </li>
          <li>
            Use the project’s public channel and follow its assignment rules. If
            someone is working on a fix, ask whether a test would help.
          </li>
        </ol>
      </section>
      <section className={s.section} id="share">
        <h2>4. Share a small change</h2>
        <p>
          Keep the change focused. Explain the problem and the test you ran in
          your own words. Follow the team’s disclosure rules, answer review
          comments and avoid messaging individual mentors for faster reviews.
        </p>
        <p>
          Check Google’s accepted organization list on February 18. Discuss a
          project with that community and write your own proposal. Contributor
          applications run March 15–30, 2027, closing at 18:00 UTC.
        </p>
        <div className={s.links}>
          <External href="https://google.github.io/gsocguides/student/">
            Official contributor guide
          </External>
        </div>
      </section>
      <section id="methods" className={s.section}>
        <p className="eyebrow">Sources and limitations</p>
        <h2>How we checked the data</h2>
        <p>
          Our December 19, 2026 snapshot covers 519 historical entries from{" "}
          <a href="https://www.gsocorganizations.dev/">GSoC Organizations</a>,{" "}
          <a href="https://ossium.in/home/gsoc">Ossium</a> and the{" "}
          <a href="https://summerofcode.withgoogle.com/archive/2026/organizations">
            Google archive
          </a>
          . The 1,096 passed 2026 projects show past work. Groups may change
          names or share an umbrella. Organization updates were reviewed on
          December 20.
        </p>
        <p>
          We reviewed public project instructions, contributor guides and
          archived program pages. Each entry includes a practice exercise. These
          are learning suggestions. Check with maintainers before proposing
          changes. We checked setup steps against public instructions and
          project files. We didn’t run the installations. Historical setups may
          need older tools. Converting a single document does not count as local
          setup. A browser exercise can also be available alongside a local
          setup.
        </p>
        <p>
          We also checked contribution templates, community forums and
          maintainer discussions where available. Published AI guidance can
          cover a host foundation, one repository, one activity or a previous
          application cycle. Draft policies remain unverified. An unverified
          label means we couldn’t establish a rule from the linked sources. Ask
          a maintainer before using AI. Google asks contributors to review each
          organization’s{" "}
          <a href="https://developers.google.com/open-source/gsoc/resources/ai_guidance">
            2027 AI policy
          </a>{" "}
          when its listing appears.
        </p>
        <h3 className={s.subhead}>Repository activity · 20 Dec 2026</h3>
        <p>
          We verified one active public repository for{" "}
          {activityCoverage.verified} of {activityCoverage.total} entries. We
          checked the project’s connection to the organization, looked for an
          active upstream and required a default branch commit from 21 September
          through 19 December 2026 UTC. We excluded archived repositories.
        </p>
        <p>
          The other {activityCoverage.total - activityCoverage.verified} entries
          are marked unverified. Teams may work elsewhere or release less
          frequently. A setup example can be useful for practice even if the
          team now works in a different repository. Activity in one project
          can’t tell you whether a team is accepting contributions or
          participating in GSoC.
        </p>
        <p>
          Follow the linked commit for each verified example. We counted commits
          from 20 November through 19 December 2026 UTC on GitHub. Our GitHub
          review and issue sample covers {activityCoverage.sampled} directory
          entries. On guides with a repository picker, we also checked{" "}
          {activityCoverage.choices} additional repositories. The activity
          section follows your selection. We excluded mirrors and projects on
          other hosts from those comparisons.
        </p>
        <p>
          We screened the newest 40 pull requests per GitHub repository, or
          fewer if fewer were opened from 19 November through 11 December 2026
          UTC. We excluded likely bots and accounts marked owner, member or
          collaborator. An outside author may be experienced. A missing sample
          tells us nothing about the team’s willingness to help.
        </p>
        <p>
          A team reply means a comment or submitted review by a different person
          with one of those team labels within seven days. We checked up to the
          first 12 comments and 10 reviews. Merges are counted separately over
          the same period. Replies can be negative. Labels and bot detection are
          imperfect. These numbers cannot estimate acceptance odds.
        </p>
        <p>
          We also checked up to 30 of the newest open issues per repository. For
          unassigned issues, we looked for open pull requests among up to 10
          closing links and the last 25 cross-references. Links can be indirect.
          Check the live discussion, closed work and current code.
        </p>
        <h3 className={s.subhead}>Earlier study · 19 Dec 2026</h3>
        <p>
          The earlier study covered 65 selected public repositories, including
          projects outside this directory. We counted 11,241 eligible outside
          pull requests from the same dates. Profiles show 49 directly matched
          repositories separately. The two samples overlap and differ in size,
          so don’t add their counts together.
        </p>
        <p>
          For the issue check, 61 of 64 repositories yielded 1,739 open issues,
          up to 30 of the newest per repository. We checked closing links and
          recent open PR references. Work in chats, private branches and older
          threads can be missed. Always check the live project.
        </p>
        <p>
          This is an independent MaheshLabs guide. Google and the participating
          organizations make their own decisions.
        </p>
        <Link className="button button-blue" href="/academy/programs/google-summer-of-code/">
          Explore organizations →
        </Link>
      </section>
    </main>
  );
}
