"use client";

import Image from "next/image";
import { useLayoutEffect, useState } from "react";

const captions = ["We democratize knowledge.", "From the top 0.1%."];

const seenKey = "maheshlabs-intro-seen";

function isHomeEntry() {
  if (window.location.pathname !== "/" || window.location.hash) return false;

  const navigation = performance.getEntriesByType("navigation")[0] as
    PerformanceNavigationTiming | undefined;
  if (navigation?.type === "back_forward") return false;
  return !document.referrer.startsWith(window.location.origin + "/");
}

function alreadySeen() {
  try {
    return sessionStorage.getItem(seenKey) === "1";
  } catch {
    return false;
  }
}

export function SiteIntro() {
  // Fragments aren't sent to the server. Wait until we can check the URL
  // before showing any part of the overlay.
  const [visible, setVisible] = useState(false);
  const [caption, setCaption] = useState({ text: "W", index: 0 });

  useLayoutEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !isHomeEntry() || alreadySeen()) return;

    let typingTimer: number;
    let captionIndex = 0;
    let characterCount = 1;

    function typeNextCharacter() {
      if (characterCount < captions[captionIndex].length) {
        characterCount += 1;
        setCaption({
          text: captions[captionIndex].slice(0, characterCount),
          index: captionIndex,
        });
        typingTimer = window.setTimeout(typeNextCharacter, 18);
      } else if (captionIndex < captions.length - 1) {
        typingTimer = window.setTimeout(() => {
          captionIndex += 1;
          characterCount = 1;
          setCaption({ text: captions[captionIndex][0], index: captionIndex });
          typingTimer = window.setTimeout(typeNextCharacter, 18);
        }, 260);
      }
    }

    function finish() {
      cleanup();
      setVisible(false);
      try {
        sessionStorage.setItem(seenKey, "1");
      } catch {}
    }

    setVisible(true);
    typingTimer = window.setTimeout(typeNextCharacter, 18);
    const timer = window.setTimeout(finish, 2200);
    const dismissEvents = [
      "pointerdown",
      "click",
      "keydown",
      "wheel",
      "hashchange",
      "popstate",
      "pagehide",
    ];
    for (const event of dismissEvents) {
      window.addEventListener(event, finish, { passive: true });
    }
    motion.addEventListener("change", finish);
    function cleanup() {
      window.clearTimeout(timer);
      window.clearTimeout(typingTimer);
      for (const event of dismissEvents)
        window.removeEventListener(event, finish);
      motion.removeEventListener("change", finish);
    }
    return cleanup;
  }, []);

  if (!visible) return null;

  return (
    <div
      className="site-intro is-playing"
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setVisible(false);
      }}
    >
      <div className="site-intro-content">
        <Image
          className="site-intro-wordmark"
          src="/assets/logo-intro.webp"
          width={320}
          height={72}
          alt=""
          preload
          unoptimized
        />
        <div
          className={`site-intro-words${caption.index === 1 ? " is-emphasis" : ""}`}
        >
          <span className="site-intro-measure">{captions[caption.index]}</span>
          <span className="site-intro-caption">
            {caption.text}
            <span className="site-intro-cursor" />
          </span>
        </div>
        <div className="site-intro-line">
          <span />
        </div>
      </div>
    </div>
  );
}
