import styles from "./gsoc-navigation.module.css";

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
