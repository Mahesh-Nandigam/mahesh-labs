"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { authClient } from "@/lib/auth-client";

/** Before sign-in: a guest picture that leads to the sign-in page. */
function Guest() {
  const pathname = usePathname();
  const next = pathname.startsWith("/academy/sign-in") ? "/academy/" : pathname;
  return (
    <Link
      className="account account-avatar"
      href={`/academy/sign-in/?${new URLSearchParams({ next })}`}
      aria-label="Sign in"
      title="Sign in"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <circle cx="12" cy="9.2" r="4.4" />
        <path d="M3.4 24a8.6 8.6 0 0 1 17.2 0Z" />
      </svg>
    </Link>
  );
}

/** The avatar beside Academy. Without sign-in keys, it is always a guest. */
export function Account({ ready }: { ready: boolean }) {
  return ready ? <AccountMenu /> : <Guest />;
}

/** Once signed in: the person's picture, which opens their account menu. */
function AccountMenu() {
  const { data } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const [noPicture, setNoPicture] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useId();
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  if (!data) return <Guest />;
  const { email, image } = data.user;
  // People who sign in by email have no name yet.
  const name = data.user.name || email.split("@")[0];

  return (
    <div ref={root} className="account">
      <button
        ref={button}
        className="account-avatar"
        type="button"
        aria-label={`Your account, ${name}`}
        aria-expanded={open}
        aria-controls={menu}
        onClick={() => setOpen(!open)}
      >
        {image && !noPicture ? (
          <img
            src={image}
            alt=""
            width="44"
            height="44"
            referrerPolicy="no-referrer"
            onError={() => setNoPicture(true)}
          />
        ) : (
          name.charAt(0).toUpperCase()
        )}
      </button>
      <div id={menu} className="account-menu" hidden={!open}>
        <strong>{name}</strong>
        <span>{email}</span>
        <button
          className="button button-outline"
          type="button"
          onClick={() => {
            setOpen(false);
            void authClient.signOut();
          }}
        >
          Sign out
        </button>
      </div>
    </div>
  );
}
