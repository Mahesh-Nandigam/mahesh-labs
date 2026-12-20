import styles from "./gsoc-navigation.module.css";

export function GsocSun() {
  return (
    <svg
      className={styles.sun}
      aria-hidden="true"
      viewBox="0 0 200 200"
      width="22"
      height="22"
    >
      <path
        className={styles.rays}
        fill="#f9ac00"
        d="M100 0 129 29H171V71L200 100 171 129V171H129L100 200 71 171H29V129L0 100 29 71V29H71Z"
      />
      <circle cx="100" cy="100" r="57.5" fill="#e37402" />
      <path
        d="m83 83-15 16 15 16m34-32 15 16-15 16m-8-42-15 53"
        fill="none"
        stroke="white"
        strokeWidth="8.5"
      />
    </svg>
  );
}

export function GsocTitle() {
  return (
    <span className={styles.title}>
      <span className={styles.blue}>G</span>
      <span className={styles.red}>S</span>
      <span className={styles.gold}>o</span>
      <span className={styles.green}>C</span> 2027
    </span>
  );
}
