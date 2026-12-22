import s from "./guide.module.css";

export function GuideNav({ links }: { links: Record<string, string> }) {
  return (
    <nav className={s.jump} aria-label="On this page">
      {Object.entries(links).map(([id, label]) => (
        <a key={id} href={`#${id}`}>
          {label}
          <span aria-hidden="true">↓</span>
        </a>
      ))}
    </nav>
  );
}

export function External({
  href,
  children,
}: {
  href?: string;
  children: React.ReactNode;
}) {
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}&nbsp;<span aria-hidden="true">↗</span>
    </a>
  ) : null;
}
