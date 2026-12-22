import programList from "@/content/academy/programs.json";

export const programs = programList.map((program) => ({
  ...program,
  href: program.guide || `/academy/programs/${program.slug}/`,
}));
