import Image from "next/image";
import Link from "next/link";
import { showGsocGuideLinks } from "@/lib/site";
import { GsocTitle } from "./gsoc-title";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <Link href="/" className="brand" aria-label="MaheshLabs home">
          <Image
            src="/assets/wordmark.svg"
            width={175}
            height={35}
            alt="MaheshLabs"
          />
        </Link>
        <p>Good questions. Real journeys.</p>
        <div>
          <a
            href="https://www.youtube.com/@MAHESHNANDIGAM-t9z"
            target="_blank"
            rel="noopener"
          >
            YouTube
          </a>
          <a href="https://x.com/mahesh_labs" target="_blank" rel="noopener">
            X / Twitter
          </a>
          <Link href="/blog/">Blog</Link>
          {showGsocGuideLinks && (
            <Link href="/gsoc/2027/">
              <GsocTitle />
            </Link>
          )}
          <Link href="/#connect">Get in touch</Link>
        </div>
      </div>
    </footer>
  );
}
