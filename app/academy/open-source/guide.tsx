import Link from "next/link";
import type { ReactNode } from "react";

export interface Resource {
  title: string;
  source: string;
  why: string;
  href: string;
}
export interface Section {
  id: string;
  /** Short name for the list of sections. */
  label: string;
  title: string;
  body: ReactNode;
  resources: Resource[];
}

const programs = "/academy/programs/";

/** Written by us, from the sources linked beside each section. */
export const sections: Section[] = [
  {
    id: "what-counts",
    label: "What counts",
    title: "You don’t have to start with code",
    body: (
      <>
        <p>
          Open source projects need more than code, and the other work is often
          what gets neglected. Any of these is a real contribution:
        </p>
        <ul>
          <li>Fix instructions that confused you while you were setting up.</li>
          <li>Reproduce a bug someone reported and add the exact steps.</li>
          <li>Try out someone’s pull request and say what happened.</li>
          <li>Add a missing test, example or translation.</li>
          <li>Answer a question you already know the answer to.</li>
        </ul>
        <p>
          These jobs also teach you how the project works, which makes your
          first code change easier.
        </p>
      </>
    ),
    resources: [
      {
        title: "How to Contribute to Open Source",
        source: "Open Source Guides",
        why: "The best single overview. Read this one if you only read one.",
        href: "https://opensource.guide/how-to-contribute/",
      },
      {
        title: "A Beginner’s Guide to Open Source Software Development",
        source: "Linux Foundation",
        why: "A free course on communities, licences and how work gets done.",
        href: "https://training.linuxfoundation.org/training/beginners-guide-open-source-software-development/",
      },
    ],
  },
  {
    id: "git",
    label: "Learn Git",
    title: "Learn just enough Git",
    body: (
      <>
        <p>
          You need six ideas to begin: clone, branch, commit, push, pull request
          and merge conflict. Learn the rest when you run into it.
        </p>
        <p>
          Do one practice pull request before you touch a real project. First
          Contributions exists for exactly this, so you can make mistakes there
          without taking up a busy maintainer’s time.
        </p>
        <p>
          Practice pull requests are for learning. They won’t count for much on
          a CV or in a program application.
        </p>
      </>
    ),
    resources: [
      {
        title: "Learn Git Branching",
        source: "Interactive",
        why: "See what each command does to your branches, in the browser.",
        href: "https://learngitbranching.js.org/",
      },
      {
        title: "First Contributions",
        source: "Practice project",
        why: "Make a real pull request in a safe place.",
        href: "https://github.com/firstcontributions/first-contributions",
      },
      {
        title: "Introduction to GitHub",
        source: "GitHub Skills",
        why: "A short hands-on course that runs inside GitHub.",
        href: "https://github.com/skills/introduction-to-github",
      },
      {
        title: "Oh Shit, Git!?!",
        source: "Katie Sylor-Miller",
        why: "Plain fixes for when Git goes wrong.",
        href: "https://ohshitgit.com/",
      },
    ],
  },
  {
    id: "project",
    label: "Choose a project",
    title: "Choose a project you’ll come back to",
    body: (
      <>
        <p>
          Start with tools you already use. You know what they should do, so
          you’ll notice what’s broken or badly explained. Then spend ten minutes
          checking that the project can take your help:
        </p>
        <ul>
          <li>It has a licence. Without one, it isn’t open source.</li>
          <li>Someone has committed code in the last few weeks.</li>
          <li>
            Pull requests from people outside the team were merged recently.
          </li>
          <li>Maintainers reply to questions, and they’re kind about it.</li>
          <li>A CONTRIBUTING file explains how to set up and send changes.</li>
        </ul>
        <p>
          Star count tells you a project is popular. It doesn’t tell you whether
          anyone will review your work.
        </p>
      </>
    ),
    resources: [
      {
        title: "Finding ways to contribute",
        source: "GitHub Docs",
        why: "How to search by topic and check that a project is active.",
        href: "https://docs.github.com/en/get-started/exploring-projects-on-github/finding-ways-to-contribute-to-open-source-on-github",
      },
      {
        title: "Up For Grabs",
        source: "Project list",
        why: "Projects that set aside tasks for new contributors.",
        href: "https://up-for-grabs.net/",
      },
      {
        title: "Mozilla Codetribute",
        source: "Mozilla",
        why: "Find tasks across Mozilla’s projects, listed by project.",
        href: "https://codetribute.mozilla.org/",
      },
    ],
  },
  {
    id: "task",
    label: "Find a task",
    title: "Find a task nobody has finished",
    body: (
      <>
        <p>
          On GitHub, add <code>/contribute</code> to the end of a project’s
          address to see its beginner-friendly issues. Before you start on one:
        </p>
        <ol>
          <li>Read the whole discussion, including the latest comments.</li>
          <li>
            Search open and closed pull requests for the issue number. Someone
            may have fixed it, or tried and been turned down.
          </li>
          <li>Reproduce the problem on the newest version of the code.</li>
          <li>
            Follow the project’s rules for claiming work. If there are none,
            comment with what you plan to do.
          </li>
        </ol>
        <p>
          For anything bigger than a small fix, agree on the approach in the
          issue first. That way you don’t spend a week on something the project
          doesn’t want.
        </p>
      </>
    ),
    resources: [
      {
        title: "CodeTriage",
        source: "Email service",
        why: "Pick a project and get one of its open issues by email.",
        href: "https://www.codetriage.com/",
      },
      {
        title: "How to ask good questions",
        source: "Julia Evans",
        why: "Ask in a way that’s easy for a busy person to answer.",
        href: "https://jvns.ca/blog/good-questions/",
      },
      {
        title: "How to create a minimal example",
        source: "Stack Overflow",
        why: "Shrink a bug until anyone can reproduce it.",
        href: "https://stackoverflow.com/help/minimal-reproducible-example",
      },
    ],
  },
  {
    id: "codebase",
    label: "Read the code",
    title: "Find your way around the code",
    body: (
      <>
        <p>
          Don’t read a large project from top to bottom. Get it running first,
          then follow one feature through it:
        </p>
        <ol>
          <li>Use the project to make something small.</li>
          <li>Build it from source and get some of its tests to pass.</li>
          <li>
            Pick one feature you know. Trace it from the button or command to
            the code that does the work, and note each file on the way.
          </li>
          <li>Change something on purpose and see what breaks.</li>
          <li>
            Read a few recent merged changes in that area. They show you how the
            team likes things done.
          </li>
        </ol>
      </>
    ),
    resources: [
      {
        title: "Contributing to Complex Projects",
        source: "Mitchell Hashimoto",
        why: "How an experienced maintainer learns a codebase, step by step.",
        href: "https://mitchellh.com/writing/contributing-to-complex-projects",
      },
      {
        title: "How GitHub engineers learn new codebases",
        source: "GitHub Blog",
        why: "More techniques, from tests to drawing your own map.",
        href: "https://github.blog/developer-skills/application-development/how-github-engineers-learn-new-codebases",
      },
    ],
  },
  {
    id: "change",
    label: "Make the change",
    title: "Make one small change",
    body: (
      <>
        <p>
          Fork the project on GitHub, then work on a new branch. Replace the
          words in capitals. If the project’s main branch isn’t called{" "}
          <code>main</code>, use its name instead.
        </p>
        <pre tabIndex={0}>
          <code>{`git clone https://github.com/YOU/PROJECT.git
cd PROJECT
git remote add upstream https://github.com/OWNER/PROJECT.git
git fetch upstream
git switch -c fix-login-message upstream/main

# make your change and run the tests, then:
git add FILE
git commit -m "Fix wrong message after failed login"
git push -u origin fix-login-message`}</code>
        </pre>
        <p>
          Fix one thing and leave everything else alone, even code you’d like to
          tidy up. A small change is quicker to review, and less work is lost if
          the team wants something different.
        </p>
      </>
    ),
    resources: [
      {
        title: "Contributing to a project",
        source: "GitHub Docs",
        why: "The same steps with screenshots.",
        href: "https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project",
      },
      {
        title: "How to Write a Git Commit Message",
        source: "Chris Beams",
        why: "Seven rules that keep a project’s history readable.",
        href: "https://cbea.ms/git-commit/",
      },
      {
        title: "Small CLs",
        source: "Google",
        why: "Why small changes win. A “CL” is Google’s pull request.",
        href: "https://google.github.io/eng-practices/review/developer/small-cls.html",
      },
    ],
  },
  {
    id: "pull-request",
    label: "Open a pull request",
    title: "Open a pull request that’s easy to review",
    body: (
      <>
        <p>
          The reviewer should understand your change without asking you
          anything. If the project has a template, fill it in. If not, this is
          enough:
        </p>
        <pre tabIndex={0}>
          <code>{`Fixes #123

Problem: a failed login shows "Server error".
Change: show "Wrong email or password" instead.
Tested: ran the login tests, and tried a wrong password by hand.`}</code>
        </pre>
        <p>
          Add before and after screenshots if anything looks different. Open it
          as a draft if you want early feedback.
        </p>
      </>
    ),
    resources: [
      {
        title: "Getting started with OSS contributions",
        source: "GitHub Blog",
        why: "Walks through a first pull request, with a video version.",
        href: "https://github.blog/2026-05-11-github-for-beginners-getting-started-with-oss-contributions/",
      },
    ],
  },
  {
    id: "review",
    label: "Handle review",
    title: "Work through the review",
    body: (
      <>
        <p>
          Being asked for changes is normal, and it means someone is taking your
          work seriously. Push fixes to the same branch and reply to each
          comment. If you disagree, explain your reasons and ask about theirs.
        </p>
        <ul>
          <li>
            <strong>No reply?</strong> Wait a week, then leave one polite
            comment on the pull request. Don’t message maintainers privately.
          </li>
          <li>
            <strong>Turned down?</strong> Ask what would have worked better,
            thank them and move on.
          </li>
          <li>
            <strong>Run out of time?</strong> Say so, so someone else can finish
            it.
          </li>
          <li>
            <strong>Merged?</strong> Pick a second task in the same project.
            It’s much easier than starting again somewhere new.
          </li>
        </ul>
      </>
    ),
    resources: [
      {
        title: "How to handle reviewer comments",
        source: "Google",
        why: "How to reply well, even when you disagree.",
        href: "https://google.github.io/eng-practices/review/developer/handling-comments.html",
      },
      {
        title: "Resolve merge conflicts",
        source: "GitHub Skills",
        why: "Practise fixing a conflict before you meet a real one.",
        href: "https://github.com/skills/resolve-merge-conflicts",
      },
    ],
  },
  {
    id: "ai",
    label: "Use AI carefully",
    title: "Check the AI rules first",
    body: (
      <>
        <p>
          Every project has its own rules on AI, and they change often.
          Researchers read 281 AI policies from popular projects in 2026. Most
          allowed AI help with code (83%), some banned it (15%), and about half
          required you to say you used it.
        </p>
        <ul>
          <li>Look for an AI policy in CONTRIBUTING before you write code.</li>
          <li>Say how you used AI if the project asks.</li>
          <li>
            Only send code you can explain line by line. You’re responsible for
            it.
          </li>
          <li>
            Write comments and replies yourself. Maintainers want to talk to
            you.
          </li>
        </ul>
        <p>
          Sending lots of generated pull requests can get you banned from a
          project.
        </p>
      </>
    ),
    resources: [
      {
        title: "The Landscape of AI Policies in Popular Open Source Projects",
        source: "Research preprint, 2026",
        why: "Where these numbers come from, with real policy examples.",
        href: "https://arxiv.org/html/2609.07542",
      },
    ],
  },
  {
    id: "programs",
    label: "Join a program",
    title: "Then try a mentorship program",
    body: (
      <>
        <p>
          Programs pair you with a mentor, and several of them pay. Start
          contributing weeks before applications open, so the community already
          knows you when you apply.
        </p>
        <p>
          <Link href={`${programs}google-summer-of-code/`}>
            Google Summer of Code
          </Link>
          , <Link href={`${programs}lfx-mentorship/`}>LFX Mentorship</Link> and{" "}
          <Link href={`${programs}mlh-fellowship/`}>MLH Fellowship</Link> each
          have a page here where you can search their projects. You can also{" "}
          <Link href={programs}>compare all six programs</Link>.
        </p>
      </>
    ),
    resources: [],
  },
];

export const resourceCount = sections.reduce(
  (sum, { resources }) => sum + resources.length,
  0,
);
