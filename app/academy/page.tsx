import type { Metadata } from "next";
import { AcademyCard } from "@/components/academy-card";
import { AcademyShell } from "@/components/academy-shell";
import { ProgramCards } from "@/components/program-cards";
import {
  AcademyIcon,
  BranchIcon,
  IdeaIcon,
  TutorialIcon,
} from "@/components/navigation-icons";
import { resourceCount, sections } from "./open-source/guide";

export const metadata: Metadata = {
  title: "Academy",
  description:
    "Guides to open source, and the programs that help you get started, from MaheshLabs.",
  alternates: { canonical: "/academy/" },
};

export default function AcademyPage() {
  return (
    <AcademyShell
      hue="hue-amber"
      icon={<AcademyIcon />}
      eyebrow="MaheshLabs Academy"
      title={
        <>
          Learn it. <em>Then build it.</em>
        </>
      }
    >
      <section aria-labelledby="guides">
        <div className="academy-section-heading">
          <h2 id="guides">Guides</h2>
        </div>
        <div className="academy-grid">
          <AcademyCard
            hue="hue-blue"
            cover={<BranchIcon />}
            title="Open source"
            description="From choosing a community to your first pull request."
            tags={[`${sections.length} steps`, `${resourceCount} resources`]}
            status="Read the guide"
            href="/academy/open-source/"
            live
          />
          <AcademyCard
            hue="hue-purple"
            cover={<TutorialIcon />}
            title="DSA and interviews"
            description="Practice, projects, and what interviews ask for."
            status="Coming soon"
          />
          <AcademyCard
            hue="hue-amber"
            cover={<IdeaIcon />}
            title="AI and research"
            description="Find your way from first experiments to research."
            status="Coming soon"
          />
        </div>
      </section>

      <section aria-labelledby="programs">
        <div className="academy-section-heading">
          <h2 id="programs">Open source programs</h2>
        </div>
        <ProgramCards />
      </section>
    </AcademyShell>
  );
}
