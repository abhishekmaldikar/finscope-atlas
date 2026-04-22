"use client";
import styles from "./DashboardSkeleton.module.scss";

export default function DashboardSkeleton() {
  return (
    <div className={styles.container}>
      <div className={`${styles.card} ${styles.shimmer} ${styles.header}`} />

      <div className={`${styles.card} ${styles.shimmer} ${styles.chart}`} />

      <div className={styles.row}>
        <div className={`${styles.card} ${styles.shimmer} ${styles.smallCard}`} />
        <div className={`${styles.card} ${styles.shimmer} ${styles.smallCard}`} />
        <div className={`${styles.card} ${styles.shimmer} ${styles.smallCard}`} />
      </div>
    </div>
  );
}