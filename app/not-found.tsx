import Link from "next/link";
import { MomentIcon } from "@/components/navigation-icons";
import { PageHeading } from "@/components/page-heading";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="wrap not-found hue-blue">
      <PageHeading
        icon={<MomentIcon />}
        eyebrow="This page took a wrong turn"
        title={<>Let’s find your next <em>conversation.</em></>}
        description="The page you’re looking for isn’t here."
      />
      <Link className="button button-blue" href="/episodes/">Explore the episodes</Link>
    </main>
  );
}
