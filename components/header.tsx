"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { subscribeUrl } from "@/lib/episodes";
import { GsocTitle } from "./gsoc-title";
import styles from "./gsoc-navigation.module.css";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hash, setHash] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const page = pathname.replace(/\/$/, "");

  useEffect(() => {
    // Link also updates the fragment with pushState, including from the footer.
    const historyEntries =
      "navigation" in window && window.navigation instanceof EventTarget
        ? window.navigation
        : undefined;
    function syncLocation() {
      setHash(window.location.hash);
      setMenuOpen(false);
    }
    syncLocation();
    // Next writes history during its insertion effect. Sync after that commit.
    function afterHistoryWrite() {
      queueMicrotask(syncLocation);
    }
    historyEntries?.addEventListener("currententrychange", afterHistoryWrite);
    window.addEventListener("hashchange", syncLocation);
    window.addEventListener("popstate", syncLocation);
    return () => {
      historyEntries?.removeEventListener(
        "currententrychange",
        afterHistoryWrite,
      );
      window.removeEventListener("hashchange", syncLocation);
      window.removeEventListener("popstate", syncLocation);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    navigation.current?.querySelector("a")?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 961px)");
    const closeMenu = () => setMenuOpen(false);
    document.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeMenu);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeMenu);
    };
  }, [menuOpen]);

  function currentSection(path: string) {
    if (page === path) return "page";
    if (page.startsWith(path + "/")) return "location";
  }

  // Also update same-page links in browsers without the Navigation API.
  function navigateTo(fragment = "") {
    setMenuOpen(false);
    setHash(fragment);
  }

  return (
    <header className="site-header">
      <div className={`nav-shell wrap ${styles.shell}`}>
        <Link
          className="brand"
          href="/"
          aria-label="MaheshLabs home"
          onNavigate={() => navigateTo()}
        >
          <Image
            src="/assets/wordmark.svg"
            width={175}
            height={35}
            alt="MaheshLabs"
            priority
          />
        </Link>
        <nav
          ref={navigation}
          id="navigation"
          className={menuOpen ? "is-open" : ""}
          aria-label="Main navigation"
        >
          <Link
            href="/#episodes"
            aria-current={
              (pathname === "/" && hash === "#episodes") ||
              currentSection("/episodes")
                ? "location"
                : undefined
            }
            onNavigate={() => navigateTo("#episodes")}
          >
            Conversations
          </Link>
          <Link
            href="/gsoc/2027/"
            aria-current={currentSection("/gsoc/2027")}
            onNavigate={() => navigateTo()}
          >
            <svg
              className={styles.sun}
              aria-hidden="true"
              viewBox="0 0 200 200"
              width="22"
              height="22"
            >
              <path
                className={styles.rays}
                fill="#f9ac00"
                d="M100 0 129 29H171V71L200 100 171 129V171H129L100 200 71 171H29V129L0 100 29 71V29H71Z"
              />
              <circle cx="100" cy="100" r="57.5" fill="#e37402" />
              <path
                d="m83 83-15 16 15 16m34-32 15 16-15 16m-8-42-15 53"
                fill="none"
                stroke="white"
                strokeWidth="8.5"
              />
            </svg>
            <GsocTitle />
          </Link>
          <Link
            href="/#newsletter"
            aria-current={
              pathname === "/" && hash === "#newsletter"
                ? "location"
                : undefined
            }
            onNavigate={() => navigateTo("#newsletter")}
          >
            Newsletter
          </Link>
          <Link
            href="/blog/"
            aria-current={currentSection("/blog")}
            onNavigate={() => navigateTo()}
          >
            Blog
          </Link>
          <Link
            href="/socials/"
            aria-current={currentSection("/socials")}
            onNavigate={() => navigateTo()}
          >
            Socials
          </Link>
        </nav>
        <a
          className="button button-blue header-subscribe"
          href={subscribeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Subscribe to our main YouTube channel"
        >
          Subscribe
        </a>
        <button
          ref={menuButton}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-controls="navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
