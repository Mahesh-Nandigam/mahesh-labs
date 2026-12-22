import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "./icons";

/** Matches the cards in the GSoC directory. The cover takes the hue. */
export function AcademyCard({
  cover,
  title,
  description,
  tags = [],
  status,
  href,
  hue = "",
  live = false,
}: {
  cover?: ReactNode;
  title: string;
  description: string;
  tags?: string[];
  status: string;
  href?: string;
  hue?: string;
  live?: boolean;
}) {
  return (
    <article className={`academy-card ${hue}`}>
      {cover && <div className="academy-cover">{cover}</div>}
      <h3>
        {href ? (
          <Link href={href}>{title}</Link>
        ) : (
          title
        )}
      </h3>
      <p>{description}</p>
      {tags.length > 0 && (
        <div className="academy-tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      )}
      <div className="academy-card-foot">
        <span data-live={live || undefined}>{status}</span>
        {href && <ArrowIcon />}
      </div>
    </article>
  );
}
