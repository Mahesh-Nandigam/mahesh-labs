import type { Metadata } from "next";
import s from "@/app/academy/programs/google-summer-of-code/guide.module.css";
import { ProgramDirectory } from "@/components/program-directory";
import { ProgramHero } from "@/components/program-hero";
import { programTheme } from "@/components/program-icons";
import { mlhItems } from "@/lib/program-projects";

export const metadata: Metadata = {
  title: "MLH Fellowship for beginners",
  description:
    "Browse open source projects from the MLH Fellowship's GitHub, find a language you know, and prepare for the next batch.",
  alternates: { canonical: "/academy/programs/mlh-fellowship/" },
};

const languages = [...new Set(mlhItems.flatMap((item) => item.filters.language))]
  .filter(Boolean)
  .sort();

export default function MlhPage() {
  return (
    <main id="main" className={`wrap ${programTheme("mlh-fellowship").hue} ${s.page}`}>
      <ProgramHero
        slug="mlh-fellowship"
        eyebrow="MLH Fellowship"
        title={
          <>
            MLH Fellowship <em>for beginners.</em>
          </>
        }
        intro="Find a project in a language you know and make a first contribution before you apply."
        links={[
          { label: "New to open source? Start here", href: "/academy/open-source/" },
          { label: "Apply to MLH", href: "https://fellowship.mlh.com/programs/open-source" },
        ]}
        dates={{
          label: "Spring 2027 batch",
          source: "https://fellowship.mlh.com/programs/open-source",
          rows: [
            { event: "Starts", date: "25 Jan" },
            { event: "Ends", date: "16 Apr" },
            { event: "Time each week", date: "20 hours" },
          ],
          note: "For ages over 18. Some programs pay a stipend.",
        }}
      />
      <ProgramDirectory
        items={mlhItems}
        sizeLabel="Most stars"
        placeholder="Search projects or topics"
        note="Active projects that MLH Fellowship has worked from on GitHub since 2020. Checked 22 Dec 2026. MLH chooses projects for each batch."
        filters={[
          { key: "language", label: "Language", all: "All languages", options: languages },
        ]}
      />
      <div className={s.credits}>
        <p>
          Independent guide by MaheshLabs. Projects come from forks in the{" "}
          <a href="https://github.com/MLH-Fellowship">MLH Fellowship GitHub organization</a>
          , so this isn’t an official list of partners.
        </p>
      </div>
    </main>
  );
}
