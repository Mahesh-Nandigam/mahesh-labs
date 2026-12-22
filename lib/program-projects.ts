import "server-only";
import lfx from "@/content/academy/lfx.json";
import mlh from "@/content/academy/mlh.json";

export interface DirectoryItem {
  slug: string;
  name: string;
  logo: string;
  description: string;
  tags: string[];
  /** Short facts above the tags. */
  facts: string[];
  status: string;
  href: string;
  /** Values this item matches, by filter key. */
  filters: Record<string, string[]>;
  last: string;
  size: number;
}

export const lfxProjects = lfx;
type Mentorships = (typeof lfx)[number]["mentorships"];
/** Mentorships on CNCF's roster, and posted ones it never recorded a mentee for. */
export const splitMentorships = (items: Mentorships) => ({
  past: items.filter((item) => !item.listed),
  listed: items.filter((item) => item.listed),
});
const all = splitMentorships(lfx.flatMap((project) => project.mentorships));
export const lfxMentorshipCount = all.past.length;
export const lfxListedCount = all.listed.length;

const months = ["", "Mar–May", "Jun–Aug", "Sep–Nov"];
export const termName = ({ year, term }: { year: number; term: number }) =>
  `${months[term]} ${year}`;

export const plural = (count: number, word: string) =>
  `${count} ${word}${count === 1 ? "" : "s"}`;

export const lfxItems: DirectoryItem[] = lfx.map((project) => {
  const { past, listed } = splitMentorships(project.mentorships);
  return {
    slug: project.slug,
    name: project.name,
    logo: project.logo,
    description: project.description,
    tags: project.tags.slice(0, 3),
    facts: [
      past.length
        ? plural(past.length, "past mentorship")
        : plural(listed.length, "listing"),
    ],
    status: past.length
      ? `Last mentored ${termName(past[0])}`
      : `Listed ${termName(listed[0])}`,
    href: `/academy/programs/lfx-mentorship/${project.slug}/`,
    filters: {
      tech: project.tags,
      term: [...new Set(past.map(termName))],
    },
    last: project.last,
    size: past.length,
  };
});

const stars = new Intl.NumberFormat("en", { notation: "compact" });

export const mlhItems: DirectoryItem[] = mlh.map((project) => ({
  slug: project.slug,
  name: project.name,
  logo: project.logo,
  description: project.description,
  tags: [project.language, ...project.topics].filter(Boolean).slice(0, 3),
  facts: [project.repo.split("/")[0], `${stars.format(project.stars)} stars`],
  status: "How to contribute",
  href: `https://github.com/${project.repo}/contribute`,
  filters: { language: [project.language] },
  last: project.last,
  size: project.stars,
}));
