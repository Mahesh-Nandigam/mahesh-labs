import Link from "next/link";
import type { ReactNode } from "react";
import { AcademyMenu } from "./academy-menu";
import { PageHeading } from "./page-heading";

/** Heading, then the Academy menu in a row, then the page. */
export function AcademyShell({
  hue,
  icon,
  eyebrow,
  title,
  back,
  children,
}: {
  hue: string;
  icon: ReactNode;
  eyebrow: string;
  title: ReactNode;
  back?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <main id="main" className={`academy wrap ${hue}`}>
      {back && (
        <Link className="back-link" href={back.href}>
          <span aria-hidden="true">←</span>
          {back.label}
        </Link>
      )}
      <PageHeading icon={icon} eyebrow={eyebrow} title={title} />
      <AcademyMenu />
      <div className="academy-content">{children}</div>
    </main>
  );
}
