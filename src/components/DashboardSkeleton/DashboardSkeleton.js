"use client";
import styles from "./DashboardSkeleton.module.scss";

export default function DashboardSkeleton() {
  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <div className={`${styles.card} ${styles.shimmer}`} style={{ height: "30px", width: "150px", marginBottom: "32px" }} />
        <div className={`${styles.card} ${styles.shimmer}`} style={{ height: "40px", marginBottom: "10px" }} />
        <div className={`${styles.card} ${styles.shimmer}`} style={{ height: "40px", marginBottom: "10px" }} />
        <div className={`${styles.card} ${styles.shimmer}`} style={{ height: "40px" }} />
      </aside>

      <main className={styles.main}>
        <div className={`${styles.card} ${styles.shimmer} ${styles.header}`} />

        <div className={styles.row}>
          <div className={`${styles.card} ${styles.shimmer} ${styles.smallCard}`} />
          <div className={`${styles.card} ${styles.shimmer} ${styles.smallCard}`} />
          <div className={`${styles.card} ${styles.shimmer} ${styles.smallCard}`} />
          <div className={`${styles.card} ${styles.shimmer} ${styles.smallCard}`} />
        </div>

        <div className={`${styles.card} ${styles.shimmer} ${styles.chart}`} />
      </main>
    </div>
  );
}