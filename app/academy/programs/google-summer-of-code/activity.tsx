import { External } from "./guide-links";
import Link from "next/link";
import type { ActivitySnapshot } from "@/lib/gsoc";
import { shortDate } from "./filters";
import s from "./guide.module.css";

export function Snapshot({ data }: { data: ActivitySnapshot }) {
  if (!data.verified) {
    const reasons = {
      archived:
        "The repository we checked was archived. We couldn’t verify an active successor.",
      stale:
        "We couldn’t confirm a project repository with a default branch commit between 21 Sep and 19 Dec 2026.",
      context:
        "We found background or practice material, but couldn’t verify a current project repository.",
      unconfirmed:
        "We couldn’t confirm both the organization’s connection to a project repository and recent work on its default branch.",
    };
    return (
      <section className={s.section} id="activity">
        <p className="eyebrow">04 · Repository activity · 20 Dec 2026</p>
        <h2>Active repository unverified</h2>
        <p>{data.note ?? reasons[data.reason]}</p>
        <p className={s.note}>
          The team may be active elsewhere. Ask where it accepts changes before
          picking an issue.
        </p>
        <div className={s.links}>
          <External href={data.source}>Project information</External>
          <Link href="/academy/programs/google-summer-of-code/start/#methods">How we checked →</Link>
        </div>
      </section>
    );
  }
  const { project, url, last, commits, scope, sample } = data;
  const total = sample?.prs.length || 0;
  const mirror = scope === "Mirror";
  return (
    <section className={s.section} id="activity">
      <p className="eyebrow">04 · Repository activity · 20 Dec 2026</p>
      <h2>What’s happening in the repository?</h2>
      <p>
        <External href={url}>{project}</External> · {scope}
      </p>
      <p>
        The latest commit we found was on{" "}
        <a href={data.evidence}>{shortDate(last)}</a>.
        {commits !== undefined && (
          <>
            {" "}
            The default branch had{" "}
            <strong>
              {commits.toLocaleString("en")}{" "}
              {commits === 1 ? "commit" : "commits"}
            </strong>{" "}
            from 20 Nov to 19 Dec 2026.
          </>
        )}
      </p>
      {scope === "Shared repository" ? (
        <p className={s.note}>
          These numbers cover the full repository. Work on this organization’s
          part of the project may move at a different pace.
        </p>
      ) : mirror ? (
        <p>
          This copy may lag behind the original. Check the project’s own
          contribution channel for reviews and assignments.
        </p>
      ) : (
        <p className={s.note}>
          This is one example. Other repositories and teams can move at a
          different pace.
        </p>
      )}
      {sample ? (
        <>
          {total ? (
            <>
              <h3 className={s.subhead}>How quickly did the team respond?</h3>
              <p>
                We checked {sample.screened} of {sample.found} pull requests
                opened from 19 Nov to 11 Dec 2026. Of those, {total} came from
                outside contributors in our sample. Here’s what happened within
                seven days.
              </p>
              <div className={s.metrics}>
                {(
                  [
                    ["Team reply", sample.replies.length],
                    ["Merged", sample.merged.length],
                  ] as const
                ).map(([label, n]) => (
                  <div key={label}>
                    <div>
                      {label}{" "}
                      <strong>
                        {n} / {total}
                      </strong>
                    </div>
                    <div className={s.track}>
                      <span style={{ width: (100 * n) / total + "%" }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className={s.note}>
                A reply can be a rejection. Counts can overlap and cannot
                predict applicant selection.
              </p>
            </>
          ) : (
            <p>
              {sample.found
                ? `We screened ${sample.screened} pull requests and found no eligible outside submissions. There’s no seven-day response rate to report.`
                : "We found no GitHub pull requests opened between 19 Nov and 11 Dec 2026. Reviews may happen elsewhere."}
            </p>
          )}
          <h3 className={s.subhead}>Is an unassigned issue free?</h3>
          <p>
            {data.tracker === false ? (
              "GitHub Issues was disabled for this repository. Check the contributor guide for its issue tracker."
            ) : sample.free.length ? (
              <>
                Of {sample.issues} open issues checked, {sample.free.length} had
                no assignee.{" "}
                <strong>
                  {sample.linked.length} of those {sample.free.length}
                </strong>{" "}
                referenced an open pull request. A reference may be indirect.
                Check the full discussion and previous work before starting.
              </>
            ) : sample.issues ? (
              `All ${sample.issues} issues we sampled had assignees. Check the latest assignments before offering help.`
            ) : (
              "We found no open issues on GitHub when we checked. Look at the project’s contributor channels for current work."
            )}
          </p>
          {(total > 0 || sample.free.length > 0) && (
            <details className={s.references}>
              <summary>Check the sampled work</summary>
              {total > 0 && <p>Outside pull requests</p>}
              <div className={s.evidence}>
                {sample.prs.map((n) => (
                  <a key={n} href={`${url}/pull/${n}`}>
                    #{n}
                    {sample.replies.includes(n) && " · reply"}
                    {sample.merged.includes(n) && " · merged"}
                  </a>
                ))}
              </div>
              {sample.free.length > 0 && (
                <p>Issues without an assignee at the time of review</p>
              )}
              <div className={s.evidence}>
                {sample.free.map((n) => (
                  <a key={n} href={`${url}/issues/${n}`}>
                    #{n}
                    {sample.linked.includes(n) && " · PR reference"}
                  </a>
                ))}
              </div>
            </details>
          )}
        </>
      ) : (
        !mirror && (
          <p>
            We verified the commit history on this project’s own host. Our
            GitHub review and issue sample doesn’t cover this host.
          </p>
        )
      )}
      <div className={s.links}>
        <External href={data.evidence}>View commit</External>
        {data.source !== url && (
          <External href={data.source}>Project reference</External>
        )}
        <Link href="/academy/programs/google-summer-of-code/start/#methods">Sample and limits →</Link>
      </div>
    </section>
  );
}
