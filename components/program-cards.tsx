import { programs } from "@/lib/academy";
import { AcademyCard } from "./academy-card";
import { programTheme } from "./program-icons";

export function ProgramCards() {
  return (
    <div className="academy-grid">
      {programs.map((program) => {
        const { hue, icon } = programTheme(program.slug);
        return (
        <AcademyCard
          key={program.slug}
          hue={hue}
          cover={icon}
          title={program.name}
          description={program.description}
          tags={[program.stipend, program.format].filter(Boolean)}
          status={program.action || "Guide coming soon"}
          href={program.href}
          live={Boolean(program.guide)}
        />
        );
      })}
    </div>
  );
}
