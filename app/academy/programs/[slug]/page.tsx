import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AcademyShell } from "@/components/academy-shell";
import { programTheme } from "@/components/program-icons";
import { programs } from "@/lib/academy";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const program = programs.find((item) => item.slug === slug);
  return program
    ? {
        title: program.name,
        description: program.description,
        alternates: { canonical: program.href },
      }
    : { title: "Program not found" };
}

/** Programs with a guide have their own page. The rest share this placeholder. */
export default async function ProgramPage({ params }: Props) {
  const { slug } = await params;
  const program = programs.find((item) => item.slug === slug);
  if (!program) notFound();
  if (program.guide) redirect(program.guide);
  const facts = [
    { label: "Who can apply", value: program.who },
    { label: "Stipend", value: program.stipend },
    { label: "Where", value: program.format },
  ].filter(({ value }) => value);
  return (
    <AcademyShell
      {...programTheme(slug)}
      eyebrow="Open source program"
      title={program.name}
      back={{ href: "/academy/programs/", label: "Programs" }}
    >
      <p className="program-summary">{program.description}</p>
      <dl className="program-facts">
        {facts.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <section className="program-soon">
        <h2>Our guide is on the way</h2>
        <p>
          Until then, the official site has the current rules and dates. The
          open source guide is a good way to prepare.
        </p>
        <div>
          <a
            className="button button-blue"
            href={program.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Official site
          </a>
          <Link className="button button-outline" href="/academy/open-source/">
            Open source guide
          </Link>
        </div>
      </section>
    </AcademyShell>
  );
}
