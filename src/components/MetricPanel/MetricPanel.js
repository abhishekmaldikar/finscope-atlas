"use client";

import styles from "./MetricPanel.module.scss";

export default function MetricPanel({ title, data }) {
  const latestValue = data?.[data.length - 1];

  return (
    <div className={styles.card}>
      <h3>{title}</h3>

      {latestValue && (
        <div className={styles.value}>
          ${latestValue.value.toLocaleString()}
          <span>({latestValue.year})</span>
        </div>
      )}

      {data && data.length > 0 && (
        <div className={styles.dataList}>
          {data
            .slice(-5)
            .reverse()
            .map((d) => (
              <div className={styles.dataItem} key={d.year}>
                <span className={styles.year}>{d.year}</span>
                <span className={styles.amount}>
                  ${d.value.toLocaleString()}
                </span>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}