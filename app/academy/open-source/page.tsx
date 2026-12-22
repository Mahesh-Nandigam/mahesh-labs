import type { Metadata } from "next";
import Link from "next/link";
import { AcademyShell } from "@/components/academy-shell";
import { BranchIcon } from "@/components/navigation-icons";
import { getPublicEpisodes } from "@/lib/content-store";
import { episodePath } from "@/lib/episodes";
import { sections } from "./guide";

export const metadata: Metadata = {
  title: "Open source guide",
  description:
    "How to start contributing to open source: choose a project, find a task, make a change and get it merged, with the best free resources for each step.",
  alternates: { canonical: "/academy/open-source/" },
};

export const dynamic = "force-dynamic";

export default async function OpenSourceGuidePage() {
  const episodes = (await getPublicEpisodes())
    .filter(({ videoId, topics }) => videoId && topics.includes("Open source"))
    .slice(0, 4);
  return (
    <AcademyShell
      hue="hue-blue"
      icon={<BranchIcon />}
      eyebrow="Guide"
      title={
        <>
          Start in <em>open source.</em>
        </>
      }
    >
      <div className="guide">
        <nav className="guide-nav" aria-label="On this page">
          <ol>
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div>
          {sections.map(({ id, title, body, resources }, index) => (
            <section className="guide-section" id={id} key={id}>
              <div className="guide-text">
                <h2>
                  <span aria-hidden="true">{index + 1}</span>
                  {title}
                </h2>
                {body}
              </div>
              {resources.length > 0 && (
                <aside aria-label={`Resources: ${title}`}>
                  <h3>Worth your time</h3>
                  <ul>
                    {resources.map(({ title, source, why, href }) => (
                      <li key={href}>
                        <a href={href} target="_blank" rel="noopener noreferrer">
                          {title}&nbsp;<span aria-hidden="true">↗</span>
                        </a>
                        <small>{source}</small>
                        <p>{why}</p>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
              {id === "programs" && episodes.length > 0 && (
                <aside aria-label="Episodes">
                  <h3>Hear from people who did it</h3>
                  <ul>
                    {episodes.map(({ number, guest, title, duration }) => (
                      <li key={number}>
                        <Link href={episodePath(number)}>{title}</Link>
                        <small>
                          {guest} · {duration}
                        </small>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </section>
          ))}
          <p className="guide-note">
            Written by MaheshLabs from the sources linked above, mainly{" "}
            <a
              href="https://opensource.guide/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Source Guides
            </a>
            . Links checked 22 December 2026.
          </p>
        </div>
      </div>
    </AcademyShell>
  );
}
