import type { ReactNode } from "react";
import styles from "./header.module.css";

export function NavIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      className={styles.icon}
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="22"
      height="22"
    >
      {children}
    </svg>
  );
}

export function ConversationsIcon() {
  return (
    <NavIcon>
      <rect x="5" y="1" width="14" height="2" rx="1" fill="#80affb" />
      <rect x="3" y="4" width="18" height="2" rx="1" fill="#5186e3" />
      <g className={styles.video}>
        <rect x="1" y="7" width="22" height="15" rx="3.5" fill="#245bcc" />
        <path fill="white" d="M9.5 10.3v8.4l7-4.2z" />
      </g>
    </NavIcon>
  );
}

export function NewsletterIcon() {
  return (
    <NavIcon>
      <path fill="#116748" d="m1 9 9.6-7a2.4 2.4 0 0 1 2.8 0L23 9v10H1Z" />
      <g className={styles.letter}>
        <rect x="5" y="4" width="14" height="14" rx="1.5" fill="#fffdf5" />
        <path
          stroke="#16835b"
          strokeWidth="1.6"
          strokeLinecap="round"
          d="M8.5 8h7m-7 3h4"
        />
      </g>
      <path
        fill="#45b584"
        d="m1 9 11 7 11-7v10a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3Z"
      />
      <path
        fill="#16835b"
        d="m2 21 8.5-6a2.6 2.6 0 0 1 3 0l8.5 6q-.8 1-2 1H4q-1.2 0-2-1Z"
      />
    </NavIcon>
  );
}

export function BlogIcon() {
  return (
    <NavIcon>
      <rect x="2" y="1" width="16" height="22" rx="3" fill="#df493a" />
      <path
        stroke="white"
        strokeWidth="1.7"
        strokeLinecap="round"
        d="M6 6h8m-8 4h5m-5 4h3"
      />
      <g className={styles.pencil}>
        <path fill="#ffc348" d="m11 16 8-10 3.5 2.8-8 10L10 21Z" />
        <path fill="#733a27" d="m11 16 3.5 2.8L10 21Z" />
        <path
          fill="#9c3028"
          d="m19 6 1-1.25a1.5 1.5 0 0 1 2.1-.23l1.2.94a1.5 1.5 0 0 1 .22 2.1l-1.02 1.24Z"
        />
      </g>
    </NavIcon>
  );
}

export function SocialsIcon() {
  return (
    <NavIcon>
      <g className={styles.network}>
        <path
          fill="none"
          stroke="#6044b8"
          strokeWidth="2.8"
          d="m18 5-13 7 13 7"
        />
        <circle fill="#7751d3" cx="5" cy="12" r="4.5" />
        <circle fill="#9971ec" cx="18" cy="5" r="4.3" />
        <circle fill="#5538aa" cx="18" cy="19" r="4.3" />
      </g>
    </NavIcon>
  );
}

export function IdeaIcon() {
  return (
    <NavIcon>
      <path
        fill="#ffc348"
        d="M12 .8a8.4 8.4 0 0 0-4.6 15.4q.8.6.8 1.8h7.6q0-1.2.8-1.8A8.4 8.4 0 0 0 12 .8Z"
      />
      <path
        fill="none"
        stroke="#fffdf5"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m8.8 9.2 3.2 2.6 3.2-2.6M12 12v5"
      />
      <rect x="7.6" y="17.4" width="8.8" height="2.9" rx="1.2" fill="#df8a1f" />
      <rect x="9.2" y="21" width="5.6" height="2.4" rx="1.2" fill="#733a27" />
    </NavIcon>
  );
}

export function MomentIcon() {
  return (
    <NavIcon>
      <path
        stroke="#80affb"
        strokeWidth="4.6"
        strokeLinecap="round"
        d="m16 16 5 5"
      />
      <circle cx="10" cy="10" r="9.2" fill="#245bcc" />
      <circle cx="10" cy="10" r="6.2" fill="#fffdf5" />
      <path fill="#5186e3" d="M8 6.6v6.8l5.8-3.4z" />
    </NavIcon>
  );
}

export function PeopleIcon() {
  return (
    <NavIcon>
      <circle cx="17" cy="7.6" r="3.9" fill="#ffc348" />
      <path fill="#ffc348" d="M10.5 22a6.6 6.6 0 0 1 13 0Z" />
      <circle cx="8.4" cy="6.2" r="4.9" fill="#df493a" />
      <path fill="#9c3028" d="M.5 20.6a8 8 0 0 1 15.8 0q0 1.4-1.4 1.4h-13Q.5 22 .5 20.6Z" />
    </NavIcon>
  );
}

export function ChatIcon() {
  return (
    <NavIcon>
      <rect x="7.5" y="1" width="15.7" height="12.5" rx="4" fill="#9971ec" />
      <path
        fill="#5538aa"
        d="M5 6.5h10.5a4 4 0 0 1 4 4v4.8a4 4 0 0 1-4 4H10l-4.2 3.8q-.8.6-.8-.4v-3.4a4 4 0 0 1-4-4v-4.8a4 4 0 0 1 4-4Z"
      />
      <g fill="#fffdf5">
        <circle cx="6" cy="13" r="1.4" />
        <circle cx="10.3" cy="13" r="1.4" />
        <circle cx="14.6" cy="13" r="1.4" />
      </g>
    </NavIcon>
  );
}

export function AcademyIcon() {
  return (
    <NavIcon>
      <path fill="#df8a1f" d="M5 11.5v5.800q0 1.2 1.1 1.800a12.5 12.5 0 0 0 11.8 0q1.1-.6 1.1-1.800v-5.800Z" />
      <path
        fill="#ffc348"
        d="M10.9 3.3.9 8.300a1 1 0 0 0 0 1.800l10 5a2.5 2.5 0 0 0 2.2 0l10-5a1 1 0 0 0 0-1.800l-10-5a2.5 2.5 0 0 0-2.2 0Z"
      />
      <path stroke="#fffdf5" strokeWidth="1.6" strokeLinecap="round" d="m12 9.2 9.2 2.500v5" fill="none" />
      <circle cx="21.2" cy="18.5" r="2.1" fill="#df493a" />
    </NavIcon>
  );
}

export function BranchIcon() {
  return (
    <NavIcon>
      <path
        fill="none"
        stroke="#80affb"
        strokeWidth="2.8"
        strokeLinecap="round"
        d="M6 6v12M6 14.500c0-3.5 3-4 6.5-4S18 9.5 18 7"
      />
      <circle fill="#245bcc" cx="6" cy="5" r="4" />
      <circle fill="#5186e3" cx="18" cy="5.5" r="4" />
      <circle fill="#1b479f" cx="6" cy="19" r="4" />
    </NavIcon>
  );
}

export function TutorialIcon() {
  return (
    <NavIcon>
      <path fill="#5538aa" d="M8.5 17h7l1 4h-9Z" />
      <rect x="6" y="20" width="12" height="2.6" rx="1.3" fill="#7751d3" />
      <rect x="1" y="2" width="22" height="16" rx="3.5" fill="#7751d3" />
      <rect x="3.5" y="4.5" width="17" height="11" rx="1.5" fill="#fffdf5" />
      <path
        fill="none"
        stroke="#9971ec"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.5 7.5 6 10l2.5 2.500m7-5L18 10l-2.5 2.5"
      />
      <path stroke="#5538aa" strokeWidth="1.8" strokeLinecap="round" d="m13 7-2 6" />
    </NavIcon>
  );
}
