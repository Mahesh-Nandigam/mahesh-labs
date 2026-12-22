"use client";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NewsletterIcon } from "./navigation-icons";
import { NewsletterForm } from "./newsletter-form";

const subscribedKey = "maheshlabs-newsletter-subscribed";
const dismissalCountKey = "maheshlabs-newsletter-dismissals";
const maxDismissals = 1;
const minimumVisit = 20_000;
const NewsletterContext = createContext({
  subscribed: false,
  markSubscribed: () => {},
});
export function useNewsletter() {
  return useContext(NewsletterContext);
}

export function NewsletterProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [subscribed, setSubscribed] = useState(false);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const prompted = useRef(false);
  const dismissalCount = useRef(0);
  const visitStart = useRef(0);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    visitStart.current ||= Date.now();
    try {
      setSubscribed(localStorage.getItem(subscribedKey) === "1");
      const storedCount = Number(localStorage.getItem(dismissalCountKey));
      if (Number.isFinite(storedCount) && storedCount > 0) {
        dismissalCount.current = Math.min(Math.floor(storedCount), maxDismissals);
      }
    } catch {}
    setReady(true);
  }, []);

  function rememberPrompt() {
    prompted.current = true;
  }
  function handleClose() {
    setOpen(false);
    if (subscribed) return;
    dismissalCount.current = Math.min(dismissalCount.current + 1, maxDismissals);
    try {
      localStorage.setItem(dismissalCountKey, String(dismissalCount.current));
    } catch {}
  }
  function markSubscribed() {
    setSubscribed(true);
    try {
      localStorage.setItem(subscribedKey, "1");
    } catch {}
  }

  useEffect(() => {
    if (!ready || subscribed || open) return;
    // Never interrupt someone who came to watch.
    if (/^\/episodes\/\d/.test(pathname)) return;
    if (prompted.current || dismissalCount.current >= maxDismissals) return;
    // Ask once, after someone has spent time here and scrolled well into this page.
    let engaged = false;
    const onScroll = () => {
      const { scrollHeight } = document.documentElement;
      engaged ||= window.scrollY + window.innerHeight > scrollHeight * 0.6;
    };
    const showPrompt = () => {
      if (!engaged || Date.now() - visitStart.current < minimumVisit) return;
      // Wait while someone is typing, watching, or using another dialog.
      if (
        document.visibilityState !== "visible" ||
        document.querySelector("dialog[open]") ||
        document.activeElement?.matches("input, textarea, select, [role='combobox'], [contenteditable='true']") ||
        document.fullscreenElement ||
        Array.from(document.querySelectorAll("video")).some(video => !video.paused)
      ) {
        return;
      }
      rememberPrompt();
      setOpen(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const timer = setInterval(showPrompt, 2000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearInterval(timer);
    };
  }, [ready, subscribed, open, pathname]);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (!open) {
      if (element.open) element.close();
      return;
    }
    element.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <NewsletterContext.Provider value={{ subscribed, markSubscribed }}>
      {children}
      {ready && !subscribed && (
        <button
          type="button"
          className="newsletter-float"
          aria-label="Open newsletter signup"
          aria-haspopup="dialog"
          title="Daily news and early podcast access"
          onClick={() => {
            rememberPrompt();
            setOpen(true);
          }}
        >
          <NewsletterIcon />
        </button>
      )}
      <dialog
        ref={dialog}
        className="newsletter-dialog hue-green"
        aria-labelledby="newsletter-popup-title"
        aria-describedby="newsletter-popup-description"
        onCancel={() => setOpen(false)}
        onClose={handleClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
      >
        <div className="newsletter-popup-card">
          <button
            type="button"
            className="newsletter-popup-close"
            aria-label="Close newsletter signup"
            onClick={() => setOpen(false)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="m6 6 12 12M6 18 18 6" />
            </svg>
          </button>
          <div className="newsletter-popup-brand">
            <NewsletterIcon />
            <p className="newsletter-popup-name">
              The{" "}
              <Image src="/assets/wordmark.svg" width={144} height={28} alt="MaheshLabs" />
              {" "}newsletter
            </p>
          </div>
          <h2 id="newsletter-popup-title">Daily news. Early podcast access.</h2>
          <p id="newsletter-popup-description">
            Get daily news and early access to new podcasts, straight to your
            inbox.
          </p>
          <NewsletterForm
            subscribed={subscribed}
            onSubscribed={markSubscribed}
          />
        </div>
      </dialog>
    </NewsletterContext.Provider>
  );
}
