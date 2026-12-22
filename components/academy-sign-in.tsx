"use client";

import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import { ArrowIcon } from "./icons";

type Provider = "google" | "discord";

const names: Record<Provider, string> = { google: "Google", discord: "Discord" };

function ProviderLogo({ provider }: { provider: Provider }) {
  return provider === "google" ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.09 3.57-5.16 3.57-8.81Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.87-3.01c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.28v3.11A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.27 14.27a7.2 7.2 0 0 1 0-4.54V6.62H1.28a12 12 0 0 0 0 10.76l3.99-3.11Z" />
      <path fill="#EA4335" d="M12 4.77c1.76 0 3.35.61 4.6 1.8l3.42-3.43A11.98 11.98 0 0 0 1.28 6.62l3.99 3.11C6.22 6.88 8.87 4.77 12 4.77Z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#5865F2" d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}

/** Joins the newsletter, and returns what to tell the person. */
async function subscribe(email: string) {
  try {
    const response = await fetch("/api/newsletter/subscribe/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, consent: true, source: "academy" }),
    });
    if (response.ok) return "You’re on the newsletter list too.";
    return String((await response.json()).error);
  } catch {
    return "We couldn’t add you to the newsletter. You can join from the homepage.";
  }
}

const tryAgain = "Sign-in didn’t finish. Please try again.";

export function AcademySignIn({
  providers,
  next,
  error: startError,
}: {
  providers: Record<Provider | "email", boolean>;
  next: string;
  error?: string;
}) {
  // Show only the ways that work. Before any do, developers see them all, disabled.
  const ready = Object.values(providers).some(Boolean);
  const buttons = (Object.keys(names) as Provider[]).filter(
    (provider) => !ready || providers[provider],
  );
  const showEmail = !ready || providers.email;
  const [busy, setBusy] = useState<Provider | "email">();
  const [sentTo, setSentTo] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState(
    !startError
      ? ""
      : startError === "INVALID_TOKEN"
        ? "That link has expired or was already used. Ask for a new one."
        : tryAgain,
  );

  async function signIn(provider: Provider) {
    setBusy(provider);
    setError("");
    const result = await authClient.signIn
      .social({
        provider,
        callbackURL: next,
        errorCallbackURL: "/academy/sign-in/",
      })
      .catch(() => ({ error: true }));
    // On success the browser is already on its way to the provider.
    if (result.error) {
      setBusy(undefined);
      setError(tryAgain);
    }
  }

  async function sendLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email")).trim();
    setBusy("email");
    setError("");
    const result = await authClient.signIn
      .magicLink({
        email,
        callbackURL: next,
        errorCallbackURL: `/academy/sign-in/?${new URLSearchParams({ next })}`,
      })
      .catch(() => ({ error: { status: 0, message: "" } }));
    if (result.error) {
      setError(
        (result.error.status === 429 && result.error.message) ||
          "We couldn’t send the link. Please try again.",
      );
    } else {
      if (data.get("newsletter")) setNote(await subscribe(email));
      setSentTo(email);
    }
    setBusy(undefined);
  }

  if (sentTo)
    return (
      <div className="sign-in-options" role="status">
        <p>
          <strong>Check your inbox.</strong> We sent a sign-in link to {sentTo}.
          It works once, for 10 minutes.
        </p>
        {note && <p>{note}</p>}
        <button
          className="button button-outline"
          type="button"
          onClick={() => {
            setSentTo("");
            setNote("");
          }}
        >
          Use a different email
        </button>
      </div>
    );

  return (
    <div className="sign-in-options">
      {buttons.map((provider) => (
        <button
          className="button button-outline"
          type="button"
          key={provider}
          disabled={!providers[provider] || Boolean(busy)}
          onClick={() => signIn(provider)}
        >
          <ProviderLogo provider={provider} />
          {busy === provider
            ? `Opening ${names[provider]}…`
            : `Continue with ${names[provider]}`}
        </button>
      ))}
      {showEmail && buttons.length > 0 && <p className="sign-in-or">or</p>}
      {showEmail && (
      <form className="sign-in-email" onSubmit={sendLink}>
        <div className="field">
          <input
            type="email"
            name="email"
            aria-label="Your email address"
            autoComplete="email"
            placeholder="you@example.com"
            required
            maxLength={254}
            disabled={!providers.email || Boolean(busy)}
          />
          <button
            className="button button-blue field-send"
            disabled={!providers.email || Boolean(busy)}
            aria-label={busy === "email" ? "Sending…" : "Email me a link"}
            title="Email me a link"
          >
            <ArrowIcon />
          </button>
        </div>
        <label>
          <input
            type="checkbox"
            name="newsletter"
            disabled={!providers.email || Boolean(busy)}
          />
          Also send me the newsletter
        </label>
      </form>
      )}
      {error && (
        <p className="form-message" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
