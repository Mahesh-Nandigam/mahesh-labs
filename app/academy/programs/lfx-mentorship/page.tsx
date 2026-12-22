import type { Metadata } from "next";
import s from "@/app/academy/programs/google-summer-of-code/guide.module.css";
import { ProgramDirectory } from "@/components/program-directory";
import { ProgramHero } from "@/components/program-hero";
import { programTheme } from "@/components/program-icons";
import { lfxItems, lfxListedCount, lfxMentorshipCount } from "@/lib/program-projects";

export const metadata: Metadata = {
  title: "LFX Mentorship for beginners",
  description:
    "Browse the cloud native projects that take LFX mentees, the skills they ask for, and the mentorships they have run.",
  alternates: { canonical: "/academy/programs/lfx-mentorship/" },
};

const technologies = [...new Set(lfxItems.flatMap((item) => item.filters.tech))].sort();
const terms = ["Sep–Nov", "Jun–Aug", "Mar–May"];

export default function LfxPage() {
  return (
    <main id="main" className={`wrap ${programTheme("lfx-mentorship").hue} ${s.page}`}>
      <ProgramHero
        slug="lfx-mentorship"
        eyebrow="LFX Mentorship"
        title={
          <>
            LFX <em>for beginners.</em>
          </>
        }
        intro="Find a cloud native project, see what past mentees worked on, and prepare before applications open."
        links={[
          { label: "New to open source? Start here", href: "/academy/open-source/" },
          { label: "Apply on LFX", href: "https://mentorship.lfx.linuxfoundation.org/" },
        ]}
        dates={{
          label: "March–May 2027 timeline",
          source:
            "https://github.com/cncf/mentoring/tree/main/programs/lfx-mentorship/2027/01-Mar-May",
          rows: [
            { event: "Applications", date: "3–16 Feb" },
            { event: "Selected mentees", date: "3–5 Mar" },
            { event: "Mentorship", date: "8 Mar–28 May" },
          ],
          note: "CNCF projects. Dates are still marked as planning.",
        }}
      />
      <ProgramDirectory
        items={lfxItems}
        sizeLabel="Most mentorships"
        placeholder="Search projects or skills"
        note={`${lfxMentorshipCount} CNCF mentorships from 2025 and 2026, plus ${lfxListedCount} listings with no mentee confirmed. Checked 22 Dec 2026. Projects for 2027 are announced each term.`}
        filters={[
          { key: "tech", label: "Skill or technology", all: "All skills", options: technologies },
          {
            key: "term",
            label: "Mentored in",
            all: "Any past term",
            options: [2026, 2025].flatMap((year) => terms.map((term) => `${term} ${year}`)),
          },
        ]}
      />
      <div className={s.credits}>
        <p>
          Independent guide by MaheshLabs. Project lists come from the{" "}
          <a href="https://github.com/cncf/mentoring">CNCF mentoring repository</a>
          . Other Linux Foundation groups run their own LFX mentorships.
        </p>
      </div>
    </main>
  );
}
