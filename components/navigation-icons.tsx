import type { ReactNode } from "react";
import styles from "./header.module.css";

function NavIcon({ children }: { children: ReactNode }) {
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
