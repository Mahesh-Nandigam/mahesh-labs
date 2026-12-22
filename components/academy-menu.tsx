"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AcademyIcon, BranchIcon, PeopleIcon } from "./navigation-icons";

const items = [
  { href: "/academy/", label: "Home", icon: <AcademyIcon />, hue: "amber" },
  {
    href: "/academy/open-source/",
    label: "Open source",
    icon: <BranchIcon />,
    hue: "blue",
  },
  {
    href: "/academy/programs/",
    label: "Programs",
    icon: <PeopleIcon />,
    hue: "red",
  },
];

export function AcademyMenu() {
  const pathname = usePathname();
  function current(href: string) {
    if (pathname === href) return "page";
    // Every page sits under Home, so only the other items count as a parent.
    if (href !== "/academy/" && pathname.startsWith(href)) return "location";
  }
  return (
    <nav className="academy-nav" aria-label="Academy">
      {items.map(({ href, label, icon, hue }) => (
        <Link
          className={`hue-${hue}`}
          href={href}
          key={href}
          aria-current={current(href)}
        >
          {icon}
          {label}
        </Link>
      ))}
    </nav>
  );
}
