"use client";

import { useEffect, useRef, useState } from "react";
import type { tableOfContents } from "@/lib/markdown";

export function BlogContents({
  contents,
}: {
  contents: ReturnType<typeof tableOfContents>;
}) {
  const sidebar = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState(contents[0]?.id);
  // On phones the list starts closed, so the article comes first.
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const article = sidebar.current?.parentElement?.querySelector("article");
    if (!article) return;
    const headings = Array.from(
      article.querySelectorAll<HTMLElement>("h2[id], h3[id]"),
    );
    if (!headings.length) return;

    const root = document.documentElement;
    const firstHeading = headings[0];
    const lastHeading = headings[headings.length - 1];
    let readingLine = 0;
    let frame = 0;

    function updateActiveSection() {
      frame = 0;
      const atEnd =
        window.scrollY > 0 &&
        root.scrollHeight - window.innerHeight - window.scrollY <= 2;
      let current = firstHeading;
      if (atEnd) {
        current = lastHeading;
      } else {
        for (const heading of headings) {
          if (heading.getBoundingClientRect().top > readingLine) break;
          current = heading;
        }
      }
      setActiveId(current.id);
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateActiveSection);
    }

    function measureReadingLine() {
      const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const margin =
        parseFloat(getComputedStyle(firstHeading).scrollMarginTop) || 0;
      readingLine = padding + margin + 2;
      scheduleUpdate();
    }

    measureReadingLine();
    const articleObserver = new ResizeObserver(scheduleUpdate);
    articleObserver.observe(article);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("hashchange", scheduleUpdate);
    window.addEventListener("resize", measureReadingLine);
    return () => {
      cancelAnimationFrame(frame);
      articleObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      window.removeEventListener("resize", measureReadingLine);
    };
  }, [contents]);

  return (
    <aside className="blog-toc" ref={sidebar}>
      <p>In this article</p>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="article-contents"
        onClick={() => setOpen(!open)}
      >
        In this article
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <path
            d="m6 9 6 6 6-6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <nav
        id="article-contents"
        className={open ? "is-open" : undefined}
        aria-label="Table of contents"
      >
        {contents.map((item) => (
          <a
            key={item.id}
            className={item.level === 3 ? "nested" : undefined}
            href={`#${item.id}`}
            aria-current={activeId === item.id ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            {item.title}
          </a>
        ))}
      </nav>
    </aside>
  );
}
