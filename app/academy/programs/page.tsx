import type { Metadata } from "next";
import { AcademyShell } from "@/components/academy-shell";
import { PeopleIcon } from "@/components/navigation-icons";
import { ProgramCards } from "@/components/program-cards";
import { programs } from "@/lib/academy";

export const metadata: Metadata = {
  title: "Open source programs",
  description:
    "Compare mentorship programs and internships in open source: who can apply, how they run, and whether they pay.",
  alternates: { canonical: "/academy/programs/" },
};

export default function ProgramsPage() {
  return (
    <AcademyShell
      hue="hue-red"
      icon={<PeopleIcon />}
      eyebrow="Mentorships and internships"
      title={
        <>
          Open source <em>programs.</em>
        </>
      }
    >
      <div className="academy-section-heading">
        <h2>{programs.length} programs</h2>
      </div>
      <p className="academy-note">
        Rules and dates change every year, so check the official page before you
        apply.
      </p>
      <ProgramCards />
    </AcademyShell>
  );
}
