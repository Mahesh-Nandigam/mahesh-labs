"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { showGsocGuideLinks } from "@/lib/site";
import { Account } from "./account-menu";
import { GsocSun, GsocTitle } from "./gsoc-title";
import {
  AcademyIcon,
  BlogIcon,
  ConversationsIcon,
  NewsletterIcon,
  SocialsIcon,
} from "./navigation-icons";

/** Whether visitors see sign-in, and whether it works yet. */
export type SignInState = "ready" | "preview" | "hidden";

export function Header({ signIn }: { signIn: SignInState }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [section, setSection] = useState("");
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

  // On the homepage, mark the destination that is on screen.
  useEffect(() => {
    if (pathname !== "/") {
      setSection("");
      return;
    }
    function update() {
      const height = window.innerHeight;
      setSection(
        ["episodes", "newsletter"].find((id) => {
          const box = document.getElementById(id)?.getBoundingClientRect();
          return box && box.top < height / 2 && box.bottom > height / 4;
        }) ?? "",
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    // Images and fonts move the sections after the first check.
    const layout = new ResizeObserver(update);
    layout.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      layout.disconnect();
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
    const closeOnDesktop = () => setMenuOpen(false);
    document.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  function currentSection(path: string) {
    if (page === path) return "page";
    if (page.startsWith(path + "/")) return "location";
  }

  // Also close for same-page links in browsers without the Navigation API.
  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="nav-shell wrap">
        <Link
          className="brand"
          href="/"
          aria-label="MaheshLabs home"
          onNavigate={closeMenu}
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
            className="hue-blue"
            href="/#episodes"
            aria-current={
              section === "episodes" ||
              currentSection("/episodes")
                ? "location"
                : undefined
            }
            onNavigate={closeMenu}
          >
            <ConversationsIcon />
            Conversations
          </Link>
          {showGsocGuideLinks && (
            <Link
              className="hue-amber"
            href="/academy/programs/google-summer-of-code/"
              aria-current={currentSection("/academy/programs/google-summer-of-code")}
              onNavigate={closeMenu}
            >
              <GsocSun />
              <GsocTitle />
            </Link>
          )}
          <Link
            className="hue-green"
            href="/#newsletter"
            aria-current={
              section === "newsletter" ? "location" : undefined
            }
            onNavigate={closeMenu}
          >
            <NewsletterIcon />
            Newsletter
          </Link>
          <Link
            className="hue-red"
            href="/blog/"
            aria-current={currentSection("/blog")}
            onNavigate={closeMenu}
          >
            <BlogIcon />
            Blog
          </Link>
          <Link
            className="hue-purple"
            href="/socials/"
            aria-current={currentSection("/socials")}
            onNavigate={closeMenu}
          >
            <SocialsIcon />
            Socials
          </Link>
        </nav>
        <Link
          className="button header-academy"
          href="/academy/"
          aria-current={currentSection("/academy")}
          onNavigate={closeMenu}
        >
          <AcademyIcon />
          <span>Academy</span>
        </Link>
        {signIn !== "hidden" && <Account ready={signIn === "ready"} />}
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
