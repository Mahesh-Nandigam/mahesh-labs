import Link from "next/link";
import { GsocSun, GsocTitle } from "./gsoc-title";
import styles from "./gsoc-banner.module.css";

export function GsocBanner() {
  return (
    <Link
      id="gsoc"
      className={`wrap ${styles.banner}`}
      href="/academy/programs/google-summer-of-code/"
      aria-labelledby="gsoc-heading gsoc-action"
      aria-describedby="gsoc-caption"
    >
      <span className={styles.art} aria-hidden="true">
        <svg className={styles.trail} viewBox="0 0 152 104" fill="none">
          <ellipse
            cx="76"
            cy="52"
            rx="72"
            ry="22"
            transform="rotate(-28 76 52)"
            stroke="#8799bf"
            strokeWidth="1.4"
            strokeDasharray="3 5"
            strokeLinecap="round"
          />
          <path
            fill="#245bcc"
            d="M25 13q1 9 10 10-9 1-10 10-1-9-10-10 9-1 10-10"
          />
          <circle cx="135" cy="17" r="4.5" fill="#df4234" />
          <circle cx="18" cy="88" r="4" fill="#15834b" />
          <path fill="#245bcc" d="m125 72 6 6-6 6-6-6z" />
        </svg>
        <GsocSun />
      </span>
      <div className={styles.copy}>
        <h2 id="gsoc-heading">
          <GsocTitle /> <em>for beginners.</em>
        </h2>
        <p id="gsoc-caption">
          Browse past Google Summer of Code projects and plan your first
          contribution.
        </p>
      </div>
      <span className={styles.action} id="gsoc-action">
        Explore the guide
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
        >
          <path
            d="M3 12h17m-7-7 7 7-7 7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Link>
  );
}
