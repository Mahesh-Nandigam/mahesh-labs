import { External } from "./guide-links";
import type { Metadata } from "next";
import Link from "next/link";
import { programTheme } from "@/components/program-icons";
import { organizations } from "@/lib/gsoc";
import { GsocTitle } from "@/components/gsoc-title";
import Directory from "./directory";
import { parseFilters, type Params } from "./filters";
import styles from "./guide.module.css";

export const metadata: Metadata = {
  title: "GSoC 2027 for beginners",
  description:
    "Explore open source organizations, compare contribution guides and AI policies, and learn how to make a first contribution for Google Summer of Code.",
  alternates: { canonical: "/academy/programs/google-summer-of-code/" },
  openGraph: {
    title: "GSoC 2027 for beginners | MaheshLabs",
    description:
      "Explore organizations, setup instructions and AI rules for your first contribution.",
    url: "/academy/programs/google-summer-of-code/",
    type: "website",
  },
  twitter: { card: "summary", title: "GSoC 2027 for beginners | MaheshLabs" },
};

const theme = programTheme("google-summer-of-code");

export default async function Guide({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  const filters = parseFilters(await searchParams);
  return (
    <main id="main" className={`wrap ${theme.hue} ${styles.page}`}>
      <Link className="back-link" href="/academy/programs/">
        <span aria-hidden="true">←</span>Programs
      </Link>
      <div className={styles.hero}>
        <div>
          <p className={`eyebrow ${styles.kicker}`}>
            {theme.icon}
            Google Summer of Code
          </p>
          <h1>
            <GsocTitle /> <em>for beginners.</em>
          </h1>
          <p className={styles.intro}>
            Find a community, set up a project and make your first contribution.
          </p>
          <div className={styles.links}>
            <Link href="/academy/programs/google-summer-of-code/start/">
              <span className={styles.prelude}>New to open source? </span> Start
              here <span aria-hidden="true">→</span>
            </Link>
            <Link href="/episodes/?topic=GSoC">
              GSoC conversations <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <aside className={styles.dates} aria-label="2027 dates">
          <External href="https://developers.google.com/open-source/gsoc/timeline">
            Official timeline
          </External>
          <dl>
            <div>
              <dt>Accepted organizations</dt>
              <dd>18 Feb</dd>
            </div>
            <div>
              <dt>Contributor applications</dt>
              <dd>15–30 Mar</dd>
            </div>
            <div>
              <dt>Selected projects</dt>
              <dd>29 Apr</dd>
            </div>
          </dl>
          <small>
            <span>2027 · </span>18:00 UTC / 11:30 pm IST
          </small>
        </aside>
      </div>
      <Directory orgs={organizations} initial={filters} />
      <div className={styles.credits}>
        <p>
          Independent guide by MaheshLabs. Participation history covers
          2016–2026. Names can change across years.
        </p>
        <p>
          Sources include the{" "}
          <a href="https://summerofcode.withgoogle.com/archive/2026/organizations">
            Google archive
          </a>
          , <a href="https://www.gsocorganizations.dev/">GSoC Organizations</a>{" "}
          and <a href="https://ossium.in/home/gsoc">Ossium</a>.{" "}
          <Link href="/academy/programs/google-summer-of-code/start/#methods">
            How we checked the data →
          </Link>
        </p>
      </div>
    </main>
  );
}
