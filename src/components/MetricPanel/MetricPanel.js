import styles from "./MetricPanel.module.scss";

export default function MetricPanel({ title, data }) {
  return (
    <div className={styles.card}>
      <h3>{title}</h3>

      {data.slice(-5).map((d) => (
        <p key={d.year}>
          {d.year}: ${d.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
}