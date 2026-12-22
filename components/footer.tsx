import Image from "next/image";
import Link from "next/link";
import { showGsocGuideLinks } from "@/lib/site";
import { socialChannels, type SocialPlatform } from "@/lib/socials";
import { GsocTitle } from "./gsoc-title";
import { SocialIcon } from "./social-icon";

const profiles: { platform: SocialPlatform; name: string }[] = [
  { platform: "youtube", name: "YouTube" },
  { platform: "x", name: "X" },
  { platform: "linkedin", name: "LinkedIn" },
  { platform: "instagram", name: "Instagram" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand" aria-label="MaheshLabs home">
            <Image
              src="/assets/wordmark.svg"
              width={175}
              height={35}
              alt="MaheshLabs"
            />
          </Link>
          <p>Good questions. Real journeys.</p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <Link href="/episodes/">Conversations</Link>
          <Link href="/academy/">Academy</Link>
          {showGsocGuideLinks && (
            <Link href="/academy/programs/google-summer-of-code/">
              <GsocTitle />
            </Link>
          )}
          <Link href="/#newsletter">Newsletter</Link>
          <Link href="/blog/">Blog</Link>
          <Link href="/socials/">Socials</Link>
          <Link href="/#connect">Get in touch</Link>
        </nav>
        <div className="footer-profiles">
          {profiles.map(({ platform, name }) => (
            <a
              key={platform}
              href={
                socialChannels.find((channel) => channel.platform === platform)
                  ?.url
              }
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`MaheshLabs on ${name}`}
              title={name}
            >
              <SocialIcon platform={platform} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
