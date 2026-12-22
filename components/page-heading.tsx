import type { ReactNode } from "react";

/** Title on the left, with an optional description beside it. */
export function PageHeading({
  icon,
  eyebrow,
  title,
  description,
}: {
  icon: ReactNode;
  eyebrow: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <div className="page-heading">
      <div>
        <p className="eyebrow">
          {icon}
          {eyebrow}
        </p>
        <h1>{title}</h1>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}
