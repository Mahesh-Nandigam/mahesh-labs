"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { subscribeUrl } from "@/lib/episodes";
import { showGsocGuideLinks } from "@/lib/site";
import { GsocSun, GsocTitle } from "./gsoc-title";
import {
  BlogIcon,
  ConversationsIcon,
  NewsletterIcon,
  SocialsIcon,
} from "./navigation-icons";
import styles from "./header.module.css";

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
            <ConversationsIcon />
            Conversations
          </Link>
          {showGsocGuideLinks && (
            <Link
              href="/gsoc/2027/"
              aria-current={currentSection("/gsoc/2027")}
              onNavigate={() => navigateTo()}
            >
              <GsocSun />
              <GsocTitle />
            </Link>
          )}
          <Link
            href="/#newsletter"
            aria-current={
              pathname === "/" && hash === "#newsletter"
                ? "location"
                : undefined
            }
            onNavigate={() => navigateTo("#newsletter")}
          >
            <NewsletterIcon />
            Newsletter
          </Link>
          <Link
            href="/blog/"
            aria-current={currentSection("/blog")}
            onNavigate={() => navigateTo()}
          >
            <BlogIcon />
            Blog
          </Link>
          <Link
            href="/socials/"
            aria-current={currentSection("/socials")}
            onNavigate={() => navigateTo()}
          >
            <SocialsIcon />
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
