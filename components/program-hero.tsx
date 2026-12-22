import Link from "next/link";
import type { ReactNode } from "react";
import { External } from "@/app/academy/programs/google-summer-of-code/guide-links";
import s from "@/app/academy/programs/google-summer-of-code/guide.module.css";
import { programTheme } from "./program-icons";

/** The GSoC page's opening: what the program is, and its next dates. */
export function ProgramHero({
  slug,
  eyebrow,
  title,
  intro,
  links,
  dates,
}: {
  slug: string;
  eyebrow: string;
  title: ReactNode;
  intro: string;
  links: { label: string; href: string }[];
  dates: {
    source: string;
    label: string;
    rows: { event: string; date: string }[];
    note: string;
  };
}) {
  return (
    <>
      <Link className="back-link" href="/academy/programs/">
        <span aria-hidden="true">←</span>Programs
      </Link>
      <div className={s.hero}>
        <div>
          <p className={`eyebrow ${s.kicker}`}>
            {programTheme(slug).icon}
            {eyebrow}
          </p>
          <h1>{title}</h1>
          <p className={s.intro}>{intro}</p>
          <div className={s.links}>
            {links.map(({ label, href }) =>
              href.startsWith("/") ? (
                <Link href={href} key={href}>
                  {label} <span aria-hidden="true">→</span>
                </Link>
              ) : (
                <External href={href} key={href}>
                  {label}
                </External>
              ),
            )}
          </div>
        </div>
        <aside className={s.dates} aria-label={dates.label}>
          <External href={dates.source}>{dates.label}</External>
          <dl>
            {dates.rows.map(({ event, date }) => (
              <div key={event}>
                <dt>{event}</dt>
                <dd>{date}</dd>
              </div>
            ))}
          </dl>
          <small>{dates.note}</small>
        </aside>
      </div>
    </>
  );
}
