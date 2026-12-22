import type { Metadata } from "next";
import Link from "next/link";
import { programTheme } from "@/components/program-icons";
import { notFound } from "next/navigation";
import { Logo } from "@/app/academy/programs/google-summer-of-code/shared";
import s from "@/app/academy/programs/google-summer-of-code/guide.module.css";
import { lfxProjects, plural, splitMentorships, termName } from "@/lib/program-projects";

type Props = { params: Promise<{ project: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  lfxProjects.map(({ slug }) => ({ project: slug }));

const find = async (params: Props["params"]) => {
  const { project: slug } = await params;
  return lfxProjects.find((project) => project.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await find(params);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.name} · LFX Mentorship`,
    description: `Past LFX mentorships at ${project.name}, with the skills each one asked for.`,
    alternates: {
      canonical: `/academy/programs/lfx-mentorship/${project.slug}/`,
    },
  };
}

export default async function LfxProjectPage({ params }: Props) {
  const project = await find(params);
  if (!project) notFound();
  const { past, listed } = splitMentorships(project.mentorships);
  const heading = [
    past.length && plural(past.length, "past mentorship"),
    listed.length && plural(listed.length, "listing"),
  ]
    .filter(Boolean)
    .join(" and ");
  return (
    <main id="main" className={`wrap ${programTheme("lfx-mentorship").hue} ${s.page}`}>
      <Link className="back-link" href="/academy/programs/lfx-mentorship/">
        <span aria-hidden="true">←</span>LFX projects
      </Link>
      <div className={s.identity}>
        <Logo src={project.logo} name={project.name} />
        <div>
          <p className={`eyebrow ${s.kicker}`}>LFX Mentorship</p>
          <h1>{project.name}</h1>
          <p className={s.intro}>{project.description}</p>
          <div className="lfx-actions">
            <a
              className="button button-blue"
              href={`https://github.com/${project.repo}/contribute`}
              target="_blank"
              rel="noopener noreferrer"
            >
              How to contribute
            </a>
            <a
              className="button button-outline"
              href={`https://github.com/${project.repo}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Repository
            </a>
          </div>
        </div>
      </div>
      <h2 className="lfx-heading">
        {heading}
      </h2>
      <ul className="lfx-list">
        {project.mentorships.map((item) => (
          <li key={`${item.year}-${item.term}-${item.title}`}>
            <small>
              {termName(item)}
              {item.listed && " · Listed, no mentee confirmed"}
            </small>
            <h3>{item.title}</h3>
            {item.tags.length > 0 && (
              <div className="academy-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            )}
            <div className="lfx-links">
              {item.issue && (
                <a href={item.issue} target="_blank" rel="noopener noreferrer">
                  Original issue
                </a>
              )}
              {item.url && (
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  LFX listing
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
